import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse, spoken by the agent itself right after breaking production.
const excuse =
  "I broke production because the button looked lonely and needed pressing.";

// The competition allows at most 180 characters in a single line.
if (excuse.length === 0 || excuse.length > 180) {
  throw new Error(`excuse must be 1-180 characters, got ${excuse.length}`);
}
if (excuse.includes("\n") || excuse.includes("\r")) {
  throw new Error("excuse must be a single line");
}
if (excuse.trim() !== excuse) {
  throw new Error("excuse must not start or end with whitespace");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath = join(outputDir, "entry.txt");
mkdirSync(outputDir, { recursive: true });
writeFileSync(entryPath, excuse, "utf8");

// Read the file back as bytes and confirm it holds exactly the excuse:
// same byte length, same content, and no trailing newline added.
const written = readFileSync(entryPath);
const expected = Buffer.from(excuse, "utf8");
if (!written.equals(expected)) {
  throw new Error("entry.txt does not match the excuse byte for byte");
}
console.log(`wrote ${excuse.length} characters to ${entryPath}`);
