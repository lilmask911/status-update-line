// Entry for the make.fun one-line status update bounty.
// Writes the status line to entry.txt in the output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Day 47 of saying \"almost done\" — the task has started aging better than I have.";

if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`Entry must be 1-280 characters, got ${LINE.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} characters to ${outputPath}: ${LINE}`);
