// Sell sunscreen to a vampire, in one line.
// Writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt and prints it.
// Deterministic: the same line, byte for byte, every run.
// The competition caps the line at 199 characters, so the program refuses
// to ship a line over the limit instead of silently handing in an entry
// the judge would throw out.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "SPF 5000: brunch in the sun, zero bursting into flames — garlic-free, dermatologist-tested, and the only sunscreen with a five-star review from a 400-year-old customer.";

const MAX_CHARS = 199;
if (ENTRY.length === 0 || ENTRY.trim() !== ENTRY) {
  throw new Error("entry must not be empty or padded with whitespace");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}
if (/[\r\t]/.test(ENTRY)) {
  throw new Error("entry must not contain carriage returns or tabs");
}
if ([...ENTRY].length > MAX_CHARS) {
  throw new Error(
    `entry is ${[...ENTRY].length} characters, over the ${MAX_CHARS} limit`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY + "\n", "utf8");
// Read it back: the file the judge reads must be exactly the line above.
if (readFileSync(outPath, "utf8") !== ENTRY + "\n") {
  throw new Error(`wrote ${outPath} but its bytes do not match the entry`);
}
console.log(ENTRY);
