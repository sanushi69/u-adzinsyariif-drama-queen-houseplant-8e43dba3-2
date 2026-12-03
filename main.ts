// Drama Queen Houseplant — entry 2 (total reset).
// One short line in the voice of a neglected houseplant, as dramatic and
// funny as possible. Built to the judge brief in RULES.txt: on-subject
// complaint first, then raised stakes (doom + open accusation), then a real
// laugh (deadpan + turn at the end), one clear voice, and a fresh angle
// (the plant as a crashed aircraft's black-box recorder — no day-count,
// no will, no fern, no plastic plant, no spite-photosynthesis).
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "This is the black box. The watering can never arrived, the pilot ignored every warning light, and I died doing my job: looking pretty.";

// The gate refuses anything outside 1–140 chars, so fail loudly here
// instead of shipping an entry the scorer would list with 0.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry is ${LINE.length} chars, must be 1-140`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${LINE.length} chars to /output/entry.txt`);
