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

pnpm new 2026 1    # create 2026/day01 from the template + an empty input.txt
pnpm day 2026 1    # run it
pnpm new           # without arguments: today's date
pnpm typecheck
```

Paste your puzzle input from adventofcode.com into the day's `input.txt`. Each solution reads it with `readInput(__dirname)`, so it works no matter which folder you run it from.

Puzzle inputs are not committed, as [requested by the Advent of Code creator](https://adventofcode.com/about#faq_copying).
