import { existsSync, readFileSync } from 'fs';
import { join } from 'path';
import { parseArgs } from './args';

const { year, day, folder, name, file } = parseArgs();
const dir = join(__dirname, '..', folder);
const extra = name === 'input' ? '' : ` ${name}`;

if (!existsSync(join(dir, 'index.ts'))) {
    console.error(`No solution at ${folder}/index.ts. Create it with: pnpm new ${year} ${day}`);
    process.exit(1);
}
if (!existsSync(join(dir, file)) || readFileSync(join(dir, file), 'utf-8').trim() === '') {
    console.error(`${folder}/${file} is missing or empty. Copy it and run: pnpm paste ${year} ${day}${extra}`);
    process.exit(1);
}

const part2 = name === 'example' && existsSync(join(dir, 'example2.txt')) ? ' (part 2: example2.txt)' : '';
console.log(`▶ ${folder} using ${file}${part2}\n`);
process.env.AOC_INPUT = name; // picked up by readInput()
require(join(dir, 'index.ts'));
