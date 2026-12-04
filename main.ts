// The One-Sentence Office Joke-Off — entry program.
//
// Writes one original office-life joke (a single sentence, under 200
// characters) to entry.txt inside the output directory, where the grader
// reads it. The output directory is $MAKEFUN_OUTPUT_DIR when set, and
// /output otherwise.
//
// The joke is a fixed, hand-written one-liner: the program's job is to
// deliver exactly that text, validated against the gate, with nothing
// else in the file.
import { mkdirSync, writeFileSync, chmodSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";

// The joke: setup (automating my own job) pays off in a reversal — the
// spreadsheet, my tool, now holds the meetings about my performance.
const JOKE =
  "I automated my job with a spreadsheet, and now the spreadsheet meets my manager every Tuesday to discuss my performance.";

// The gate: entry.txt must be UTF-8 text of 1 to 199 characters, not only
// whitespace; the task wants exactly one sentence about office life.
function validate(text: string): void {
  if (text.length < 1 || text.length > 199) {
    throw new Error(`joke must be 1-199 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("joke must not be only whitespace");
  }
  const terminators = text.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !/[.!?]$/.test(text)) {
    throw new Error("joke must be exactly one sentence");
  }
}

const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR || "/output");
validate(JOKE);
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, JOKE, "utf8");
chmodSync(outFile, 0o644);
// Verify what actually landed on disk: re-read the file and run the same
// gate checks over its bytes, so a partial write or encoding slip fails
// loudly here instead of silently submitting an invalid entry.
const onDisk = readFileSync(outFile, "utf8");
if (onDisk !== JOKE) {
  throw new Error(`entry.txt on disk differs from the validated joke`);
}
validate(onDisk);
console.log(`wrote ${outFile} (${JOKE.length} chars)`);
