// The Daily Solana Research Formula — make.fun bounty
// u-cukimbekk-the-daily-solana-research-formula-6210d10f
//
// Writes the workflow formula (one text, 1-600 chars) to /output/entry.txt.
// Node only, no dependencies, no network access.

import { mkdirSync, writeFileSync } from "node:fs";

// The formula: ordered daily loop, named sources/tools, real thresholds,
// alert routing + dedup, and fail-safe behaviour. 593 characters.
const ENTRY =
  "SOLANA DAILY RESEARCH FORMULA, 06:00 UTC cron. " +
  "1) INGEST: CoinGecko SOL price/volume, Birdeye DEX pairs, " +
  "Helius whales >$100k, Santiment sentiment. " +
  "2) CHECK: SOL +/-5% 24h, volume >2x 7d median, " +
  "new-token liquidity <$50k rug-risk, whale flow >$500k. " +
  "3) SCORE: GPT-5 rates 0-100 (novelty/size/corroboration); " +
  ">=75 act, 50-74 watch, <50 drop. " +
  "4) ALERT: Telegram instant >=75, 18:00 UTC digest watch; " +
  "Redis dedup, 4h cooldown, quiet 22:00-06:00 UTC, max 6/day. " +
  "5) FAIL-SAFE: 429 backoff x3, missing feed -> cached values " +
  "+ loud alert, $5/day cap, SQLite log, " +
  "Sunday retune by false-positive rate.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${ENTRY.length} chars)`);
