import {readInput} from "../../utils/readInput";

const input = readInput(__dirname);

function partOne(input: string) {
    const positions = input.split('\n').map(line => line.split(',').map(Number));
    let notVisited = positions;
    let circuits: number[][][] = [closestPair(positions, notVisited)];

    notVisited = notVisited.filter(positions => positions !== circuits[0][0] && positions !== circuits[0][1]);

    while (notVisited.length > 0) {
        let newPair = [];

        while (newPair.length === 0) {

            newPair = closestPair(positions, notVisited);
            circuits.forEach((circuit, index) => {

            })

        }

        const closest = closestPair(positions, notVisited);
        let isInCircuit = false;
        circuits.forEach((circuit, index) => {
            if (circuit.includes(closest[0])){
                circuits[index].push(closest[1]);
                notVisited = notVisited.filter(positions => positions !== closest[1]);
                isInCircuit = true;
            }
        })
        if (!isInCircuit) {
            circuits.push(closest);
            notVisited = notVisited.filter(positions => positions !== closest[0] && positions !== closest[1]);
        }
    }

    circuits.sort((a, b) => b.length - a.length);

    console.log(circuits)


    return circuits[0].length * circuits[1].length * circuits[2].length;

}

// Find the closest pair of points
function closestPair(positions: number[][], currentPositions: number[][]) {
    let minDistance = Infinity;
    let closestPoints: [number[], number[]] =[[], []];

    positions.forEach(position => {
        currentPositions.forEach(current => {
            const dist = distance(position, current);
            if (dist < minDistance && dist !== 0) {
                minDistance = dist;
                closestPoints = [position, current];
            }
        });
    });
    return closestPoints;
}

// Calculate 3D distance between two points
function distance(a: number[], b: number[]) {
    return Math.sqrt(Math.pow(a[0] - b[0], 2) + Math.pow(a[1] - b[1], 2) + Math.pow(a[2] - b[2], 2));
}

function partTwo(input: string) {
    let result = 0;
    return result;
}

console.time('part1')
console.log('Part 1:', partOne(input));
console.timeEnd('part1')
console.time('part2')
console.log('Part 2:', partTwo(input));
console.timeEnd('part2')