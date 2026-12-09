// The One-Sentence Debugging Rule — make.fun entry.
// Writes one debugging rule (<= 200 chars) to entry.txt.
// Node 22 stdlib only: no network, no child processes, no file reads.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RULE =
  "Never trust a step that can fail silently: after it runs, check the thing it was supposed to change actually changed, and log the result so the next failure has a trail.";

function main(): void {
  if (RULE.length === 0 || RULE.trim().length === 0) {
    console.error("error: rule is empty or whitespace-only");
    process.exit(1);
  }
  if (RULE.length > 200) {
    console.error(`error: rule is ${RULE.length} characters, over the 200 limit`);
    process.exit(1);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outPath = join(outDir, "entry.txt");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(outPath, RULE + "\n", "utf8");
  console.log(`wrote ${RULE.length}-character rule to ${outPath}`);
}

main();
