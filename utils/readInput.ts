import { existsSync, readFileSync } from 'fs';
import { join } from 'path';

/**
 * Reads the puzzle input from the given day folder. Call with `__dirname`.
 *
 * - `pnpm day 2026 1`          → input.txt
 * - `pnpm day 2026 1 example`  → example.txt, but part 2 uses example2.txt if it exists
 */
export function readInput(dir: string, part?: 1 | 2): string {
    const name = process.env.AOC_INPUT ?? 'input';
    let file = `${name}.txt`;
    if (name === 'example' && part === 2 && existsSync(join(dir, 'example2.txt'))) file = 'example2.txt';
    return readFileSync(join(dir, file), 'utf-8').trim();
}
