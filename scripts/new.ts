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
if (existsSync(input)) process.exit(0);

// Optional: download your puzzle input. Needs AOC_SESSION in a .env file (see README).
const session = process.env.AOC_SESSION;
if (!session) {
    writeFileSync(input, '');
    console.log(`Created empty ${folder}/input.txt — paste your input from https://adventofcode.com/${year}/day/${day}/input`);
} else {
    fetch(`https://adventofcode.com/${year}/day/${day}/input`, {
        headers: { Cookie: `session=${session}`, 'User-Agent': 'AdventOfCodeSterre input fetcher' },
    }).then(async (res) => {
        if (!res.ok) throw new Error(`${res.status} ${res.statusText} (puzzle not unlocked yet, or session expired?)`);
        writeFileSync(input, await res.text());
        console.log(`Downloaded ${folder}/input.txt`);
    }).catch((err) => {
        writeFileSync(input, '');
        console.error(`Could not download input: ${err.message}. Created an empty input.txt instead.`);
    });
}
