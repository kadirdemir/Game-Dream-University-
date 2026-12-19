import { readdir, readFile } from "node:fs/promises";
import type { PGlite } from "@electric-sql/pglite";
import type { Pool } from "pg";
import { applyWorldSeed } from "../api/_lib/seedWorld.js";

const databaseUrl = process.env.DATABASE_URL?.trim() ?? "";
const published = (process.env.CURSOR_APP_ID?.trim() ?? "") !== "";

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

type LocalDb = PGlite;

const cache = globalThis as unknown as {
  dbPool?: Pool;
  dbLocal?: Promise<LocalDb>;
  dbSchema?: Promise<void>;
};

export function databaseKind(): "postgres" | "pglite" {
  return databaseUrl !== "" ? "postgres" : "pglite";
}

function logDbError(scope: string, error: unknown): void {
  const message = error instanceof Error ? error.message : "unknown";
  console.error(JSON.stringify({ level: "error", scope, error: message }));
}

function pgSsl(connectionString: string): boolean | undefined {
  if (/sslmode=disable/i.test(connectionString)) return false;
  if (/localhost|127\.0\.0\.1/i.test(connectionString)) return undefined;
  return true;
}

async function getPool(): Promise<Pool> {
  if (cache.dbPool) return cache.dbPool;
  const pg = await import("pg");
  const PoolCtor = pg.default?.Pool ?? pg.Pool;
  cache.dbPool = new PoolCtor({
    connectionString: databaseUrl,
    max: 1,
    idleTimeoutMillis: 10_000,
    connectionTimeoutMillis: 8_000,
    ssl: pgSsl(databaseUrl),
  });
  cache.dbPool.on("error", (error) => {
    logDbError("pg-pool", error);
  });
  return cache.dbPool;
}

async function getLocal(): Promise<LocalDb> {
  const building =
    process.env.npm_lifecycle_event === "build" || process.env.NEXT_PHASE === "phase-production-build";
  if (published && !building) {
    throw new Error("DATABASE_URL is not set: declare the database in cursor-app.json and publish again");
  }
  cache.dbLocal ??= startLocal().catch((error: unknown) => {
    cache.dbLocal = undefined;
    throw error;
  });
  return cache.dbLocal;
}

async function applySchema(): Promise<void> {
  if (databaseUrl !== "") {
    const pool = await getPool();
    await pool.query(SCHEMA_SQL);
    const client = await pool.connect();
    try {
      await applyWorldSeed(client);
    } finally {
      client.release();
    }
    return;
  }
  const db = await getLocal();
  await db.exec(SCHEMA_SQL);
  await applyWorldSeed(db);
}

export async function ensureSchema(): Promise<void> {
  cache.dbSchema ??= applySchema().catch((error: unknown) => {
    cache.dbSchema = undefined;
    logDbError("schema", error);
    throw error;
  });
  await cache.dbSchema;
}

export async function sql<T = Record<string, unknown>>(
  text: string,
  params: unknown[] = [],
): Promise<T[]> {
  await ensureSchema();
  if (databaseUrl !== "") {
    const pool = await getPool();
    return (await pool.query(text, params)).rows as T[];
  }
  return (await (await getLocal()).query<T>(text, params)).rows;
}

export async function pingDatabase(): Promise<"postgres" | "pglite"> {
  await sql("SELECT 1 AS ok");
  return databaseKind();
}

async function startLocal(): Promise<LocalDb> {
  const building =
    process.env.npm_lifecycle_event === "build" || process.env.NEXT_PHASE === "phase-production-build";
  if (published && !building) {
    throw new Error("DATABASE_URL is not set: declare the database in cursor-app.json and publish again");
  }
  const { PGlite } = await import("@electric-sql/pglite");
  const db = new PGlite(process.env.NODE_ENV === "production" ? undefined : ".pglite");
  try {
    await db.exec("create table if not exists schema_migrations (name text primary key)");
    const done = new Set(
      (await db.query<{ name: string }>("select name from schema_migrations")).rows.map((r) => r.name),
    );
    const files = (await readdir("migrations").catch(() => [])).filter((f) => f.endsWith(".sql")).sort();
    for (const file of files.filter((f) => !done.has(f))) {
      const migration = await readFile(`migrations/${file}`, "utf8");
      await db.transaction(async (tx) => {
        await tx.exec(migration);
        await tx.query("insert into schema_migrations (name) values ($1)", [file]);
      });
    }
    await db.exec(SCHEMA_SQL);
    return db;
  } catch (error) {
    await db.close().catch(() => undefined);
    throw error;
  }
}
