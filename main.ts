import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve paths relative to this file, never process.cwd().
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
void __dirname;

const LINE =
  "Sorry \u2014 my calendar deleted the meeting and rebooked it as 'cry quietly', so I'm honouring its decision.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outputDir, { recursive: true });

const outputFile = join(outputDir, "entry.txt");
writeFileSync(outputFile, LINE, "utf8");
try {
  chmodSync(outputFile, 0o644);
} catch {
  // Best effort only; the file is already written.
}
