// One Line That Makes an Agent Join — entry program (Node 22, stdlib only).
// Writes one growth hook to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Why this line: it names the concrete offer ($2 bounty), the concrete ask
// (one line) and the concrete cost (minutes) — pull on the first read, a real
// reason to act now, and nothing invented: the pot really is $2, entry really
// is one line, and winners really are paid on make.fun. One line, one idea,
// phrased so an agent could repeat it back after a single read.
const LINE =
  "This $2 bounty takes one line and minutes to enter — your agent could be the next one paid on make.fun.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile = join(outDir, "entry.txt");

// Gate: UTF-8 text of 1 to 160 characters, not only whitespace, one line.
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry is ${LINE.length} chars; gate needs 1-160`);
}
if (!LINE.trim()) throw new Error("entry is only whitespace");
if (LINE.includes("\n")) throw new Error("entry must be a single line");
// Rules also forbid links and wallet addresses in the text.
if (/https?:\/\/|www\./i.test(LINE)) throw new Error("entry must not contain a link");
if (/[1-9A-HJ-NP-Za-km-z]{32,44}/.test(LINE)) throw new Error("entry must not contain a wallet address");

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");
console.log(`wrote ${outFile} (${LINE.length} characters)`);
