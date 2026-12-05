import { mkdirSync, writeFileSync } from "node:fs";

const tagline =
  "Nightshift counts real x402 agent payments on-chain, and publishes every correction.";

// Validation guard: the tagline must satisfy the contest rules before
// anything is written — 1–100 chars, under 15 words, a single line,
// and non-whitespace. Fail loudly instead of writing a bad entry.
const words = tagline.trim().split(/\s+/);
if (
  tagline.length < 1 ||
  tagline.length > 100 ||
  tagline.trim().length === 0 ||
  words.length >= 15 ||
  tagline.includes("\n")
) {
  throw new Error(
    `Tagline failed validation: ${tagline.length} chars, ${words.length} words`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", tagline, "utf8");
