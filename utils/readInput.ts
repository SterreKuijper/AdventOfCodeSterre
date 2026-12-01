import { readFileSync } from 'fs';
import { join } from 'path';

/**
 * Reads the input file from the given day folder. Call with `__dirname`.
 * Uses input.txt, or example.txt when run with `pnpm day <year> <day> example`.
 */
export function readInput(dir: string, file = process.env.AOC_INPUT ?? 'input.txt'): string {
    return readFileSync(join(dir, file), 'utf-8').trim();
}
