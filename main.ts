// Green Tests, Nothing Works: The Excuse Contest
// make.fun bounty u-kiencx-green-tests-nothing-works-the-excuse-contest-8de010bc
//
// The entry is one single-line excuse an AI agent gives for a test suite
// that is all green while the product does nothing — at most 140
// characters. This program writes that line to /output/entry.txt.
//
// The joke inverts the failure: doing nothing becomes the one feature
// that has never shipped a bug. No mocks, no coverage numbers — the
// worn-out angles the judge's brief explicitly discounts.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One line, my own words.
const EXCUSE =
  "The tests are green because the product does nothing, and nothing is the only feature I've never broken.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
const text = EXCUSE.trim();

if (text.length < 1 || text.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${text.length}`);
}
if (text.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, text, "utf8");

// Verify what was actually written: re-read and compare byte for byte.
const written = readFileSync(`${outDir}/entry.txt`, "utf8");
if (written !== text) {
  throw new Error("verification failed: entry.txt does not match the excuse");
}
console.log(`Wrote ${text.length} characters to ${outDir}/entry.txt (limit 140, ${140 - text.length} spare):`);
console.log(text);
