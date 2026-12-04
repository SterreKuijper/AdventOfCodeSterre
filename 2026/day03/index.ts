import {readInput} from "../../utils/readInput";

const TREE = '#';

function partOne(input: string) {
    const map = input.split('\n').map(line => line.split(''));
    let result = 0;
    map.forEach((line, lineIndex) => {
        line.forEach((char, charIndex) => {
            if (char === TREE) {
                const position = [charIndex, lineIndex]
                result += findSquares(map, position);
            }
        });
    });
    return result;
}

function partTwo(input: string) {
    const map = input.split('\n').map(line => line.split(''));
    let result = 0;
    map.forEach((line, lineIndex) => {
        line.forEach((char, charIndex) => {
            if (char === TREE) {
                const position = [charIndex, lineIndex]
                result += findSquares(map, position);
                result += findRotatedSquares(map, position);
            }
        });
    });
    return result;
}

function findSquares(map: string[][], firstTree: number[]) {
    let count = 0;

    const line = map[firstTree[1]];
    for (let i = firstTree[0] + 1; i < line.length; i++) {
        const secondTree = [i, firstTree[1]];
        if (isTree(map, secondTree)) {
            const squareDim = secondTree[0] - firstTree[0];
            const thirdTree = [secondTree[0], secondTree[1] + squareDim];

            if (secondTree[1] + squareDim < map.length && isTree(map, thirdTree)) {
                const fourthTree = [firstTree[0], thirdTree[1]]
                if (isTree(map, fourthTree)) {
                    count++;
                }
            }
        }
    }

    return count;
}

function findRotatedSquares(map: string[][], firstTree: number[]) {
    let count = 0;

    const nextLine = map[firstTree[1] + 1]
    // if nextLine is defined, so if firstTree is not on the last line
    // because if it is the last line no more squares can be found
    if (nextLine) {
        for (let j = firstTree[1] + 1; j < map.length; j++) {
            for (let i = firstTree[0] + 1; i < map[0].length; i++) {
                const secondTree = [i, j];
                if (map[secondTree[1]] && isTree(map, secondTree)) {
                    // Now I have to find the vector leading to the second three,
                    // because the vector from the second to the third has the same length just -90 degrees.
                    // So if you know those two vectors you can add them to find the position of the third three.
                    // Same for finding the fourth one.
                    const dx = secondTree[0] - firstTree[0];
                    const dy = secondTree[1] - firstTree[1];
                    const thirdTree = [secondTree[0] - dy, secondTree[1] + dx];
                    // const thirdTree = [(secondTree[0]-firstTree[0]) + secondTree[1], (secondTree[1]-firstTree[1]) - secondTree[0]]
                    if (map[thirdTree[1]] && isTree(map, thirdTree)) {
                        // const fourthTree = [(thirdTree[0]-secondTree[0]) + thirdTree[1], (thirdTree[1]-secondTree[1]) - thirdTree[0]]
                        const fourthTree = [thirdTree[0] - dx, thirdTree[1] - dy];
                        if (map[fourthTree[1]] && isTree(map, fourthTree)) {
                            count++;
                        }
                    }
                }
            }
        }
    }
    return count;
}

function isTree(map: string[][], position: number[]) {
    return map[position[1]][position[0]] === TREE;
}


console.time('part1')
console.log('Part 1:', partOne(readInput(__dirname, 1)));
console.timeEnd('part1')
console.time('part2')
console.log('Part 2:', partTwo(readInput(__dirname, 2)));
console.timeEnd('part2')
