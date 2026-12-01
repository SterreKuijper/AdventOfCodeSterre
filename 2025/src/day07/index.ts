import {readFile} from "../utils/readFile";

const input = readFile('../inputs/day07.txt');

function partOne(input: string) {
    const diagram = input.split('\n').map(line => line.trim().split(''));
    let result = 0;

    let beams = [diagram[0].findIndex(location => location == 'S')]

    // Traverse the diagram, skip the first row
    for (let j = 1; j < diagram.length; j++) {
        const row = diagram[j];

        let newBeams = [];
        // Check for splitter
        for (let b = 0; b < beams.length; b++) {
            const beam = beams[b];
            if (row[beam] === '^') {
                newBeams.push(beam - 1);
                newBeams.push(beam + 1);
                result++;
            } else {
                newBeams.push(beam);
            }
        }
        beams = [...new Set(newBeams)];
        beams.sort((a, b) => a - b); // Sort beams
    }


    return result;
}

function partTwo(input: string) {
    const diagram = input.split('\n').map(line => line.trim().split(''));
    const height = diagram.length;
    const width = diagram[0].length;

    const startCol = diagram[0].findIndex(location => location === 'S');

    // timelines[col] = how many timelines are currently in this column
    let timelines = new Array<number>(width).fill(0);
    timelines[startCol] = 1;

    // Traverse the diagram, starting from the row below S
    for (let row = 1; row < height; row++) {
        const line = diagram[row];
        const next = new Array<number>(width).fill(0);

        for (let col = 0; col < width; col++) {
            const count = timelines[col];
            if (!count) continue; // no timelines here, skip

            if (line[col] === '^') {
                // split to left
                if (col > 0) next[col - 1] += count;
                // split to right
                if (col + 1 < width) next[col + 1] += count;
            } else {
                // go straight down
                next[col] += count;
            }
        }

        timelines = next;
    }

    // Total timelines = sum of all counts in the last row
    return timelines.reduce((a, b) => a + b, 0);
}


console.time('part1')
console.log('Part 1:', partOne(input));
console.timeEnd('part1')
console.time('part2')
console.log('Part 2:', partTwo(input));
console.timeEnd('part2')