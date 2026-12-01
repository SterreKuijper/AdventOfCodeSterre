import { copyFileSync, existsSync, mkdirSync, writeFileSync } from 'fs';
import { join } from 'path';
import { parseArgs } from './args';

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

const input = join(dir, 'input.txt');
if (!existsSync(input)) {
    writeFileSync(input, '');
    console.log(`Created empty ${folder}/input.txt — paste your input from https://adventofcode.com/${year}/day/${day}/input`);
}
