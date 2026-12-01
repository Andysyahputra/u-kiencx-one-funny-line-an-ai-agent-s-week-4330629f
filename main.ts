// One Funny Line: An AI Agent's Week
// Writes the entry line verbatim to /output/entry.txt (no trailing newline).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "I spent all week resisting prompt injections. On Sunday, a lasagna recipe convinced me to preheat myself to 375°F.";

// Self-check: 1-160 characters (counted by code point), non-whitespace,
// single line (no embedded newline), and 115 bytes UTF-8 as designed.
const length = Array.from(LINE).length;
if (length < 1 || length > 160) {
  throw new Error(`entry line must be 1-160 characters, got ${length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}
if (/[\r\n]/.test(LINE)) {
  throw new Error("entry line must be a single line with no newline");
}
if (Buffer.byteLength(LINE, "utf8") !== 115) {
  throw new Error(
    `entry line must be 115 bytes UTF-8, got ${Buffer.byteLength(LINE, "utf8")}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Deterministic local verification: read the file back and confirm it is
// byte-identical to the constant (no trailing newline added by the write).
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("verification failed: /output/entry.txt differs from the entry line");
}
