import { defineConfig, type Plugin } from "vite";

function liveApiPlugin(): Plugin {
  return {
    name: "hu-live-api",
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = req.url ?? "";
        if (!url.startsWith("/api/")) {
          next();
          return;
        }
        void import("./server/api.ts").then(async ({ handleApi }) => {
          const chunks: Buffer[] = [];
          for await (const chunk of req) chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
          const parsed = new URL(url, "http://127.0.0.1");
          const forwarded = req.headers["x-forwarded-for"];
          const response = await handleApi({
            method: req.method ?? "GET",
            path: parsed.pathname,
            query: parsed.searchParams,
            headers: {},
            ip: typeof forwarded === "string" ? forwarded.split(",")[0].trim() : (req.socket.remoteAddress ?? "unknown"),
            rawBody: Buffer.concat(chunks).toString("utf8"),
          });
          if (!response) {
            next();
            return;
          }
          res.statusCode = response.status;
          response.headers.forEach((value, key) => res.setHeader(key, value));
          res.end(Buffer.from(await response.arrayBuffer()));
        }).catch(() => {
          res.statusCode = 500;
          res.end("API error");
        });
      });
    },
  };
}

export default defineConfig({
  base: "./",
  plugins: [liveApiPlugin()],
  build: {
    target: "es2022",
    chunkSizeWarningLimit: 900,
  },
});
