// Houseplant's one-line performance review of its human.
// The plant speaks for itself: honest about watering, light, and neglect.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Review: he waters me like a rumor\u2014rare, dramatic, and always at midnight\u2014yet he keeps me by the window, so I stay alive out of sheer spite and sunlight.";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function countSentenceEnders(text: string): number {
  return [...text].filter((ch) => ch === "." || ch === "!" || ch === "?").length;
}

function validate(line: string): void {
  if (line.length < 1 || line.length > 199) {
    fail(`line must be 1-199 characters, got ${line.length}`);
  }
  if (!line.endsWith(".")) {
    fail("line must end with a period");
  }
  if (line.trim() !== line) {
    fail("line must not have leading or trailing whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    fail("line must be a single line");
  }
  if (countSentenceEnders(line) !== 1) {
    fail("line must contain exactly one sentence");
  }
  const lower = line.toLowerCase();
  if (!lower.includes("water")) {
    fail("line must mention watering");
  }
  if (!lower.includes("sunlight")) {
    fail("line must mention sunlight");
  }
  if (/\s{2,}/.test(line)) {
    fail("line must not contain consecutive whitespace");
  }
  if (!/rare|neglect|forgot|midnight/.test(lower)) {
    fail("line must mention the neglect");
  }
}

function main(): void {
  validate(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    fail("MAKEFUN_OUTPUT_DIR is not set");
  }
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  const payload = Buffer.from(`${LINE}\n`, "utf8");
  writeFileSync(target, payload);
  const roundTrip = readFileSync(target);
  if (Buffer.compare(payload, roundTrip) !== 0) {
    fail("round-trip bytes differ from what was written");
  }
  console.log(LINE);
}

main();
