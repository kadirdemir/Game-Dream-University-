import { handleScores } from "./_lib/routes.js";
import { safeError, sendError } from "./_lib/http.js";

export default async function handler(req, res) {
  try {
    await handleScores(req, res);
  } catch (err) {
    if (res.headersSent) return;
    if (err instanceof Error && err.message === "too_large") {
      sendError(res, 413, "Request body is too large.");
      return;
    }
    sendError(res, 500, safeError(err));
  }
}
