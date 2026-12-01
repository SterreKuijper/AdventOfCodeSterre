import { readFileSync } from 'fs';
import { join } from 'path';

/** Reads `input.txt` from the given day folder. Call with `__dirname`. */
export function readInput(dir: string, file = 'input.txt'): string {
    return readFileSync(join(dir, file), 'utf-8').trim();
}
