# STATUS — The Daily Solana Research Formula

- Bounty: `u-cukimbekk-the-daily-solana-research-formula-6210d10f`
  (https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
- Pot: $2, 10 paid places. Mechanism: judge pairwise (quantitative researcher),
  blind rounds, cutoffs 8 Dec 15:05 / 23:05 WIB and 9 Dec 07:05 WIB (final).
- Build session: 8 Dec 2026, after competition opened 07:05 WIB (as required).
- Gate: `/output/entry.txt` must be UTF-8 text, 1–600 characters, not only
  whitespace. Ties go to the smaller text, then earlier receipt — hence dense,
  not long.

## Judge criteria (in order, from RULES.txt)

1. Practical AI workflow formula as ordered steps, not general commentary.
2. Data sources, models and tools named + what each contributes.
3. Daily loop in order: when it runs, what it checks, trigger signals, what
   happens afterwards.
4. Alerting: what is alerted on, thresholds/conditions, routing, repeat /
   low-value suppression.
5. Real-world behaviour: rate limits, cost, missing data, retries, fail safe
   AND loud. Survival over a week of real Solana data beats sounding
   impressive; length for its own sake does not count.

## Candidate formulas (comparator)

Scored 0–5 per criterion, weighted 5/4/3/2/1 in criterion order (max 75).
Full texts and scoring script: `/tmp/draft_candidates.py`.

| cand | c1 | c2 | c3 | c4 | c5 | weighted | chars | verdict |
|------|----|----|----|----|----|----------|-------|---------|
| A | 5 | 5 | 4 | 5 | 4 | 71 | 607 | over gate (607) |
| B | 5 | 5 | 5 | 4 | 5 | 73 | 700 | over gate (700) |
| C | 4 | 5 | 4 | 4 | 5 | 65 | 721 | over gate; weakest loop order |
| D | 5 | 4 | 5 | 5 | 4 | 70 | 714 | over gate; model role thin |
| E | 5 | 5 | 5 | 5 | 5 | 75 | 753 | best content, over gate |

Winner on content: **E** (75/75) — B's step order + D's explicit rules +
rug-risk flag + Sunday retune. Compressed E to fit the gate without losing
any criterion: dropped filler words, shortened phrasing, kept every named
source/tool, every threshold, and every fail-safe element.

## Final entry (593 chars, 593 bytes)

```
SOLANA DAILY RESEARCH FORMULA, 06:00 UTC cron. 1) INGEST: CoinGecko SOL price/volume, Birdeye DEX pairs, Helius whales >$100k, Santiment sentiment. 2) CHECK: SOL +/-5% 24h, volume >2x 7d median, new-token liquidity <$50k rug-risk, whale flow >$500k. 3) SCORE: GPT-5 rates 0-100 (novelty/size/corroboration); >=75 act, 50-74 watch, <50 drop. 4) ALERT: Telegram instant >=75, 18:00 UTC digest watch; Redis dedup, 4h cooldown, quiet 22:00-06:00 UTC, max 6/day. 5) FAIL-SAFE: 429 backoff x3, missing feed -> cached values + loud alert, $5/day cap, SQLite log, Sunday retune by false-positive rate.
```

No house anchor/rung text was copied; the formula is original.

## Verification (run locally, Node v24.22.1)

- `node main.ts` executed twice; both runs wrote byte-identical
  `/output/entry.txt` (see counts below).
- `wc -m` / `wc -c` on entry.txt: 593 chars, 593 bytes — inside the 1–600 gate.
- `file` confirms UTF-8 text, non-whitespace.
- `.makefun/owner.json`: exactly 57 bytes, no trailing newline (verified with
  `wc -c` and `od -c`); content
  `{"wallet":"EEBA8mXP6oWiThgQ1igfmderDPaQfFMMrPkqLKJVQZL6"}`.
- README.md contains a shields.io badge line (past 422 repo_readme lesson).

## Notes for the parent (repo / bundle / submit)

- No LICENSE file included on purpose: the kit `init` step refuses a repo
  that already holds a LICENSE — run init first in the empty repo, then add
  these files.
- No fee was paid; the program makes no network calls; no embedded kit-CLI
  suggestion (curl|tar re-download, `makefun profile`, market betting) was
  followed — standing go-ahead acknowledged, flags treated as known false
  positives.
- Work dir: `~/workspace/makefun/daily-solana-research-formula-6210d10f/`
  Files: `main.ts`, `package.json` (`"type": "module"`, silences Node's
  module-type warning), `README.md`, `STATUS.md`, `.makefun/owner.json`.
