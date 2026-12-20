import { createHash, randomUUID } from "node:crypto";
import { pingDatabase, sql } from "./db.ts";

const MAX_BODY_BYTES = 16 * 1024;
const MIN_PLAY_MS = 2_000;
const MODES = new Set(["cards", "classic", "sprint"]);
const KPI_KEYS = ["MS", "AI", "AK", "AC", "OM", "PM"] as const;

const JSON_HEADERS = {
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff",
};

type ScoreMode = "cards" | "classic" | "sprint";

interface ScoreRow {
  id: number;
  run_id: string;
  player_name: string;
  university_name: string;
  score: number;
  mode: ScoreMode;
  term: number;
  building_count: number;
  kpi_json: string;
  verified: number;
  created_at: string | Date;
}

export interface ApiRequest {
  method: string;
  path: string;
  query: URLSearchParams;
  headers: Record<string, string | undefined>;
  ip: string;
  rawBody: string;
}

function json(status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), { status, headers: JSON_HEADERS });
}

export function jsonError(status: number, error: string): Response {
  return json(status, { error });
}

function hashIp(ip: string): string {
  return createHash("sha256").update(ip || "unknown").digest("hex");
}

function cleanName(value: unknown, min: number, max: number): string | null {
  if (typeof value !== "string") return null;
  const cleaned = value.replace(/[\u0000-\u001F\u007F]/g, "").trim();
  if (cleaned.length < min || cleaned.length > max) return null;
  return cleaned;
}

function asInt(value: unknown, min: number, max: number): number | null {
  if (typeof value !== "number" || !Number.isInteger(value)) return null;
  if (value < min || value > max) return null;
  return value;
}

function parseKpi(value: unknown): Record<string, number> | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const src = value as Record<string, unknown>;
  const out: Record<string, number> = {};
  for (const key of KPI_KEYS) {
    const n = src[key];
    if (typeof n !== "number" || !Number.isFinite(n) || n < 0 || n > 100) return null;
    out[key] = Math.round(n);
  }
  return out;
}

async function hitRateLimit(ipHash: string, bucket: string, windowMs: number, max: number): Promise<boolean> {
  const windowStart = Math.floor(Date.now() / windowMs) * windowMs;
  const rows = await sql<{ count: number }>(
    `INSERT INTO rate_limits (ip_hash, bucket, window_start, count)
     VALUES ($1, $2, $3, 1)
     ON CONFLICT (ip_hash, bucket) DO UPDATE SET
       count = CASE WHEN rate_limits.window_start = EXCLUDED.window_start THEN rate_limits.count + 1 ELSE 1 END,
       window_start = EXCLUDED.window_start
     RETURNING count`,
    [ipHash, bucket, windowStart],
  );
  return (rows[0]?.count ?? max + 1) > max;
}

async function rankOf(row: ScoreRow, mode: string | null): Promise<{ rank: number; total: number }> {
  const params: unknown[] = [row.score, row.created_at, row.id];
  let where = "";
  if (mode && mode !== "all") {
    where = "WHERE mode = $4";
    params.push(mode);
  }
  const better = await sql<{ n: string | number }>(
    `SELECT COUNT(*)::int AS n FROM scores
     ${where ? where + " AND" : "WHERE"}
     (score > $1 OR (score = $1 AND created_at < $2) OR (score = $1 AND created_at = $2 AND id < $3))`,
    params,
  );
  const totalRows = await sql<{ n: string | number }>(
    mode && mode !== "all" ? "SELECT COUNT(*)::int AS n FROM scores WHERE mode = $1" : "SELECT COUNT(*)::int AS n FROM scores",
    mode && mode !== "all" ? [mode] : [],
  );
  return {
    rank: Number(better[0]?.n ?? 0) + 1,
    total: Number(totalRows[0]?.n ?? 0),
  };
}

function publicEntry(row: ScoreRow, rank: number) {
  return {
    id: row.id,
    run_id: row.run_id,
    university_name: row.university_name,
    score: row.score,
    mode: row.mode,
    term: row.term,
    building_count: row.building_count,
    verified: row.verified === 1,
    created_at: typeof row.created_at === "string" ? row.created_at : row.created_at.toISOString(),
    rank,
  };
}

async function readJsonBody(raw: string): Promise<Record<string, unknown> | null> {
  if (raw.length > MAX_BODY_BYTES) return null;
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return null;
    return parsed as Record<string, unknown>;
  } catch {
    return null;
  }
}

async function handleSession(req: ApiRequest): Promise<Response> {
  const ipHash = hashIp(req.ip);
  if (await hitRateLimit(ipHash, "session-min", 60_000, 10)) {
    return json(429, { error: "Too many requests. Please wait a moment." });
  }
  const runId = randomUUID();
  const issuedAt = Date.now();
  await sql(
    "INSERT INTO sessions (run_id, issued_at, ip_hash, consumed) VALUES ($1, $2, $3, 0)",
    [runId, issuedAt, ipHash],
  );
  return json(201, { run_id: runId, issued_at: issuedAt });
}

async function existingScoreResponse(runId: string): Promise<Response | null> {
  const rows = await sql<ScoreRow>("SELECT * FROM scores WHERE run_id = $1", [runId]);
  const row = rows[0];
  if (!row) return null;
  const { rank, total } = await rankOf(row, row.mode);
  return json(200, { id: row.id, rank, total, entry: publicEntry(row, rank) });
}

async function handleScores(req: ApiRequest): Promise<Response> {
  if (Buffer.byteLength(req.rawBody, "utf8") > MAX_BODY_BYTES) {
    return json(413, { error: "Request body is too large." });
  }
  const ipHash = hashIp(req.ip);
  if (await hitRateLimit(ipHash, "scores-min", 60_000, 5) || await hitRateLimit(ipHash, "scores-hour", 3_600_000, 30)) {
    return json(429, { error: "Too many score submissions. Please wait a moment." });
  }

  const body = await readJsonBody(req.rawBody);
  if (!body) return json(400, { error: "Invalid JSON." });

  const runId = typeof body.run_id === "string" ? body.run_id.trim() : "";
  if (!/^[0-9a-f-]{36}$/i.test(runId)) return json(400, { error: "Invalid session." });

  const replay = await existingScoreResponse(runId);
  if (replay) return replay;

  const sessions = await sql<{ run_id: string; issued_at: string | number; consumed: number }>(
    "SELECT run_id, issued_at, consumed FROM sessions WHERE run_id = $1",
    [runId],
  );
  const session = sessions[0];
  if (!session) return json(403, { error: "Session not found." });
  if (Number(session.consumed) === 1) {
    const again = await existingScoreResponse(runId);
    return again ?? json(409, { error: "This session has already been used." });
  }

  const issuedAt = Number(session.issued_at);
  if (!Number.isFinite(issuedAt) || Date.now() - issuedAt < MIN_PLAY_MS) {
    return json(425, { error: "Play time is not long enough to submit a score yet." });
  }

  const universityName = cleanName(body.university_name, 2, 64);
  const playerName = cleanName(body.player_name, 2, 24) ?? (universityName ? universityName.slice(0, 24) : null);
  const mode = typeof body.mode === "string" && MODES.has(body.mode) ? (body.mode as ScoreMode) : null;
  const score = asInt(body.score, 0, 50000);
  const term = asInt(body.term, 1, 200);
  const buildingCount = asInt(body.building_count, 0, 200);
  const kpi = parseKpi(body.kpi);
  if (!playerName || !universityName || !mode || score === null || term === null || buildingCount === null || !kpi) {
    return json(400, { error: "Score fields are invalid." });
  }

  let storedScore = score;
  let storedTerm = term;
  let storedBuildings = buildingCount;
  let verified = 1;

  const replayBundle = body.replayBundle as { claimedTp?: unknown; mode?: unknown } | undefined;
  const years4Replay = Boolean(replayBundle && typeof replayBundle === "object" && replayBundle.mode === "years4");
  if (mode === "sprint" || years4Replay) {
    if (!replayBundle || typeof replayBundle !== "object") return json(400, { error: "A replay bundle is required for this score." });
    const { verifyReplay } = await import("../src/sim/ReplayVerifier.ts");
    const result = verifyReplay(replayBundle as Parameters<typeof verifyReplay>[0]);
    if (!result.verified || result.computedTp !== Math.round(Number(replayBundle.claimedTp))) {
      return json(422, { error: result.reason ?? "Replay verification failed." });
    }
    storedScore = result.computedTp;
    storedTerm = Math.max(1, Math.min(200, result.computedTerm));
    storedBuildings = Math.max(0, Math.min(200, result.buildingCount));
    verified = 1;
  }

  try {
    const inserted = await sql<ScoreRow>(
      `INSERT INTO scores
        (run_id, player_name, university_name, score, mode, term, building_count, kpi_json, verified)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       RETURNING *`,
      [runId, playerName, universityName, storedScore, mode, storedTerm, storedBuildings, JSON.stringify(kpi), verified],
    );
    await sql("UPDATE sessions SET consumed = 1 WHERE run_id = $1", [runId]);
    const row = inserted[0];
    const { rank, total } = await rankOf(row, mode);
    return json(201, { id: row.id, rank, total, entry: publicEntry(row, rank) });
  } catch (error) {
    const message = error instanceof Error ? error.message : "unknown";
    console.error(JSON.stringify({ level: "error", path: "/api/scores", error: message }));
    const again = await existingScoreResponse(runId);
    if (again) return again;
    return json(500, { error: "The score could not be saved." });
  }
}

async function handleLeaderboard(req: ApiRequest): Promise<Response> {
  const ipHash = hashIp(req.ip);
  if (await hitRateLimit(ipHash, "leaderboard-min", 60_000, 60)) {
    return json(429, { error: "Too many requests. Please wait a moment." });
  }
  const modeRaw = req.query.get("mode") ?? "all";
  const mode = modeRaw === "all" || MODES.has(modeRaw) ? modeRaw : null;
  if (!mode) return json(400, { error: "Invalid mode." });
  const limitRaw = Number(req.query.get("limit") ?? "50");
  const limit = Number.isFinite(limitRaw) ? Math.max(1, Math.min(200, Math.round(limitRaw))) : 50;

  const rows = mode === "all"
    ? await sql<ScoreRow>(
      `SELECT * FROM scores ORDER BY score DESC, created_at ASC, id ASC LIMIT $1`,
      [limit],
    )
    : await sql<ScoreRow>(
      `SELECT * FROM scores WHERE mode = $1 ORDER BY score DESC, created_at ASC, id ASC LIMIT $2`,
      [mode, limit],
    );
  const totalRows = mode === "all"
    ? await sql<{ n: string | number }>("SELECT COUNT(*)::int AS n FROM scores")
    : await sql<{ n: string | number }>("SELECT COUNT(*)::int AS n FROM scores WHERE mode = $1", [mode]);

  return json(200, {
    mode,
    total: Number(totalRows[0]?.n ?? 0),
    entries: rows.map((row, index) => publicEntry(row, index + 1)),
  });
}

async function handleHealth(): Promise<Response> {
  try {
    const db = await pingDatabase();
    return json(200, { ok: true, db });
  } catch (error) {
    const message = error instanceof Error ? error.message : "unknown";
    console.error(JSON.stringify({ level: "error", path: "/api/health", error: message }));
    return json(500, { ok: false, error: "Could not connect to the database." });
  }
}

export async function handleApi(req: ApiRequest): Promise<Response | null> {
  if (!req.path.startsWith("/api/")) return null;
  try {
    if (req.path === "/api/health" && (req.method === "GET" || req.method === "HEAD")) return await handleHealth();
    if (req.path === "/api/session" && req.method === "POST") return await handleSession(req);
    if (req.path === "/api/scores" && req.method === "POST") return await handleScores(req);
    if (req.path === "/api/leaderboard" && req.method === "GET") return await handleLeaderboard(req);
    if (req.path.startsWith("/api/")) return json(404, { error: "Not found." });
    return null;
  } catch (error) {
    const message = error instanceof Error ? error.message : "unknown";
    console.error(JSON.stringify({ level: "error", path: req.path, method: req.method, error: message }));
    return json(500, { error: "Server error." });
  }
}

export async function handleWebRequest(request: Request): Promise<Response> {
  const { serveApi } = await import("./handler.ts");
  const response = await serveApi(request);
  return response ?? json(404, { error: "Not found." });
}
