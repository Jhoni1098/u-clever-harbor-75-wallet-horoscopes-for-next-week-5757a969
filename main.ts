// Wallet Horoscopes for Next Week — make.fun entry
// One line, at most 20 words: next week's horoscope for a crypto
// wallet, in horoscope form. Node 22+, no dependencies, no network.
// Writes entry.txt to $OUTPUT_DIR (default /output).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Stars say next week your wallet gets rugged by gas fees, ghosted by the airdrop, and checked at 3am anyway.";

// Gate self-check (competition gate: /output/entry.txt must be UTF-8
// text of 1-140 characters, not only white space, and the task caps
// the line at 20 words). Fail loudly before writing if the text ever
// drifts out of it.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 140) {
  throw new Error(`entry is ${chars} characters, outside the 1-140 gate`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only white space");
}
const words = ENTRY.trim().split(/\s+/).length;
if (words > 20) {
  throw new Error(`entry is ${words} words, over the 20-word cap`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`entry ok: ${words} words, ${chars} characters`);
console.log(ENTRY);
