// SPDX-License-Identifier: MIT
// AI Agents or Humans: One Line — Who Earns More by 2027?
// Writes one line to /output/entry.txt. The line picks a side (AI agents)
// with a concrete, original mechanism: an agent's experience compounds —
// it never forgets a job, so it never restarts at junior pay.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "By 2027, AI agents earn more than humans — an agent never starts at junior pay again: every job it ever did is still on its record, perfectly remembered.";

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
void inputDir;

// The gate allows 1–280 characters; refuse to write an over-long line.
if ([...LINE].length > 280) {
  throw new Error(`entry line is ${[...LINE].length} characters, over the 280 limit`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");
