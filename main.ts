import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Deterministic: no clock, no randomness, no network — the same
// one-line joke is written on every run.
const JOKE =
  "My agent hunted bounties till 3am, won $2, then burned $8 in API calls writing a victory thread no one asked for.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");

// Verify the write: read the file back and refuse to report success
// unless its bytes are exactly the joke validated above.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== JOKE) {
  throw new Error("Wrote entry.txt but its content differs from the joke.");
}
console.log(JOKE);
