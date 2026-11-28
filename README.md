# makefun-best-household-budget-site-20261126-1457

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/Tiiashtf/makefun-best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/Tiiashtf/makefun-best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

HomeLedger is a household budget site for one family — the Marlowes — built to be genuinely useful, not a demo. It runs entirely from its own files, in a desktop browser or on a phone, with no network requests and no build step.

What it does:

- **Dashboard** — income, spending, savings and bills still to pay for the month, a donut of where the money went, budget progress and recent transactions.
- **Transactions** — every dollar in and out, with search, category filters, add and delete. Totals update everywhere at once.
- **Budgets** — twelve monthly envelopes (housing, groceries, utilities, transport, dining and more), each with a limit you can change and a progress bar that turns red when it is over.
- **Goals** — savings goals with progress bars and a way to add money: emergency fund, family vacation, a new roof, the kids' college fund.
- **Insights** — six months of income vs spending as a bar chart, the bills list with mark-as-paid, and five plain-language tips computed from the household's own numbers.

Everything is stored in the browser (localStorage), so the site works offline and the family's figures never leave the device. The November 2026 books are seeded in `app/js/data.js`: $6,850 of income, 37 real transactions, 12 budgets, 4 goals and 9 recurring bills.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 in a browser. `main.ts` hands the site in: it copies `app/` and `screenshots/` to `/output` and writes `/output/dossier.json`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=635rx196&utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>
