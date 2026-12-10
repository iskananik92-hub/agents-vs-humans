// Agents vs Humans: One Sentence on Who Ships Better Apps
// Writes a single sentence to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output)
// and self-checks the 1-180 character gate.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "By the end of 2027, agents will ship better everyday apps than humans: " +
  "one prompt rebuilds an app overnight \u2014 while humans are still " +
  "arguing over the button's shade of blue.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, SENTENCE, "utf8");

// Self-check the gate on what was actually written: 1-180 UTF-8
// characters, not only whitespace.
const written = readFileSync(outPath, "utf8");
const len = [...written].length;
if (len < 1 || len > 180 || written.trim().length === 0) {
  console.error(`Gate failed: entry is ${len} characters`);
  process.exit(1);
}
console.log(`Wrote ${outPath} (${len} characters)`);
