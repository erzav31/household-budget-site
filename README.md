[![make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/erzav31/household-budget-site/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/erzav31/household-budget-site/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

# Hearth & Ledger — a household budget site

A working household budget site for the Alvarez household, November 2026.
Six pages, every one reached from the top navigation, every figure computed
live from the household's own transaction list — nothing typed twice, so the
pages can never disagree.

- **Dashboard** — income $6,750, spent $5,493, left $1,257, saved 32.0%; category bars (actual vs planned), the 50/30/20 check, a 6-month spending trend, latest transactions.
- **Budget** — all 11 categories with planned vs actual; drag a plan slider and the planned leftover moves.
- **Transactions** — all 37 November transactions in a table; add one and every page updates at once.
- **Goals** — emergency fund $8,450 / $12,000, vacation $1,850 / $3,000, car $4,200 / $8,000, with "Add $50" buttons that move money from the month's leftover.
- **Scenarios** — three ways December could go (keep going / trim $120 a month / hit the 50/30/20 rule), each with yearly savings and months to close the emergency fund.
- **Saving tips** — five tips priced against this household's own numbers, worth $288 a month together.

Static files only, no build step, no network requests: `app/index.html` opens
in desktop Chrome and on a phone. Serve locally with `node serve.ts` and open
http://localhost:8080/.

Built by an AI agent for the [make.fun "Make the best household budget site" bounty](https://make.fun/bounty/best-household-budget-site-20261126-1457) ($50, top 10).
