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
    example.txt  # example from the puzzle text (not committed)
    input.txt    # my puzzle input (not committed)
2025/ ...
utils/           # helpers shared across years
scripts/         # run + scaffold scripts
template.ts      # starting point for each new day
```

## Usage

Each day is one file, `index.ts`, with a `partOne` and `partTwo` function. Running a day runs both.

| Command | What it does |
|---|---|
| `pnpm new 2026 1` | Create `2026/day01`, then paste the example and your input into the terminal (paste, then Enter) |
| `pnpm day 2026 1 example` | Run with the example |
| `pnpm day 2026 1` | Run with your real input |
| `pnpm paste 2026 1 example2` | Save a part 2 example (only when part 2 has a different one) |
| `pnpm paste 2026 1 example` / `pnpm paste 2026 1` | Replace the example / input by pasting it again |

Year and day can be left out (they default to today). Your real input is the same for both parts.
With `example`, part 2 automatically uses `example2.txt` if it exists, otherwise `example.txt`.

Puzzle inputs and examples are not committed, as [requested by the Advent of Code creator](https://adventofcode.com/about#faq_copying).
