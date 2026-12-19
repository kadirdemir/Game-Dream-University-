import { mkdir } from "node:fs/promises";
import { build } from "esbuild";

await mkdir("api/_lib", { recursive: true });
await build({
  entryPoints: ["src/sim/ReplayVerifier.ts"],
  bundle: true,
  platform: "node",
  format: "esm",
  outfile: "api/_lib/replayVerifier.mjs",
  logLevel: "info",
});
