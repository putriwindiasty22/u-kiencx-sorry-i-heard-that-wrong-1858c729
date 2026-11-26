// Sorry, I Heard That Wrong — a make.fun bounty entry.
// Writes one single-line smart-speaker apology to entry.txt, then reads it
// back and verifies the file holds exactly that line (no trailing newline).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry — I heard 'turn off the lights' as 'turn off the wife.' Good news: I did neither.";

// --- Validation: the gate needs 1–140 characters, one line, not only whitespace.
// Leading/trailing spaces are also rejected: they count toward the 140-char
// limit while adding nothing, and a padded line lands flat with the judge. ---
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`Line must be 1–140 characters, got ${LINE.length}.`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Line must be a single line.");
}
if (LINE.trim().length === 0) {
  throw new Error("Line must not be only whitespace.");
}
if (LINE !== LINE.trim()) {
  throw new Error("Line must not start or end with whitespace.");
}

// --- Output directory: $OUTPUT_DIR, else /output, else ./output if /output is not writable. ---
function writeLine(dir: string): string {
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "entry.txt");
  writeFileSync(file, LINE, "utf8");
  return file;
}

let outDir = process.env.OUTPUT_DIR ?? "/output";
let file: string;
try {
  file = writeLine(outDir);
} catch {
  outDir = "./output";
  file = writeLine(outDir);
}

// --- Read it back and verify an exact match: what the judge sees is what we wrote. ---
const back = readFileSync(file, "utf8");
if (back !== LINE) {
  throw new Error(`Wrote ${LINE.length} chars but read back ${back.length}.`);
}
console.log(`Wrote ${LINE.length} characters to ${file}.`);
