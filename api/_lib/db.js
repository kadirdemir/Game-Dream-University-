import pg from "pg";
import { applyWorldSeed } from "./seedWorld.js";

const SCHEMA_SQL = `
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
`;

const cache = globalThis;

export function databaseUrl() {
  return (
    process.env.DATABASE_URL ||
    process.env.POSTGRES_URL ||
    process.env.POSTGRES_PRISMA_URL ||
    ""
  ).trim();
}

export function hasDatabaseUrl() {
  return databaseUrl() !== "";
}

function poolSsl(connectionString) {
  if (connectionString.includes("localhost") || connectionString.includes("127.0.0.1")) return false;
  return { rejectUnauthorized: false };
}

function getPool() {
  const connectionString = databaseUrl();
  if (!connectionString) {
    throw new Error("DATABASE_URL is not set");
  }
  if (!cache.__huPgPool) {
    const { Pool } = pg;
    cache.__huPgPool = new Pool({
      connectionString,
      max: 1,
      idleTimeoutMillis: 10_000,
      connectionTimeoutMillis: 8_000,
      ssl: poolSsl(connectionString),
    });
    cache.__huPgPool.on("error", (error) => {
      const message = error instanceof Error ? error.message : "unknown";
      console.error(JSON.stringify({ level: "error", scope: "pg-pool", error: message }));
    });
  }
  return cache.__huPgPool;
}

async function ensureSchema() {
  if (!cache.__huPgSchema) {
    cache.__huPgSchema = (async () => {
      const pool = getPool();
      await pool.query(SCHEMA_SQL);
      const client = await pool.connect();
      try {
        await applyWorldSeed(client);
      } finally {
        client.release();
      }
    })().catch((error) => {
      cache.__huPgSchema = undefined;
      throw error;
    });
  }
  await cache.__huPgSchema;
}

export { ensureSchema };

export async function sql(text, params = []) {
  await ensureSchema();
  const result = await getPool().query(text, params);
  return result.rows;
}

export async function pingDatabase() {
  await sql("SELECT 1 AS ok");
}
