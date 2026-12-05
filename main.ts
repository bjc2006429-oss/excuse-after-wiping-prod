// Entry for "The Excuse You Blurt Out After Wiping Production" (make.fun).
// One original line: the excuse a developer blurts in the first second
// after deleting the production database. The joke turns on two small
// lies a dev tells themself every day: that the tab they are looking at
// is staging, and that the backup cron job they keep meaning to set up
// already exists. "It is still lunch" is the giveaway — the excuse is
// being invented in real time, and the speaker has just realised the
// backup never existed at all. The line is 105 characters, inside the
// 1-140 gate, and the program enforces that gate before writing.
//
// Deterministic, Node 22 standard library only, no network. It writes the
// single line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt)
// and prints it. Run with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "The tab said staging. The backup is a cron job I was going to set up after lunch — and it is still lunch.";

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 140 || ENTRY.trim().length === 0) {
    throw new Error(`entry is ${chars} characters, outside the 1-140 gate`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`${ENTRY} (${chars} chars)`);
}

main();
