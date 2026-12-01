import { mkdirSync } from 'fs';
import { join } from 'path';
import { parseArgs } from './args';
import { readClipboard, save } from './clipboard';

// pnpm paste 2026 1 [example] — saves the clipboard to input.txt (or example.txt)
const { folder, file } = parseArgs();
const text = readClipboard();
if (!text) {
    console.error('Your clipboard is empty. Copy the input first, then run this again.');
    process.exit(1);
}
const dir = join(__dirname, '..', folder);
mkdirSync(dir, { recursive: true });
console.log(`✓ Saved ${folder}/${file} (${save(join(dir, file), text)})`);
