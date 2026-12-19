CREATE TABLE IF NOT EXISTS sessions (
  run_id TEXT PRIMARY KEY,
  issued_at BIGINT NOT NULL,
  ip_hash TEXT,
  consumed INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS scores (
  id SERIAL PRIMARY KEY,
  run_id TEXT UNIQUE NOT NULL,
  player_name TEXT NOT NULL,
  university_name TEXT NOT NULL,
  score INTEGER NOT NULL,
  mode TEXT NOT NULL CHECK (mode IN ('cards', 'classic', 'sprint')),
  term INTEGER NOT NULL,
  building_count INTEGER NOT NULL,
  kpi_json TEXT NOT NULL,
  verified INTEGER NOT NULL DEFAULT 1,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_scores_mode_rank
  ON scores (mode, score DESC, created_at ASC, id ASC);

CREATE INDEX IF NOT EXISTS idx_scores_rank
  ON scores (score DESC, created_at ASC, id ASC);

CREATE TABLE IF NOT EXISTS rate_limits (
  ip_hash TEXT NOT NULL,
  bucket TEXT NOT NULL,
  window_start BIGINT NOT NULL,
  count INTEGER NOT NULL,
  PRIMARY KEY (ip_hash, bucket)
);
