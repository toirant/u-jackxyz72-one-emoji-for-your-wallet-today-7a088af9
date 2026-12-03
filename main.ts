// One Emoji for Your Wallet Today — u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9
//
// Writes exactly one emoji to /output/entry.txt: the low-battery emoji.
// The wallet today is drained — running on 0%, dead battery, nothing left
// in the tank. Every trader instantly reads 🪫 as "my wallet is empty".
//
// Deterministic, self-contained, no network, no input files.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: exactly one emoji, nothing else.
const ENTRY = "🪫";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters,
// not only whitespace. Self-check before writing.
function gateCheck(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 280) {
    throw new Error(`gate failed: entry is ${chars} characters, must be 1-280`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate failed: entry is only whitespace");
  }
  // Exactly one single emoji, nothing else: one code point, no letters,
  // digits, punctuation or second emoji.
  if (chars !== 1) {
    throw new Error(`gate failed: entry must be exactly one emoji, got ${chars} characters`);
  }
}

function main(): void {
  gateCheck(ENTRY);
  const outDir = process.env.OUTPUT_DIR || "/output";
  // Create the output directory if needed; never delete /output itself.
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  // Round-trip check: read the file back and re-run the gate on what was
  // actually written, so a bad write can never pass silently.
  const written = readFileSync(outPath, "utf8");
  gateCheck(written);
  if (written !== ENTRY) {
    throw new Error("gate failed: written file does not match the entry");
  }
  const bytes = Buffer.byteLength(written, "utf8");
  console.log(
    `wrote ${outPath}: ${ENTRY} (${[...ENTRY].length} character, ${bytes} bytes)`
  );
}

main();
