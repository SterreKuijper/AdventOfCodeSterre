import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'fs';
import { join } from 'path';
import { parseArgs } from './args';
import { readClipboard, save } from './clipboard';

const { year, day, folder } = parseArgs();
const root = join(__dirname, '..');
const dir = join(root, folder);
mkdirSync(dir, { recursive: true });

const solution = join(dir, 'index.ts');
if (existsSync(solution)) console.log(`${folder}/index.ts already exists, leaving it alone`);
else {
    copyFileSync(join(root, 'template.ts'), solution);
    console.log(`Created ${folder}/index.ts`);
}

const hasContent = (file: string) => existsSync(join(dir, file)) && readFileSync(join(dir, file), 'utf-8').trim() !== '';

const steps = [
    { file: 'example.txt', ask: 'Copy the example on the puzzle page' },
    { file: 'input.txt', ask: `Copy your input on https://adventofcode.com/${year}/day/${day}/input` },
];

/**
 * Waits for a keypress. If the user pastes text instead (Ctrl+V), everything they pasted
 * is swallowed here, so none of it leaks into the terminal after the script ends.
 */
function waitForKey(): Promise<{ key: string; pasted: boolean }> {
    const stdin = process.stdin;
    return new Promise((resolve) => {
        let received = '';
        let timer: NodeJS.Timeout | undefined;
        const onData = (chunk: string) => {
            if (chunk.includes('\u0003')) { stdin.setRawMode?.(false); process.exit(130); } // Ctrl+C
            received += chunk;
            clearTimeout(timer);
            // wait until input has been quiet for a moment, so a long paste is fully consumed
            timer = setTimeout(() => {
                stdin.off('data', onData);
                stdin.setRawMode?.(false);
                stdin.pause();
                const text = received.replace(/[\r\n]+$/, '');
                resolve({ key: text.trim().toLowerCase(), pasted: /[\r\n]/.test(text) || text.length > 1 });
            }, 400);
        };
        stdin.setRawMode?.(true);
        stdin.setEncoding('utf-8');
        stdin.resume();
        stdin.on('data', onData);
    });
}

async function main() {
    let previous = '';

    for (const [i, step] of steps.entries()) {
        if (hasContent(step.file)) {
            console.log(`\n${step.file} already exists, leaving it alone`);
            continue;
        }
        while (true) {
            process.stdout.write(`\n${i + 1}/${steps.length}  ${step.ask} (Ctrl+C), then press Enter here. No need to paste. (s = skip) `);
            const { key, pasted } = await waitForKey();
            console.log();
            if (key === 's') {
                console.log(`Skipped. Later: pnpm paste ${year} ${day}${step.file === 'example.txt' ? ' example' : ''}`);
                break;
            }
            if (pasted) console.log('(You pasted into the terminal. That is fine, but not needed: I read the clipboard directly.)');
            const text = readClipboard();
            if (!text) { console.log('Your clipboard is empty, try copying again.'); continue; }
            if (text === previous) { console.log('That is the same text as the previous step, did you copy the new one?'); continue; }
            console.log(`✓ Saved ${step.file} (${save(join(dir, step.file), text)})`);
            previous = text;
            break;
        }
    }
    console.log(`\nRun it with: pnpm day ${year} ${day} example   or   pnpm day ${year} ${day}`);
}
main();
