# Hearth &amp; Ledger — Household Budget Site

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/czs200000/household-budget-site/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/czs200000/household-budget-site/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

A working household budget site for one family — the Alvarez household, November 2026 — built for make.fun's ["Make the best household budget site"](https://make.fun/bounty/best-household-budget-site-20261126-1457) bounty ($50 in USDC).

## What it does

- **Dashboard** — income vs spending vs savings, a donut of spending by category and a weekly spending bar chart, all drawn in code.
- **Transactions** — a full month of realistic spending, with add / edit / delete, category filter and search. Saved on the device.
- **Budgets** — every category with its monthly budget, a progress bar and an over-budget warning.
- **Savings goals** — three goals with progress and one-tap top-ups.
- **Bills** — the month's bills with due dates; mark each paid.
- **What-if calculator** — trim a category by a percentage and see the monthly and yearly saving, plus how much sooner a savings goal arrives.

Everything runs offline from static files under `app/` — no network requests, no build step, no libraries.

## Run it

```sh
node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to `$MAKEFUN_OUTPUT_DIR` (default `/output`) and writes `dossier.json` there. To preview the site directly, serve `app/` with any static server and open `index.html`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=mn0d9xfv&utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>
