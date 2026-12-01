import {readFile} from "../utils/readFile";

const input = readFile('../inputs/day06.txt');

function partOne(input: string) {
    const lines = input.split('\n').map(line => line.trim().split(/\s+/));
    const problems = Array.from({length: lines[0].length}, () => [] as string[]);

    for (let i = 0; i < lines[0].length; i++) {
        for (let j = 0; j < lines.length; j++) {
            problems[i].push(lines[j][i]);
        }
    }

    let result = 0;

    problems.forEach((problem) => {
        const operator = problem.pop();
        if (operator === '+') {
            let solution = 0;
            for (let i = 0; i < problem.length; i++) {
                solution = add(solution, parseInt(problem[i]));
            }
            result += solution;
        } else if (operator === '*') {
            let solution = 1;
            for (let i = 0; i < problem.length; i++) {
                solution = multiply(solution, parseInt(problem[i]));
            }
            result += solution;
        }
    })


    return result;
}

function add(a: number, b: number): number {
    return a + b;
}

function multiply(a: number, b: number): number {
    return a * b;
}

function partTwo(input: string) {
    let result = 0;

    const worksheet = input.split(/\r\n/).map(line => line.split(''));
    const maxCols = Math.max(...worksheet.map(row => row.length));

    const columns: string[] = Array.from({ length: maxCols }, (_, colIndex) =>
        worksheet
            .map(row => row[colIndex])
            .filter(ch => ch !== ' ' && ch !== undefined)
            .join('')
    );

    const problems: string[][] = [];
    let problem: string[] = [];

    columns.forEach(column => {
        if (column === '') {
            if (problem.length > 0) {
                problems.push(problem);
                problem = [];
            }
        } else {
            problem.push(column);
        }
    });
    if (problem.length > 0) {
        problems.push(problem);
    }

    problems.forEach((problem) => {
        const operator = problem[0].slice(-1);
        problem[0] = problem[0].slice(0, -1);

        if (operator === '+') {
            let solution = 0;
            problem.forEach(number => {
                solution = add(solution, parseInt(number));
            });
            result += solution;
        } else if (operator === '*') {
            let solution = 1;
            problem.forEach(number => {
                solution = multiply(solution, parseInt(number));
            });
            result += solution;
        }
    });

    return result;
}

console.time('part1')
console.log('Part 1:', partOne(input));
console.timeEnd('part1')
console.time('part2')
console.log('Part 2:', partTwo(input));
console.timeEnd('part2')