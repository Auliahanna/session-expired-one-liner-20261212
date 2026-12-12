import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Session expired. Please log in again; your unsaved work is now perfectly private—nobody, including you, will ever see it.";

if (line.length > 199) {
  throw new Error(`Entry line is ${line.length} characters; maximum is 199.`);
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
