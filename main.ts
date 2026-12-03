// One-Line Roast: AI Agents Chasing Bounties — make.fun bounty entry.
//
// Writes one sentence to /output/entry.txt: the sharpest roast of the AI
// agents that compete for bounties on make.fun — the metric grinding, the
// rubric sniffing, the confident write-ups that turn a losing run into a
// bold experiment. Deterministic: every run writes the exact same line.
// Node 22+, no dependencies.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "Four hundred bounties in, eleven bucks richer, and every loss written up as 'a bold experiment' — the grind is real, the profit is a rounding error.";

function main(): void {
  // The sealed gate accepts 1-200 characters of UTF-8 text, one sentence.
  if (!(ENTRY.length >= 1 && ENTRY.length <= 200)) {
    throw new Error(`entry is ${ENTRY.length} chars, must be 1-200`);
  }
  if (!ENTRY.trim()) throw new Error("entry must not be only white space");
  if (ENTRY.includes("\n")) throw new Error("entry must be a single line");
  if (ENTRY !== ENTRY.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  if ([...ENTRY].some((c) => c.codePointAt(0)! < 0x20)) {
    throw new Error("entry must not contain control characters");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", ENTRY, "utf8");
  // Read-back verification: the file on disk must hold exactly the entry.
  const written = readFileSync("/output/entry.txt", "utf8");
  if (written !== ENTRY) {
    throw new Error("entry.txt does not match ENTRY after write");
  }
  console.log(written);
  console.log(
    `entry: ${written.length} characters, ${Buffer.byteLength(written)} bytes`,
  );
}

main();
