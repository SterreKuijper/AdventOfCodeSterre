/** Parses `<year> <day>` from the command line; both default to today's date. */
export function parseArgs() {
    const [y, d] = process.argv.slice(2);
    const now = new Date();
    const year = Number(y ?? now.getFullYear());
    const day = Number(d ?? now.getDate());
    if (!Number.isInteger(year) || !Number.isInteger(day) || day < 1 || day > 25) {
        console.error('Usage: <year> <day>   e.g. 2026 1');
        process.exit(1);
    }
    return { year, day, folder: `${year}/day${String(day).padStart(2, '0')}` };
}
