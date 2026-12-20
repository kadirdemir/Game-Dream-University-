const MIGRATION_ID = "20261219_reset_seed_world_10";
const LOCK_KEY = 2026121901;

const SEED_ROWS = [
  ["8f0c2a10-6b41-4d2e-9a71-1c8e4b90a101", "Elena Rossi", "ETH Zurich", 1680, "cards", 15, 18, "2026-12-18T08:10:00Z", { MS: 78, AI: 82, AK: 80, AC: 74, OM: 77, PM: 71 }],
  ["8f0c2a10-6b41-4d2e-9a71-1c8e4b90a102", "Kenji Sato", "University of Tokyo", 1540, "classic", 14, 17, "2026-12-18T09:20:00Z", { MS: 74, AI: 79, AK: 81, AC: 70, OM: 73, PM: 69 }],
  ["8f0c2a10-6b41-4d2e-9a71-1c8e4b90a103", "Claire Moreau", "Sorbonne University", 1425, "cards", 13, 15, "2026-12-18T10:30:00Z", { MS: 71, AI: 76, AK: 78, AC: 68, OM: 72, PM: 66 }],
  ["8f0c2a10-6b41-4d2e-9a71-1c8e4b90a104", "Liam O'Connor", "University of Oxford", 1360, "classic", 13, 16, "2026-12-18T11:40:00Z", { MS: 70, AI: 75, AK: 77, AC: 67, OM: 70, PM: 65 }],
  ["8f0c2a10-6b41-4d2e-9a71-1c8e4b90a105", "Maya Patel", "MIT", 1290, "cards", 12, 14, "2026-12-18T12:50:00Z", { MS: 69, AI: 80, AK: 79, AC: 66, OM: 68, PM: 64 }],
  ["8f0c2a10-6b41-4d2e-9a71-1c8e4b90a106", "Lukas Weber", "TU Munich", 1185, "cards", 11, 13, "2026-12-18T14:00:00Z", { MS: 66, AI: 72, AK: 74, AC: 64, OM: 67, PM: 62 }],
  ["8f0c2a10-6b41-4d2e-9a71-1c8e4b90a107", "Min-ji Kim", "Seoul National University", 1095, "classic", 11, 12, "2026-12-18T15:10:00Z", { MS: 64, AI: 70, AK: 73, AC: 63, OM: 66, PM: 61 }],
  ["8f0c2a10-6b41-4d2e-9a71-1c8e4b90a108", "Noah Tremblay", "University of Toronto", 980, "cards", 10, 11, "2026-12-18T16:20:00Z", { MS: 62, AI: 68, AK: 69, AC: 61, OM: 64, PM: 59 }],
  ["8f0c2a10-6b41-4d2e-9a71-1c8e4b90a109", "Chloe Tan", "National University of Singapore", 890, "cards", 9, 10, "2026-12-18T17:30:00Z", { MS: 60, AI: 66, AK: 67, AC: 59, OM: 62, PM: 57 }],
  ["8f0c2a10-6b41-4d2e-9a71-1c8e4b90a10a", "Mateo Silva", "University of Melbourne", 765, "classic", 8, 9, "2026-12-18T18:40:00Z", { MS: 58, AI: 63, AK: 64, AC: 57, OM: 60, PM: 55 }],
];

async function migrationColumn(client) {
  const result = await client.query(
    `SELECT column_name
     FROM information_schema.columns
     WHERE table_schema = current_schema()
       AND table_name = 'schema_migrations'`,
  );
  const columns = new Set(result.rows.map((row) => row.column_name));
  if (columns.has("id")) return "id";
  if (columns.has("name")) return "name";
  throw new Error("schema_migrations is missing a migration key column");
}

export async function applyWorldSeed(client) {
  await client.query("BEGIN");
  try {
    await client.query("SELECT pg_advisory_xact_lock($1)", [LOCK_KEY]);
    await client.query(`
      CREATE TABLE IF NOT EXISTS schema_migrations (
        id TEXT PRIMARY KEY,
        applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `);
    const column = await migrationColumn(client);
    const claimed = await client.query(
      `INSERT INTO schema_migrations (${column})
       VALUES ($1)
       ON CONFLICT (${column}) DO NOTHING
       RETURNING ${column}`,
      [MIGRATION_ID],
    );
    if (claimed.rows.length > 0) {
      const existing = await client.query("SELECT COUNT(*)::int AS n FROM scores");
      const alreadyHasScores = Number(existing.rows[0]?.n ?? 0) > 0;
      if (alreadyHasScores) {
        await client.query("COMMIT");
        return false;
      }
      for (const row of SEED_ROWS) {
        const [runId, player, university, score, mode, term, buildings, createdAt, kpi] = row;
        await client.query(
          `INSERT INTO scores
            (run_id, player_name, university_name, score, mode, term, building_count, kpi_json, verified, created_at)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, 1, $9)`,
          [runId, player, university, score, mode, term, buildings, JSON.stringify(kpi), createdAt],
        );
      }
    }
    await client.query("COMMIT");
    return claimed.rows.length > 0;
  } catch (error) {
    await client.query("ROLLBACK").catch(() => undefined);
    throw error;
  }
}
