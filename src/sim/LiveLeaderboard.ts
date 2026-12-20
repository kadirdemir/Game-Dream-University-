export type LiveMode = "cards" | "classic" | "sprint";
export type LiveFilter = "all" | LiveMode;

export interface LiveScoreEntry {
  id: number;
  run_id: string;
  university_name: string;
  score: number;
  mode: LiveMode;
  term: number;
  building_count: number;
  verified: boolean;
  created_at: string;
  rank: number;
}

export interface LiveSaveResult {
  id: number;
  rank: number;
  total: number;
  entry: LiveScoreEntry;
}

const RUN_KEY = "hu_live_run_v1";

export function readStoredRunId(): string | null {
  try {
    const raw = sessionStorage.getItem(RUN_KEY);
    return raw && raw.length <= 64 ? raw : null;
  } catch {
    return null;
  }
}

export function storeRunId(runId: string): void {
  try {
    sessionStorage.setItem(RUN_KEY, runId);
  } catch {
    // ignore quota
  }
}

export function clearStoredRunId(): void {
  try {
    sessionStorage.removeItem(RUN_KEY);
  } catch {
    // ignore
  }
}

async function readApiError(res: Response, fallback: string): Promise<string> {
  const text = await res.text().catch(() => "");
  try {
    const data = JSON.parse(text) as { error?: unknown };
    if (typeof data.error === "string" && data.error.trim()) return data.error.trim();
  } catch {
    // Plain-text host errors should not leak into the UI.
  }
  if (res.status >= 500) return "The server is not responding right now. Try again in a moment.";
  return fallback;
}

export async function issueRunSession(): Promise<{ run_id: string; issued_at: number }> {
  const res = await fetch("/api/session", { method: "POST", headers: { Accept: "application/json" } });
  if (!res.ok) throw new Error(await readApiError(res, "Could not start a ranking session."));
  const data = (await res.json()) as { run_id?: unknown; issued_at?: unknown };
  if (typeof data.run_id !== "string" || data.run_id.length < 8) throw new Error("Could not start a ranking session.");
  storeRunId(data.run_id);
  return { run_id: data.run_id, issued_at: typeof data.issued_at === "number" ? data.issued_at : Date.now() };
}

export async function fetchLiveLeaderboard(mode: LiveFilter = "all"): Promise<{ mode: LiveFilter; total: number; entries: LiveScoreEntry[] }> {
  const res = await fetch(`/api/leaderboard?mode=${encodeURIComponent(mode)}&limit=50`, {
    headers: { Accept: "application/json" },
    cache: "no-store",
  });
  if (!res.ok) throw new Error(await readApiError(res, "The live ranking could not be loaded right now."));
  const data = (await res.json()) as { mode?: LiveFilter; total?: number; entries?: LiveScoreEntry[] };
  return {
    mode: data.mode ?? mode,
    total: Number(data.total) || 0,
    entries: Array.isArray(data.entries) ? data.entries : [],
  };
}

export async function submitLiveScore(payload: {
  run_id: string;
  university_name: string;
  score: number;
  mode: LiveMode;
  term: number;
  building_count: number;
  kpi: Record<string, number>;
  replayBundle?: unknown;
}): Promise<LiveSaveResult> {
  const res = await fetch("/api/scores", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(payload),
  });
  const text = await res.text().catch(() => "");
  let data: Partial<LiveSaveResult> & { error?: string } = {};
  try {
    data = JSON.parse(text) as Partial<LiveSaveResult> & { error?: string };
  } catch {
    data = {};
  }
  if (!res.ok) {
    const fallback = res.status >= 500
      ? "The server is not responding right now. Try again in a moment."
      : "The score could not be saved.";
    const err = new Error(typeof data.error === "string" && data.error.trim() ? data.error.trim() : fallback) as Error & { status?: number };
    err.status = res.status;
    throw err;
  }
  if (typeof data.id !== "number" || typeof data.rank !== "number" || typeof data.total !== "number" || !data.entry) {
    throw new Error("The score could not be saved.");
  }
  return data as LiveSaveResult;
}
