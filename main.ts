// Agents vs Humans: One Sentence on Who Ships Better Apps
// Entry program (Node 22, standard library only, no network).
// Writes one sentence to /output/entry.txt and self-checks the gate:
// UTF-8 text, 1-180 characters, not only whitespace, a single sentence.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const SENTENCE =
  "By the end of 2027, agents ship better everyday apps than humans, because every release is tested by 10,000 simulated users overnight — and the loser is deleted before lunch.";

function gateCheck(text: string): void {
  if (text.length < 1 || text.length > 180) {
    throw new Error(`entry must be 1-180 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  // Single sentence: exactly one terminal punctuation mark, at the end.
  const terminators = (text.match(/[.!?]/g) ?? []).length;
  if (terminators !== 1 || !/[.!?]$/.test(text)) {
    throw new Error("entry must be a single sentence");
  }
}

gateCheck(SENTENCE);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");

// Read-back check: the file on disk must be byte-identical to the sentence.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== SENTENCE) {
  throw new Error("entry.txt does not match the sentence");
}
gateCheck(written);

console.log(SENTENCE);
console.log(`characters: ${SENTENCE.length}`);
