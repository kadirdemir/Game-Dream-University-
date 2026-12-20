import { createHash, randomUUID } from "node:crypto";
import { hasDatabaseUrl, pingDatabase, sql } from "./db.js";
import { clientIp, parseJsonObject, readBody, requestUrl, sendError, sendJson } from "./http.js";

const MIN_PLAY_MS = 2_000;
const MODES = new Set(["cards", "classic", "sprint"]);
const KPI_KEYS = ["MS", "AI", "AK", "AC", "OM", "PM"];

function hashIp(ip) {
  return createHash("sha256").update(ip || "unknown").digest("hex");
}

function cleanName(value, min, max) {
  if (typeof value !== "string") return null;
  const cleaned = value.replace(/[\u0000-\u001F\u007F]/g, "").trim();
  if (cleaned.length < min || cleaned.length > max) return null;
  return cleaned;
}

function asInt(value, min, max) {
  if (typeof value !== "number" || !Number.isInteger(value)) return null;
  if (value < min || value > max) return null;
  return value;
}

function parseKpi(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const out = {};
  for (const key of KPI_KEYS) {
    const n = value[key];
    if (typeof n !== "number" || !Number.isFinite(n) || n < 0 || n > 100) return null;
    out[key] = Math.round(n);
  }
  return out;
}

async function hitRateLimit(ipHash, bucket, windowMs, max) {
  const windowStart = Math.floor(Date.now() / windowMs) * windowMs;
  const rows = await sql(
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

async function rankOf(row, mode) {
  const params = [row.score, row.created_at, row.id];
  let where = "";
  if (mode && mode !== "all") {
    where = "WHERE mode = $4";
    params.push(mode);
  }
  const better = await sql(
    `SELECT COUNT(*)::int AS n FROM scores
     ${where ? where + " AND" : "WHERE"}
     (score > $1 OR (score = $1 AND created_at < $2) OR (score = $1 AND created_at = $2 AND id < $3))`,
    params,
  );
  const totalRows = await sql(
    mode && mode !== "all" ? "SELECT COUNT(*)::int AS n FROM scores WHERE mode = $1" : "SELECT COUNT(*)::int AS n FROM scores",
    mode && mode !== "all" ? [mode] : [],
  );
  return {
    rank: Number(better[0]?.n ?? 0) + 1,
    total: Number(totalRows[0]?.n ?? 0),
  };
}

function publicEntry(row, rank) {
  const created = row.created_at;
  return {
    id: row.id,
    run_id: row.run_id,
    university_name: row.university_name,
    score: row.score,
    mode: row.mode,
    term: row.term,
    building_count: row.building_count,
    verified: row.verified === 1,
    created_at: typeof created === "string" ? created : created.toISOString(),
    rank,
  };
}

async function existingScore(res, runId) {
  const rows = await sql("SELECT * FROM scores WHERE run_id = $1", [runId]);
  const row = rows[0];
  if (!row) return false;
  const { rank, total } = await rankOf(row, row.mode);
  sendJson(res, 200, { id: row.id, rank, total, entry: publicEntry(row, rank) });
  return true;
}

export async function handleHealth(req, res) {
  if (req.method !== "GET" && req.method !== "HEAD") {
    sendError(res, 405, "Method not allowed.");
    return;
  }
  await pingDatabase();
  sendJson(res, 200, { ok: true, db: "postgres", hasDatabaseUrl: hasDatabaseUrl() });
}

export async function handleSession(req, res) {
  if (req.method !== "POST") {
    sendError(res, 405, "Method not allowed.");
    return;
  }
  const ipHash = hashIp(clientIp(req));
  if (await hitRateLimit(ipHash, "session-min", 60_000, 10)) {
    sendError(res, 429, "Too many requests. Please wait a moment.");
    return;
  }
  const runId = randomUUID();
  const issuedAt = Date.now();
  await sql(
    "INSERT INTO sessions (run_id, issued_at, ip_hash, consumed) VALUES ($1, $2, $3, 0)",
    [runId, issuedAt, ipHash],
  );
  sendJson(res, 201, { run_id: runId, issued_at: issuedAt });
}

export async function handleLeaderboard(req, res) {
  if (req.method !== "GET" && req.method !== "HEAD") {
    sendError(res, 405, "Method not allowed.");
    return;
  }
  const ipHash = hashIp(clientIp(req));
  if (await hitRateLimit(ipHash, "leaderboard-min", 60_000, 60)) {
    sendError(res, 429, "Too many requests. Please wait a moment.");
    return;
  }
  const url = requestUrl(req);
  const modeRaw = url.searchParams.get("mode") ?? "all";
  const mode = modeRaw === "all" || MODES.has(modeRaw) ? modeRaw : null;
  if (!mode) {
    sendError(res, 400, "Invalid mode.");
    return;
  }
  const limitRaw = Number(url.searchParams.get("limit") ?? "50");
  const limit = Number.isFinite(limitRaw) ? Math.max(1, Math.min(200, Math.round(limitRaw))) : 50;
  const rows = mode === "all"
    ? await sql("SELECT * FROM scores ORDER BY score DESC, created_at ASC, id ASC LIMIT $1", [limit])
    : await sql("SELECT * FROM scores WHERE mode = $1 ORDER BY score DESC, created_at ASC, id ASC LIMIT $2", [mode, limit]);
  const totalRows = mode === "all"
    ? await sql("SELECT COUNT(*)::int AS n FROM scores")
    : await sql("SELECT COUNT(*)::int AS n FROM scores WHERE mode = $1", [mode]);
  sendJson(res, 200, {
    mode,
    total: Number(totalRows[0]?.n ?? 0),
    entries: rows.map((row, index) => publicEntry(row, index + 1)),
  });
}

export async function handleScores(req, res) {
  if (req.method !== "POST") {
    sendError(res, 405, "Method not allowed.");
    return;
  }
  const rawBody = await readBody(req);
  if (Buffer.byteLength(rawBody, "utf8") > 16 * 1024) {
    sendError(res, 413, "Request body is too large.");
    return;
  }
  const ipHash = hashIp(clientIp(req));
  if (await hitRateLimit(ipHash, "scores-min", 60_000, 5) || await hitRateLimit(ipHash, "scores-hour", 3_600_000, 30)) {
    sendError(res, 429, "Too many score submissions. Please wait a moment.");
    return;
  }
  const body = parseJsonObject(rawBody);
  if (!body) {
    sendError(res, 400, "Invalid JSON.");
    return;
  }
  const runId = typeof body.run_id === "string" ? body.run_id.trim() : "";
  if (!/^[0-9a-f-]{36}$/i.test(runId)) {
    sendError(res, 400, "Invalid session.");
    return;
  }
  if (await existingScore(res, runId)) return;

  const sessions = await sql("SELECT run_id, issued_at, consumed FROM sessions WHERE run_id = $1", [runId]);
  const session = sessions[0];
  if (!session) {
    sendError(res, 403, "Session not found.");
    return;
  }
  if (Number(session.consumed) === 1) {
    if (await existingScore(res, runId)) return;
    sendError(res, 409, "This session has already been used.");
    return;
  }

  const issuedAt = Number(session.issued_at);
  if (!Number.isFinite(issuedAt) || Date.now() - issuedAt < MIN_PLAY_MS) {
    sendError(res, 425, "Play time is not long enough to submit a score yet.");
    return;
  }

  const universityName = cleanName(body.university_name, 2, 64);
  const playerName = cleanName(body.player_name, 2, 24) || (universityName ? universityName.slice(0, 24) : null);
  const mode = typeof body.mode === "string" && MODES.has(body.mode) ? body.mode : null;
  const score = asInt(body.score, 0, 50000);
  const term = asInt(body.term, 1, 200);
  const buildingCount = asInt(body.building_count, 0, 200);
  const kpi = parseKpi(body.kpi);
  if (!playerName || !universityName || !mode || score === null || term === null || buildingCount === null || !kpi) {
    sendError(res, 400, "Score fields are invalid.");
    return;
  }

  let storedScore = score;
  let storedTerm = term;
  let storedBuildings = buildingCount;

  const replayBundle = body.replayBundle;
  const years4Replay = Boolean(replayBundle && typeof replayBundle === "object" && replayBundle.mode === "years4");
  if (mode === "sprint" || years4Replay) {
    if (!replayBundle || typeof replayBundle !== "object") {
      sendError(res, 400, "A replay bundle is required for this score.");
      return;
    }
    const { verifyReplay } = await import("./replayVerifier.mjs");
    const result = verifyReplay(replayBundle);
    if (!result.verified || result.computedTp !== Math.round(Number(replayBundle.claimedTp))) {
      sendError(res, 422, result.reason ?? "Replay verification failed.");
      return;
    }
    storedScore = result.computedTp;
    storedTerm = Math.max(1, Math.min(200, result.computedTerm));
    storedBuildings = Math.max(0, Math.min(200, result.buildingCount));
  }

  try {
    const inserted = await sql(
      `INSERT INTO scores
        (run_id, player_name, university_name, score, mode, term, building_count, kpi_json, verified)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       RETURNING *`,
      [runId, playerName, universityName, storedScore, mode, storedTerm, storedBuildings, JSON.stringify(kpi), 1],
    );
    await sql("UPDATE sessions SET consumed = 1 WHERE run_id = $1", [runId]);
    const row = inserted[0];
    const { rank, total } = await rankOf(row, mode);
    sendJson(res, 201, { id: row.id, rank, total, entry: publicEntry(row, rank) });
  } catch (error) {
    if (await existingScore(res, runId)) return;
    throw error;
  }
}
