import { handleApi, jsonError, type ApiRequest } from "./api.ts";

const MAX_BODY_BYTES = 16 * 1024;

interface NodeLikeRequest {
  url?: string;
  method?: string;
  headers?: Record<string, string | string[] | undefined>;
  body?: unknown;
  socket?: { remoteAddress?: string };
}

interface NodeLikeResponse {
  statusCode: number;
  setHeader: (name: string, value: string) => void;
  end: (body?: string | Buffer) => void;
}

function isNodeResponse(value: unknown): value is NodeLikeResponse {
  if (!value || typeof value !== "object") return false;
  const res = value as NodeLikeResponse;
  return typeof res.setHeader === "function" && typeof res.end === "function";
}

function isWebRequest(value: unknown): value is Request {
  if (!value || typeof value !== "object") return false;
  const req = value as Request;
  return typeof req.headers?.get === "function" && typeof req.url === "string" && typeof req.arrayBuffer === "function";
}

function headerValue(headers: Record<string, string | string[] | undefined> | undefined, name: string): string {
  if (!headers) return "";
  const raw = headers[name] ?? headers[name.toLowerCase()];
  if (Array.isArray(raw)) return raw[0] ?? "";
  return typeof raw === "string" ? raw : "";
}

function absoluteUrl(url: string, host: string): string {
  if (/^https?:\/\//i.test(url)) return url;
  const safeHost = host.trim() || "localhost";
  const path = url.startsWith("/") ? url : `/${url}`;
  return `https://${safeHost}${path}`;
}

async function readNodeBody(req: NodeLikeRequest): Promise<string> {
  if (typeof req.body === "string") return req.body;
  if (Buffer.isBuffer(req.body)) return req.body.toString("utf8");
  if (req.body && typeof req.body === "object") return JSON.stringify(req.body);
  const method = (req.method ?? "GET").toUpperCase();
  if (method === "GET" || method === "HEAD") return "";
  const stream = req as NodeLikeRequest & AsyncIterable<unknown>;
  if (typeof stream[Symbol.asyncIterator] !== "function") return "";
  const chunks: Buffer[] = [];
  let size = 0;
  for await (const chunk of stream) {
    const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(String(chunk));
    size += buf.length;
    if (size > MAX_BODY_BYTES) {
      const err = new Error("too_large");
      throw err;
    }
    chunks.push(buf);
  }
  return Buffer.concat(chunks).toString("utf8");
}

async function toApiRequest(input: unknown): Promise<ApiRequest> {
  if (isWebRequest(input)) {
    const host = input.headers.get("host") ?? "";
    const url = new URL(absoluteUrl(input.url, host));
    const method = input.method || "GET";
    const rawBody = method === "GET" || method === "HEAD" ? "" : await input.text();
    const forwarded = input.headers.get("x-forwarded-for") ?? "";
    const ip = forwarded.split(",")[0]?.trim() || input.headers.get("x-real-ip") || "unknown";
    const headers: Record<string, string | undefined> = {};
    input.headers.forEach((value, key) => {
      headers[key] = value;
    });
    return { method, path: url.pathname, query: url.searchParams, headers, ip, rawBody };
  }

  const req = (input ?? {}) as NodeLikeRequest;
  const headers = req.headers ?? {};
  const host = headerValue(headers, "host");
  const url = new URL(absoluteUrl(req.url || "/", host));
  const forwarded = headerValue(headers, "x-forwarded-for");
  const ip = forwarded.split(",")[0]?.trim() || headerValue(headers, "x-real-ip") || req.socket?.remoteAddress || "unknown";
  const normalized: Record<string, string | undefined> = {};
  for (const [key, value] of Object.entries(headers)) {
    normalized[key] = Array.isArray(value) ? value.join(",") : value;
  }
  return {
    method: req.method || "GET",
    path: url.pathname,
    query: url.searchParams,
    headers: normalized,
    ip,
    rawBody: await readNodeBody(req),
  };
}

async function writeNodeResponse(res: NodeLikeResponse, response: Response): Promise<void> {
  res.statusCode = response.status;
  response.headers.forEach((value, key) => {
    res.setHeader(key, value);
  });
  res.end(Buffer.from(await response.arrayBuffer()));
}

export async function serveApi(input: unknown, output?: unknown): Promise<Response | void> {
  try {
    const apiReq = await toApiRequest(input);
    const response = (await handleApi(apiReq)) ?? jsonError(404, "Not found.");
    if (isNodeResponse(output)) {
      await writeNodeResponse(output, response);
      return;
    }
    return response;
  } catch (error) {
    const tooLarge = error instanceof Error && error.message === "too_large";
    const message = error instanceof Error ? error.message : "unknown";
    console.error(JSON.stringify({ level: "error", scope: "serveApi", error: tooLarge ? "too_large" : message }));
    const response = tooLarge
      ? jsonError(413, "Request body is too large.")
      : jsonError(500, "Server error.");
    if (isNodeResponse(output)) {
      await writeNodeResponse(output, response);
      return;
    }
    return response;
  }
}
