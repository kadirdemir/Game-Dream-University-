import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { extname, join, normalize, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { handleApi } from "./api.ts";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const distDir = resolve(root, "dist");
const port = Number(process.env.PORT || 4173);
const host = process.env.HOST || "0.0.0.0";

const MIME: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".map": "application/json",
};

function clientIp(req: IncomingMessage): string {
  const forwarded = req.headers["x-forwarded-for"];
  if (typeof forwarded === "string" && forwarded.trim()) return forwarded.split(",")[0].trim();
  return req.socket.remoteAddress || "unknown";
}

async function readBody(req: IncomingMessage, limit: number): Promise<string> {
  const chunks: Buffer[] = [];
  let size = 0;
  for await (const chunk of req) {
    const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    size += buf.length;
    if (size > limit) {
      const err = new Error("too_large");
      throw err;
    }
    chunks.push(buf);
  }
  return Buffer.concat(chunks).toString("utf8");
}

function send(res: ServerResponse, response: Response): void {
  res.statusCode = response.status;
  response.headers.forEach((value, key) => res.setHeader(key, value));
  void response.arrayBuffer().then((buf) => res.end(Buffer.from(buf)));
}

const PANEL_ROUTE = "/siralama-kadir-84a9f2c1";

function safeDistPath(urlPath: string): string | null {
  const decoded = decodeURIComponent(urlPath.split("?")[0] || "/");
  if (decoded === PANEL_ROUTE || decoded === `${PANEL_ROUTE}/`) {
    return join(distDir, "siralama-kadir-84a9f2c1", "index.html");
  }
  const relative = decoded === "/" ? "index.html" : decoded.replace(/^\/+/, "");
  const resolved = resolve(distDir, normalize(relative));
  if (resolved !== distDir && !resolved.startsWith(distDir + sep)) return null;
  if (existsSync(resolved) && statSync(resolved).isDirectory()) {
    const indexFile = join(resolved, "index.html");
    if (indexFile.startsWith(distDir + sep) && existsSync(indexFile)) return indexFile;
  }
  return resolved;
}

const server = createServer((req, res) => {
  void (async () => {
    const url = new URL(req.url || "/", `http://${req.headers.host || "127.0.0.1"}`);
    if (url.pathname.startsWith("/api/")) {
      let rawBody = "";
      try {
        rawBody = req.method === "GET" || req.method === "HEAD" ? "" : await readBody(req, 16 * 1024);
      } catch {
        send(res, new Response(JSON.stringify({ error: "Request body is too large." }), {
          status: 413,
          headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" },
        }));
        return;
      }
      const headers: Record<string, string | undefined> = {};
      for (const [key, value] of Object.entries(req.headers)) {
        headers[key] = Array.isArray(value) ? value.join(",") : value;
      }
      const response = await handleApi({
        method: req.method || "GET",
        path: url.pathname,
        query: url.searchParams,
        headers,
        ip: clientIp(req),
        rawBody,
      });
      send(res, response ?? new Response("Not found", { status: 404 }));
      return;
    }

    const filePath = safeDistPath(url.pathname);
    const panelRequest = url.pathname === PANEL_ROUTE || url.pathname.startsWith(`${PANEL_ROUTE}/`);
    const target = filePath && existsSync(filePath) && statSync(filePath).isFile()
      ? filePath
      : panelRequest
        ? null
        : join(distDir, "index.html");
    if (!target) {
      res.statusCode = 404;
      res.end("Not found");
      return;
    }
    if (!existsSync(target)) {
      res.statusCode = 503;
      res.end("Build missing");
      return;
    }
    res.statusCode = 200;
    res.setHeader("Content-Type", MIME[extname(target)] || "application/octet-stream");
    createReadStream(target).pipe(res);
  })().catch(() => {
    if (!res.headersSent) {
      res.statusCode = 500;
      res.end("Server error");
    }
  });
});

server.listen(port, host, () => {
  console.log(`Hayalindeki Üniversite http://127.0.0.1:${port}/`);
});
