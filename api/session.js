import { handleSession } from "./_lib/routes.js";
import { safeError, sendError } from "./_lib/http.js";

export default async function handler(req, res) {
  try {
    await handleSession(req, res);
  } catch (err) {
    if (res.headersSent) return;
    sendError(res, 500, safeError(err));
  }
}
