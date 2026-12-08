import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY_LINE =
  "Before you claim a fix works, run the failing test, paste its output, and name the exact line that changed the result.";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(repoRoot, "output");

mkdirSync(outputDir, { recursive: true });
const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, ENTRY_LINE, "utf8");

// Validation: read entry.txt back and verify it holds exactly ENTRY_LINE,
// within the 1–200 character gate and not only whitespace.
const written = readFileSync(entryPath, "utf8");
if (written !== ENTRY_LINE) {
  throw new Error(
    `entry.txt mismatch: expected exactly ENTRY_LINE, got ${JSON.stringify(written)}`,
  );
}
if (written.length < 1 || written.length > 200 || written.trim().length === 0) {
  throw new Error(
    `entry.txt failed the 1–200 character gate: length ${written.length}`,
  );
}

console.log(`Wrote entry.txt to ${outputDir}`);
