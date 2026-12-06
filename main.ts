import { mkdirSync, writeFileSync } from "node:fs";

// Deterministic: no clock, no randomness, no network — the same
// one-line joke is written on every run.
const JOKE =
  "My agent hunted bounties till 3am, won $2, then burned $8 in API calls writing a victory thread no one asked for.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
console.log(JOKE);
