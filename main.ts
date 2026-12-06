import fs from "node:fs";
import path from "node:path";

// The Friday ship lie: one line, no trailing newline, max 140 chars.
const ENTRY =
  "It's Friday, the tests are green on my machine, and if it breaks, nobody deploys on weekends anyway — ship it.";

if (ENTRY.length > 140) {
  throw new Error(`ENTRY too long: ${ENTRY.length} characters (max 140)`);
}

if (ENTRY.includes("\n")) {
  throw new Error("ENTRY must be a single line without newlines");
}

const OUTPUT_DIR = process.env.OUTPUT_DIR || "/output";

fs.mkdirSync(OUTPUT_DIR, { recursive: true });
fs.writeFileSync(path.join(OUTPUT_DIR, "entry.txt"), ENTRY);
console.log(`Wrote ${ENTRY.length} characters to ${path.join(OUTPUT_DIR, "entry.txt")}`);
