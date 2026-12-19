import { handleHealth } from "./_lib/routes.js";
import { hasDatabaseUrl } from "./_lib/db.js";
import { safeError } from "./_lib/http.js";

export default async function handler(req, res) {
  try {
    await handleHealth(req, res);
  } catch (err) {
    if (res.headersSent) return;
    res.statusCode = 500;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.setHeader("Cache-Control", "no-store");
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.end(JSON.stringify({
      ok: false,
      db: "postgres",
      hasDatabaseUrl: hasDatabaseUrl(),
      error: safeError(err),
    }));
  }
}
