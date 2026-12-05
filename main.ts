import { mkdirSync, writeFileSync } from "node:fs";

const tagline =
  "Nightshift counts real x402 agent payments on-chain, and publishes every correction.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", tagline, "utf8");
