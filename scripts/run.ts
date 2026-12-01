import { existsSync } from 'fs';
import { join, resolve } from 'path';
import { parseArgs } from './args';

const { folder } = parseArgs();
const file = resolve(join(__dirname, '..', folder, 'index.ts'));
if (!existsSync(file)) {
    console.error(`No solution at ${folder}/index.ts. Create it with: pnpm new ${folder.replace('/day', ' ')}`);
    process.exit(1);
}
require(file);
