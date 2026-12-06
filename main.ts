// Bitcoin Closing Price on 7 December — make.fun entry (program/v1).
//
// Writes one short text to /output/entry.txt: one exact Bitcoin price in
// USD for the Binance BTC/USDT daily close on 7 December 2026, plus one
// sentence of concrete reasoning naming the level and catalyst behind it.
//
// The call (decided 6 Dec 2026, ~15:25 UTC, from live Binance data):
//   * 5 Dec daily close: $43,078.71 — lowest in 52 weeks, after a flush to
//     the $40,833 Saturday low (quantum fears + forced liquidations).
//   * 6 Dec: a short squeeze lifted price to $47,314 (+15.9% off the low,
//     ~$174M shorts liquidated in 4h), then faded toward ~$46,200 on thin
//     weekend volume with no US spot buying behind it.
//   * The $45,500 level is the 4 Dec daily close: the last close before the
//     flush, now the magnet the price retests as the squeeze fades.
//   * Ahead: a fifth week of ETF outflows and a likely Fed hike on 9 Dec,
//     so the squeeze does not hold — the close settles back at $45,500,
//     the last pre-flush close, rather than running on to $48,000.
//
// No network, no input files, no randomness: the text is fixed and the
// program only writes it out, so both grader runs produce the same file.

import { mkdirSync, writeFileSync } from "node:fs";

const PRICE = "$45,500";
const REASON =
  "The $47,314 short-squeeze high fades back to the $45,500 December 4 close " +
  "as thin weekend volume gives way to a fifth week of ETF outflows ahead of " +
  "the December 9 Fed decision.";

const entry = `${PRICE}. ${REASON}\n`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`Wrote /output/entry.txt (${entry.trim().length} chars): ${entry.trim()}`);
