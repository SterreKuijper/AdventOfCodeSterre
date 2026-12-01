import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'fs';
import { join } from 'path';
import { createInterface } from 'readline/promises';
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
    { file: 'example.txt', ask: 'Copy the example from the puzzle page' },
    { file: 'input.txt', ask: `Copy your input from https://adventofcode.com/${year}/day/${day}/input` },
];

async function main() {
    const rl = createInterface({ input: process.stdin, output: process.stdout });
    let previous = '';

    for (const [i, step] of steps.entries()) {
        if (hasContent(step.file)) {
            console.log(`\n${step.file} already exists, leaving it alone`);
            continue;
        }
        while (true) {
            const answer = await rl.question(`\n${i + 1}/${steps.length}  ${step.ask} and press Enter (s = skip) `);
            if (answer.trim().toLowerCase() === 's') {
                console.log(`Skipped. Later: pnpm paste ${year} ${day}${step.file === 'example.txt' ? ' example' : ''}`);
                break;
            }
            const text = readClipboard();
            if (!text) { console.log('Your clipboard is empty, try copying again.'); continue; }
            if (text === previous) { console.log('That is the same text as the previous step, did you copy the new one?'); continue; }
            console.log(`✓ Saved ${step.file} (${save(join(dir, step.file), text)})`);
            previous = text;
            break;
        }
    }
    rl.close();
    console.log(`\nRun it with: pnpm day ${year} ${day} example   or   pnpm day ${year} ${day}`);
}
main();
