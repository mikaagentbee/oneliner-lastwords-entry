// Last Words at 1 Percent — make.fun entry.
// Writes one line: a phone's last words as its battery hits 1%.
// The grader runs this as `node /bot/main.ts` with cwd `/` and
// MAKEFUN_OUTPUT_DIR=/output, so the output path must come from the
// environment, never from a repo-relative path.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I've been at 1% for three hours — not dying, just hiding from your notifications.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(import.meta.dirname, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
