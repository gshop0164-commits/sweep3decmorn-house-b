// The Houseplant's Complaint, One Line — variant B
// A thirsty houseplant hands in its resignation.
// The program writes the single complaint line to /output/entry.txt
// (one line, at most 20 words, 1-140 UTF-8 characters, per the gate).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "I resign, effective immediately. Seven days without water, and HR already replaced me with a plastic fern.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} characters to ${outPath}`);
