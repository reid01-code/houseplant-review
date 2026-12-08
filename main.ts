// A houseplant's one-line performance review of its owner.
// The plant speaks for itself: honest about water, light, and neglect.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry itself: one sentence, plant's voice, review-style.
const LINE =
  "Thrives on neglect, survives on sunlight, and respectfully requests a watering schedule that does not depend on my owner's memory.";

const MAX_CHARS = 199;

// Fail loudly on the first broken rule, naming it.
function reject(rule: string): never {
  throw new Error(`entry rejected: ${rule}`);
}

// --- Shape checks (the contest rules) ---
if (LINE.length < 1 || LINE.length > MAX_CHARS) {
  reject(`length is ${LINE.length}, must be 1-${MAX_CHARS} characters`);
}
if (LINE !== LINE.trim()) {
  reject("leading or trailing whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  reject("must be a single line");
}
if (!LINE.endsWith(".")) {
  reject("must end with a period");
}
// Exactly one sentence: one period, and it is the final character.
const periods = [...LINE].filter((ch) => ch === ".").length;
if (periods !== 1) {
  reject(`found ${periods} periods, expected exactly 1`);
}

// --- Content check (the brief: water, light, and neglect) ---
const lower = LINE.toLowerCase();
if (!lower.includes("water")) {
  reject("must mention watering");
}
if (!lower.includes("sunlight") && !lower.includes("light")) {
  reject("must mention light");
}
if (!lower.includes("neglect")) {
  reject("must mention neglect");
}

// --- Economy check: no wasted words, no sloppy double spaces ---
if (LINE.includes("  ")) {
  reject("double space found");
}
if (/\s,/.test(LINE)) {
  reject("space before a comma");
}

// --- Emit entry.txt and verify it byte-for-byte ---
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
const payload = LINE + "\n";
writeFileSync(entryPath, payload, "utf8");

const roundTrip = readFileSync(entryPath, "utf8");
if (roundTrip !== payload) {
  throw new Error("entry.txt round-trip mismatch");
}

console.log(LINE);
