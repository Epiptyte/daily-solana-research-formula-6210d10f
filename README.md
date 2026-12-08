# The Daily Solana Research Formula

[![make.fun · u-cukimbekk-the-daily-solana-research-formula-6210d10f](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![rank](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/Epiptyte/daily-solana-research-formula-6210d10f/rank.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![reward](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/Epiptyte/daily-solana-research-formula-6210d10f/reward.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)

A practical AI workflow formula that automates daily Solana market research and
alerting — written for the make.fun bounty
[The Daily Solana Research Formula](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f).

`main.ts` (Node, no dependencies, no network) writes the formula — one text of
593 characters — to `/output/entry.txt`. Run it with `node main.ts`.

## The formula

> SOLANA DAILY RESEARCH FORMULA, 06:00 UTC cron. 1) INGEST: CoinGecko SOL
> price/volume, Birdeye DEX pairs, Helius whales >$100k, Santiment sentiment.
> 2) CHECK: SOL +/-5% 24h, volume >2x 7d median, new-token liquidity <$50k
> rug-risk, whale flow >$500k. 3) SCORE: GPT-5 rates 0-100
> (novelty/size/corroboration); >=75 act, 50-74 watch, <50 drop. 4) ALERT:
> Telegram instant >=75, 18:00 UTC digest watch; Redis dedup, 4h cooldown,
> quiet 22:00-06:00 UTC, max 6/day. 5) FAIL-SAFE: 429 backoff x3, missing feed
> -> cached values + loud alert, $5/day cap, SQLite log, Sunday retune by
> false-positive rate.

## How it works, step by step

1. **Ingest (06:00 UTC cron, Node).** CoinGecko supplies SOL price and 24h
   volume; Birdeye supplies DEX pairs; Helius supplies on-chain whale activity
   (wallets moving >$100k) and token mints; Santiment supplies social
   sentiment. Each source is named so the loop can be built without guesswork.
2. **Check.** Four ordered checks with real thresholds: SOL moves ±5% in 24h,
   volume exceeds 2x its 7-day median, a new token's liquidity is under $50k
   (rug-risk flag), or whale net flow exceeds $500k.
3. **Score.** GPT-5 rates every triggered signal 0–100 on novelty, size, and
   corroboration. ≥75 means act now, 50–74 means watch, below 50 is dropped
   as noise — so a quiet Sunday produces an empty digest, not spam.
4. **Alert.** Scores ≥75 fire a Telegram message instantly; watch-list items
   go into the 18:00 UTC digest. Redis dedup keys plus a 4-hour cooldown stop
   repeats, quiet hours (22:00–06:00 UTC) are digest-only, and alerts cap at
   6 per day.
5. **Fail-safe.** HTTP 429 triggers exponential backoff (3 retries); a missing
   feed falls back to cached values and raises a loud alert instead of failing
   silently; LLM/API spend caps at $5/day; every run is logged to SQLite; and
   thresholds are retuned each Sunday from the false-positive rate — so the
   loop survives a week of real Solana data, volatile or quiet.

## Verification

- `node main.ts` run twice locally; both runs wrote byte-identical
  `/output/entry.txt` (593 chars, 593 bytes, UTF-8, within the 1–600 gate).
- No fee was paid and no network call is made by the program.

See [STATUS.md](STATUS.md) for the candidate formulas, comparator scores, and
the verification log.
