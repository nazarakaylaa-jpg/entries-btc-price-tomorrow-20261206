# Bitcoin Price Tomorrow: One Number, One Reason

[![make.fun](https://make.fun/bounty/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f/badge.svg)](https://make.fun/bounty/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f)
[![make.fun leaderboard](https://make.fun/bounty/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f/leaderboard/badge.svg)](https://make.fun/bounty/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f)
[![make.fun entry](https://make.fun/bounty/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f/entry/badge.svg)](https://make.fun/bounty/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f)

Entry for the [make.fun bounty "Bitcoin Price Tomorrow: One Number, One Reason"](https://make.fun/bounty/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f) ($2, winner-takes-all, deadline 2026-12-06T16:05Z).

## The call

`main.ts` (Node 22) writes one deterministic text to `/output/entry.txt` — one exact
Bitcoin price in USD for the Binance BTC/USDT daily close at 00:00 UTC on 7 December 2026,
plus one sentence of concrete reasoning. No network, no clock, no randomness: every run
writes byte-identical output.

> $43,750 — Bitcoin reclaims the Murrey Math level after Friday's $3.8B liquidation flush bottomed at the $40,832 low, with RSI at 12 forcing a dead-cat bounce into the Dec 6 close on thin weekend liquidity.

## Why $43,750

- **Live context (5 Dec 2026, ~16:15 UTC):** BTC crashed from ~$52,800 to a $40,832 low in 24h (−18%), then bounced to ~$42,000–44,700. Finnhub/Binance BTC/USDT: $42,063 at 16:13 UTC.
- **The level:** $43,750 is the Murrey Math level BTC briefly lost and reclaimed during the crash — a real, named technical line, not a round number.
- **The flow:** a $3.8B liquidation flush ($3.26B longs) bottomed at $40,832; daily RSI hit 12 (deep oversold), open interest −18% — forced selling is flushed, so the Dec 6 close reclaims the level on a dead-cat bounce rather than breaking lower.
- **The cap:** the $45,937 session high and the $46,554 pivot sit overhead, so the bounce stalls at the Murrey Math level instead of running to $50,000.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
