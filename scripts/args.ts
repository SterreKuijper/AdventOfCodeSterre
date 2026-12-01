/**
 * Parses `[year] [day] [example]` in any order, e.g. `2026 1`, `1 example`, `example 2026 1`.
 * Year defaults to this year and day to today. A word like `example` or `example2`
 * selects that input file instead of `input.txt`.
 */
export function parseArgs() {
    const now = new Date();
    let year = now.getFullYear();
    let day = now.getDate();
    let name = 'input';

    for (const arg of process.argv.slice(2)) {
        if (/^\d{4}$/.test(arg)) year = Number(arg);
        else if (/^\d{1,2}$/.test(arg)) day = Number(arg);
        else if (/^(example\d*|input)$/i.test(arg)) name = arg.toLowerCase();
        else fail(`Don't understand "${arg}"`);
    }
    if (day < 1 || day > 25) fail(`Day must be 1–25, got ${day}`);

    const folder = `${year}/day${String(day).padStart(2, '0')}`;
    return { year, day, folder, name, file: `${name}.txt` };
}

function fail(message: string): never {
    console.error(`${message}\nUsage: <year> <day> [example]   e.g. 2026 1 example`);
    process.exit(1);
}
