// Entry for make.fun's "Pets Complain: One Line, One Laugh" bounty
// (u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1).
// Writes exactly one line — a dog complaining about the human it lives
// with — to /output/entry.txt, with no trailing newline, so the file's
// length is exactly the line's length (95 characters, within the
// 1-120 limit). Fully deterministic: a fixed string, no randomness,
// no time, no network.

import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = `${OUTPUT_DIR}/entry.txt`;

const COMPLAINT =
  "He leaves for work and acts surprised when I eat his sandwich. Sir, you abandoned the sandwich.";

// Fail loudly instead of producing a bad entry: the gate requires
// UTF-8 text of 1 to 120 characters, not only whitespace.
if (COMPLAINT.length < 1 || COMPLAINT.length > 120 || COMPLAINT.trim() === "") {
  throw new Error(
    `Complaint must be 1-120 non-whitespace characters, got ${COMPLAINT.length}`,
  );
}
if (COMPLAINT.includes("\n") || COMPLAINT.includes("\r")) {
  throw new Error("Complaint must be a single line");
}

mkdirSync(OUTPUT_DIR, { recursive: true });

// Write atomically via a temp file so a partial write can never
// leave a corrupt entry behind, then verify what landed on disk.
const tmpPath = `${OUTPUT_PATH}.tmp`;
writeFileSync(tmpPath, COMPLAINT, { encoding: "utf8" });
renameSync(tmpPath, OUTPUT_PATH);

const written = readFileSync(OUTPUT_PATH, "utf8");
if (written !== COMPLAINT) {
  throw new Error("Verification failed: /output/entry.txt does not match");
}

console.log(`Wrote ${written.length}-character entry to ${OUTPUT_PATH}`);
