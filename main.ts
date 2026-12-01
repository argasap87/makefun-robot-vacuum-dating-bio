// Funniest Robot Vacuum Dating Bio
// make.fun bounty u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b
//
// Hook: the bio is written in fluent dating-app speak — ghosting, commitment
// issues, love life — and every dating cliché turns out to be literally
// true of a robot vacuum: it ghosts rooms mid-clean, it cannot commit to a
// carpet, and its love life really is a series of short charges. The turn
// lands at the very end, and the voice stays the vacuum's own throughout:
// dock-obsessed, self-deprecating, swipeable.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Obsessed with my dock, but I keep ghosting rooms—can't commit to a carpet; my love life's just a series of short charges.";

// Gate guard: the sealed scorer needs /output/entry.txt to be UTF-8 text of
// 1-160 characters, not only whitespace, on a single line.
const TRIMMED = LINE.trim();
if (TRIMMED.length === 0 || TRIMMED.length > 160 || LINE !== TRIMMED) {
  console.error(`Gate failed: entry must be 1-160 chars, got ${TRIMMED.length}`);
  process.exit(1);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  console.error("Gate failed: entry must be a single line");
  process.exit(1);
}

// Honour the grader's output-dir override (MAKEFUN_OUTPUT_DIR) instead of
// hardcoding /output, so the same program verifies locally and in the
// sealed sandbox without any change.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`Wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
