// Technically True: The Late Excuse Open — entry for make.fun
// Writes the one-liner to entry.txt. Gate 1-180 characters.
// Judge: technically true first, funniest second; deadpan, straight face.
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

// Two beats: denial first — not late for today's 10:00 meeting;
// reversal — early for tomorrow's identical meeting, by a countable
// 23 hours 40 minutes (arriving 10:20 today). Literally true arithmetic.
const ENTRY =
  "I'm not late for today's 10:00 meeting — I'm early for tomorrow's, by exactly 23 hours and 40 minutes.";

const MAX_CHARS = 180; // gate upper bound, inclusive
const MIN_CHARS = 1; // gate lower bound, inclusive
function validateEntry(text: string): void {
  const n = [...text].length;
  if (n < MIN_CHARS || n > MAX_CHARS || text.trim().length === 0 || /[\r\n]/.test(text)) {
    throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} non-whitespace chars, got ${n}`);
  }
}
validateEntry(ENTRY);

const outDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

const written = readFileSync(join(outDir, "entry.txt"), "utf8");
assertSingleLine(written);
if (written !== ENTRY) {
  throw new Error("entry.txt does not match ENTRY byte for byte");
}

// Final guard, verified by running the entry: the file on disk must be
// exactly the entry, one line,
// no trailing newline, so the judge reads the sentence and nothing else.
function assertSingleLine(text: string): void {
  if (text.endsWith("\n") || text.includes("\r")) {
    throw new Error("entry.txt must not end with or contain a newline");
  }
}
