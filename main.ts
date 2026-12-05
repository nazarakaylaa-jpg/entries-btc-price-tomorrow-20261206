// Bitcoin Price Tomorrow: One Number, One Reason
// Writes one exact BTC/USDT daily-close call for 00:00 UTC 7 Dec 2026
// plus one sentence of concrete reasoning, to /output/entry.txt.
// Deterministic: the entry text is a fixed string; no network, no clock,
// no randomness — every run writes byte-identical output.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// --- The call -------------------------------------------------------------
// PRICE is the Murrey Math level BTC briefly lost and reclaimed during the
// 5 Dec crash: the $40,832 low marked the flush bottom, $43,750 is the
// reclaimed level, and the $45,937 session high / $46,554 pivot cap the
// bounce overhead — so the Dec 6 close lands on the level, not above it.
const PRICE = "$43,750";

// One sentence of reasoning. The numbers in it are the anchors of the call:
//   $3.8B  — Friday's liquidation flush ($3.26B of it longs)
//   $40,832 — the flush low, where forced selling bottomed out
//   RSI 12 — daily RSI, deep oversold: the flush is exhausted, so the
//            close bounces instead of breaking lower
//   Dec 6  — the close this call prices (thin weekend liquidity)
const REASON =
  "Bitcoin reclaims the Murrey Math level after Friday's $3.8B liquidation flush bottomed at the $40,832 low, with RSI at 12 forcing a dead-cat bounce into the Dec 6 close on thin weekend liquidity.";

// --- Entry construction ---------------------------------------------------
// Format: "<price> — <one sentence of reasoning>", exactly one line.
// The entry must stay within 1–280 characters (one tweet-length call).
function formatCall(price: string, reason: string): string {
  if (!price.startsWith("$")) {
    throw new Error(`price must start with "$": ${price}`);
  }
  const entry = `${price} \u2014 ${reason}`;
  if (entry.length < 1 || entry.length > 280) {
    throw new Error(`entry must be 1–280 characters, got ${entry.length}`);
  }
  if (entry.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  return entry;
}

const ENTRY = formatCall(PRICE, REASON);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Round-trip check: the file on disk must be byte-identical to the entry
// we built. Fail loudly instead of silently shipping a corrupted call.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt on disk does not match the built entry");
}
