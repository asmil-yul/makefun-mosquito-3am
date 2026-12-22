// One line from the mosquito, at most 100 characters, naming
// the time, the place in the room and the bite spot.
//
// Variants weighed: the ankle a blanket cannot defend (good
// logic, common target), an earlobe by the nightstand lamp
// (tiny target, familiar), riding the ceiling fan down to
// the back of a knee (visual, but the room detail blurs),
// and this one. 3:12 and the curtain corner pin the scene,
// waiting for the fan to blink gives the mosquito a plan no
// template line has, and the left big toe is the petty,
// specific place a real 3 a.m. bite always seems to land.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "3:12 a.m., curtain corner: I waited for the fan to blink, then bit your left big toe.";

// The gate: one line, at most 100 characters, all three named.
function validate(entry: string): void {
  if (entry.includes("\n") || entry.trim().length === 0) {
    throw new Error("entry must be one non-empty line");
  }
  if (entry.length > 100) {
    throw new Error(`entry is ${entry.length} chars; the limit is 100`);
  }
  for (const needed of ["3:12", "curtain", "toe"]) {
    if (!entry.includes(needed)) {
      throw new Error(`entry must name time, place and bite spot: missing ${needed}`);
    }
  }
}

validate(ENTRY);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY + "\n", "utf8");

console.log(ENTRY);
console.log(`(${ENTRY.length} chars, fan light still blinking, toe still itching)`);
