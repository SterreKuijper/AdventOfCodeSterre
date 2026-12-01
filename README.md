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

```bash
pnpm install

pnpm new 2026 1             # create 2026/day01 from the template, then asks you to copy
                            # the example and your input (it reads them from the clipboard)
pnpm day 2026 1 example     # run with example.txt
pnpm day 2026 1             # run with input.txt

pnpm paste 2026 1 example   # save the clipboard to example.txt (or example2 for a part 2 example)
pnpm paste 2026 1           # save the clipboard to input.txt

pnpm typecheck
```

The year and day can be left out (they default to today), and the words can go in any order.
Each solution reads its input with `readInput(__dirname)`, which picks `input.txt` or `example.txt`
depending on how you ran it, so solution code never changes.

Puzzle inputs and examples are not committed, as [requested by the Advent of Code creator](https://adventofcode.com/about#faq_copying).
