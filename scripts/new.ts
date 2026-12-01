import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'fs';
import { join } from 'path';
import { parseArgs } from './args';
import { readPaste } from './readPaste';
import { save } from './save';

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
    { file: 'example.txt', ask: 'Paste the example from the puzzle page' },
    { file: 'input.txt', ask: `Paste your input from https://adventofcode.com/${year}/day/${day}/input` },
];

async function main() {
    let previous = '';

    for (const [i, step] of steps.entries()) {
        if (hasContent(step.file)) {
            console.log(`\n${step.file} already exists, leaving it alone`);
            continue;
        }
        while (true) {
            console.log(`\n${i + 1}/${steps.length}  ${step.ask} (Ctrl+V or right-click), then press Enter. s + Enter = skip`);
            const text = await readPaste();
            if (text === 'skip') {
                console.log(`Skipped. Later: pnpm paste ${year} ${day}${step.file === 'example.txt' ? ' example' : ''}`);
                break;
            }
            if (text === previous) { console.log('That is the same text as the previous step, try again.'); continue; }
            console.log(`✓ Saved ${step.file} (${save(join(dir, step.file), text)})`);
            previous = text;
            break;
        }
    }
    console.log(`\nRun it with: pnpm day ${year} ${day} example   or   pnpm day ${year} ${day}`);
}
main().then(() => process.exit(0)); // exit explicitly: stdin can keep the process alive
