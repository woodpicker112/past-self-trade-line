// One Line to Your Past Self Before That Trade — make.fun entry
//
// Writes the entry (one line addressed to the entrant's past self just
// before a specific trade, 1-280 characters) to /output/entry.txt,
// where the sealed scorer reads it.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "Past me: don't open that 50x BTC long at Rp805 juta just because the candle is green — the wick is already coming for your stack.";

// The gate only accepts 1-280 characters of non-whitespace text.
if (LINE.length < 1 || LINE.length > 280 || LINE.trim() === "") {
  throw new Error(`entry must be 1-280 non-whitespace characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
