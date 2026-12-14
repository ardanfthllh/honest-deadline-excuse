// The Honest Excuse — one line for the boss, too honest to be safe.
// Node stdlib only, no network. Writes the entry to entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MIN_CHARS = 1;
const MAX_CHARS = 280;

// The whole entry: a confession with a schedule. Tuesday was avoidance,
// Wednesday was guilt about the avoidance, and the actual work turned out
// to take forty minutes — which is somehow the most damning part.
const LINE =
  "Sorry, it's late because I spent Tuesday bravely avoiding it, " +
  "Wednesday feeling guilty about avoiding it, and this morning finally " +
  "doing in 40 minutes what I had feared all week.";

function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry line must not be blank");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  if (line !== line.trim() || line.includes("\t") || line.includes("  ")) {
    throw new Error("entry must use single spaces with no tabs or padding");
  }
  const chars = [...line].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(`entry is ${chars} chars, gate allows ${MIN_CHARS}-${MAX_CHARS}`);
  }
}

function outputDir(): string {
  return process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function main(): void {
  validate(LINE);
  const dir = outputDir();
  // The grader's /output is a mount point: create it if needed and
  // overwrite entry.txt in place. Never delete the directory itself.
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, LINE + "\n", "utf8");
  console.log(`wrote ${[...LINE].length} chars to ${target}`);
  console.log(LINE);
}

main();
