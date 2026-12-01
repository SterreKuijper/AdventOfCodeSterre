import { mkdirSync } from 'fs';
import { join } from 'path';
import { parseArgs } from './args';
import { readPaste } from './readPaste';
import { save } from './save';

// pnpm paste 2026 1 [example] — paste text into the terminal, saved to input.txt (or example.txt)
const { folder, file } = parseArgs();

async function main() {
    process.stdout.write(`Paste the text for ${folder}/${file} here (Ctrl+V or right-click), then press Enter. s + Enter = cancel\n`);
    const text = await readPaste();
    if (text === 'skip' || !text) {
        console.log('Nothing saved.');
        return;
    }
    const dir = join(__dirname, '..', folder);
    mkdirSync(dir, { recursive: true });
    console.log(`✓ Saved ${folder}/${file} (${save(join(dir, file), text)})`);
}
main().then(() => process.exit(0)); // exit explicitly: stdin can keep the process alive
