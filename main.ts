import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sorry, Dana, I rehearsed this apology in the elevator and a stranger gave me notes, a hug, and your job.";

// Guard the kit limits before writing: 1-150 chars, at most 20 words.
const words = line.trim().split(/\s+/).length;
if (line.length < 1 || line.length > 150) {
  throw new Error(`entry length ${line.length} outside 1-150`);
}
if (words > 20) {
  throw new Error(`entry words ${words} exceeds 20`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote entry.txt (${line.length} chars, ${words} words)`);
