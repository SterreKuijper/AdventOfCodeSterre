# Advent of Code — Sterre

All my [Advent of Code](https://adventofcode.com) solutions in one place, written in TypeScript.

| Year | Days |
|------|------|
| [2024](2024) | 1–15 |
| [2025](2025) | 1–8 |
| [2026](2026) | 🎄 in progress |

## Layout

```
2024/
  day01/
    index.ts     # solution (part one + part two)
    input.txt    # my puzzle input (not committed)
2025/ ...
utils/           # helpers shared across years
scripts/         # run + scaffold scripts
template.ts      # starting point for each new day
```

## Usage

```bash
pnpm install

pnpm new 2026 1    # create 2026/day01 from the template (+ input.txt)
pnpm day 2026 1    # run it
pnpm new           # without arguments: today's date
pnpm typecheck
```

Each solution reads its input with `readInput(__dirname)`, so it works no matter which folder you run it from.

### Automatic input download (optional)

Copy `.env.example` to `.env` and paste the value of your `session` cookie from adventofcode.com
(browser dev tools → Application → Cookies). `pnpm new` will then download your puzzle input automatically.
Without it, `pnpm new` creates an empty `input.txt` for you to paste into.

Puzzle inputs are not committed, as [requested by the Advent of Code creator](https://adventofcode.com/about#faq_copying).
