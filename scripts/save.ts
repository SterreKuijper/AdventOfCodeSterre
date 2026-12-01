import { writeFileSync } from 'fs';

/** Writes text to a file and returns a short summary like "6 lines". */
export function save(path: string, text: string): string {
    writeFileSync(path, text + '\n');
    const lines = text.split('\n').length;
    return `${lines} line${lines === 1 ? '' : 's'}`;
}
