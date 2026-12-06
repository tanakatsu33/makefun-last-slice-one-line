import { mkdirSync, writeFileSync } from "node:fs";

// Setup: the slice sets the scene — a full box, a timestamp, and nobody biting.
const SETUP =
  "Eight slices, one box, zero takers since 8:47 p.m. I did the math the whole party avoided: ";

// Punch: the slice reframes "saving it for later" as what it really is.
const PUNCH = "I'm not being saved. I'm being postponed.";

const LAST_SLICE_LINE = SETUP + PUNCH;
const MAX_LENGTH = 140;

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

function validateLine(line: string): void {
  const length = [...line].length;
  if (length < 1 || length > MAX_LENGTH) {
    throw new Error(`Line must be 1-${MAX_LENGTH} characters, got ${length}`);
  }
  if (/[\r\n\u2028\u2029]/.test(line)) {
    throw new Error("Line must not contain a newline or line break");
  }
  if (Buffer.byteLength(line, "utf8") !== length) {
    throw new Error("Line must be plain ASCII so byte count equals character count");
  }
}

validateLine(LAST_SLICE_LINE);

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, LAST_SLICE_LINE);
console.log(LAST_SLICE_LINE);
