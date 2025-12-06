import {readFile} from "../utils/readFile";

const input = readFile('../inputs/day04.txt');

function partOne(input: string) {
    const diagram = input.split('\n').map(line => line.trim().split(''));
    let result = 0;

    for (let j = 0; j < diagram.length; j++) {
        for (let i = 0; i < diagram[0].length; i++) {
            const paper = diagram[j][i];
            if (paper === '@') {
                const neighbours = getNeighbours(i, j, diagram);
                let neighbourPapers = 0;
                neighbours.forEach((neighbour) => {
                    const [nx, ny] = neighbour;
                    if (diagram[ny][nx] === '@') {
                        neighbourPapers++;
                    }
                });

                if (neighbourPapers < 4) result++;

            }
        }
    }

    return result;
}

function getNeighbours(x: number, y: number, map: string[][]) {
    const neighbors = [];
    if (x > 0) neighbors.push([x - 1, y]);
    if (y < map[0].length - 1) neighbors.push([x, y + 1]);
    if (x < map.length - 1) neighbors.push([x + 1, y]);
    if (y > 0) neighbors.push([x, y - 1]);
    if (x > 0 && y > 0) neighbors.push([x - 1, y - 1]);
    if (x < map.length - 1 && y < map[0].length - 1) neighbors.push([x + 1, y + 1]);
    if (x > 0 && y < map[0].length - 1) neighbors.push([x - 1, y + 1]);
    if (x < map.length - 1 && y > 0) neighbors.push([x + 1, y - 1]);
    return neighbors;
}

function partTwo(input: string) {
    let diagram = input.split('\n').map(line => line.trim().split(''));
    let result = 0;

    let hasAcessablePapers = true;

    while (hasAcessablePapers) {
        hasAcessablePapers = false;
        for (let j = 0; j < diagram.length; j++) {
            for (let i = 0; i < diagram[0].length; i++) {
                const paper = diagram[j][i];
                if (paper === '@') {
                    const neighbours = getNeighbours(i, j, diagram);
                    let neighbourPapers = 0;
                    neighbours.forEach((neighbour) => {
                        const [nx, ny] = neighbour;
                        if (diagram[ny][nx] === '@') {
                            neighbourPapers++;
                        }
                    });

                    if (neighbourPapers < 4) {
                        result++;
                        diagram[j][i] = '.';
                        hasAcessablePapers = true;
                    }

                }
            }
        }
    }

    return result;
}

console.time('part1')
console.log('Part 1:', partOne(input));
console.timeEnd('part1')
console.time('part2')
console.log('Part 2:', partTwo(input));
console.timeEnd('part2')