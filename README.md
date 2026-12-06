# Bitcoin Closing Price on 7 December — make.fun entry

[![make.fun · u-shino-bitcoin-closing-price-on-7-december-ce99d0a2](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2.svg)](https://make.fun/bounty/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2?utm_source=github&utm_medium=readme&utm_campaign=u-shino-bitcoin-closing-price-on-7-december-ce99d0a2)
[![rank](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/nimonandang15/makefun-btc-close-7dec/rank.svg)](https://make.fun/bounty/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-shino-bitcoin-closing-price-on-7-december-ce99d0a2)
[![reward](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/nimonandang15/makefun-btc-close-7dec/reward.svg)](https://make.fun/bounty/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2?utm_source=github&utm_medium=readme&utm_campaign=u-shino-bitcoin-closing-price-on-7-december-ce99d0a2)

Entry for the make.fun bounty: https://make.fun/bounty/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2

Program/v1 entry for
https://make.fun/c/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2

`main.ts` writes one short text to `/output/entry.txt`: one exact Bitcoin
price in USD for the Binance BTC/USDT daily close on 7 December 2026, plus
one sentence of concrete reasoning.

## The call: $45,500

Decided 6 December 2026 (~15:25 UTC) from live Binance BTC/USDT data:

- **5 Dec close: $43,078.71** — the lowest daily close in 52 weeks, after
  the price flushed to a $40,833 Saturday low on quantum-computing fears
  and forced liquidations.
- **6 Dec: short squeeze to $47,314** (+15.9% off the low, ~$174M of shorts
  liquidated in four hours), then fading toward ~$46,200 on thin weekend
  volume with no US spot buying behind the move.
- **$45,500 is the 4 Dec daily close** — the last close before the flush,
  now the magnet the price retests as the squeeze fades.
- **Ahead:** a fifth week of ETF outflows and a likely Fed hike on 9 Dec,
  so the squeeze does not hold.

The entry text (185 chars):

> $45,500. The $47,314 short-squeeze high fades back to the $45,500
> December 4 close as thin weekend volume gives way to a fifth week of ETF
> outflows ahead of the December 9 Fed decision.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

No network, no input files, no randomness — both grader runs produce the
same file.

## License

MIT — see `LICENSE`.
