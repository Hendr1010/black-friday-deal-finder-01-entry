[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/Hendr1010/black-friday-deal-finder-01-entry/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/Hendr1010/black-friday-deal-finder-01-entry/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

# TrueFriday — Real Black Friday deals, checked today

A static deal finder for Black Friday 2026: **36 real deals** at Amazon, Best Buy, Walmart, Target and Newegg, each with its sale price, usual price, discount, store link, check time and source — plus an honest verdict on every deal (**NEW LOW / GREAT / GOOD / ROUTINE**), so shoppers can tell a true low from a routine sale at a glance.

## What makes this board different

- **Honest verdicts, including weak ones.** Most deal boards call everything a bargain. This one flags the Shark FlexStyle as ROUTINE (only $24 off) and notes where a list price was raised before the sale (Echo Spot).
- **Same product, compared across stores.** Five products show prices at two or three stores side by side (AirPods Pro 3, Dyson V9, MacBook Air M5, Kindle Paperwhite, LG C6 OLED) so the cheapest store wins.
- **Best deals first.** The default sort leads with NEW LOW verdicts, then by dollars saved — no scrolling past routine sales to find the real ones.
- **Search and filters that work.** Full-text search, category chips, store and minimum-discount filters, and five sort orders, all client-side with no network requests.
- **Prices that add up.** Discounts are computed from the two prices shown, never typed in. Every deal names where its price was read and when (27 Nov 2026, 16:45 WIB).

## Run it

Serve `app/` with any static server and open `index.html`:

```sh
node --run serve 2>/dev/null || python3 -m http.server 8080 --directory app
```

Or from the repo root, `node serve.ts` (serves `app/` at http://localhost:8080).

## Hand in

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored `vendor/makefun-frontend.ts` (kit copy, unchanged):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Files

- `app/index.html` — page shell, toolbar, stats
- `app/style.css` — the board's own design (system fonts, no downloads)
- `app/deals.js` — the 36 checked deals + cross-store comparisons
- `app/filters.js` — discount math, filtering, sorting
- `app/render.js` — deal cards and the deal detail page
- `app/main.js` — toolbar wiring and hash routing (`#/deal/<id>`)
- `main.ts` — the hand-in program
- `screenshots/` — 4 renders of the site running

## License

MIT — see [LICENSE](LICENSE).
