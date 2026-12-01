import {readFile} from "../utils/readFile";

const input = readFile('../inputs/day05.txt');

function partOne(input: string): number {
    let result = 0;
    const split = input.split('\n\r');

    const freshIngredientsIDRanges = split[0].split('\n').map(range => range.trim().split('-').map(range => parseInt(range)));
    const availableIngredientIDs = split[1].split('\n').map(id => parseInt(id.trim()));

    availableIngredientIDs.forEach((id) => {
        for (let i = 0; i < freshIngredientsIDRanges.length; i++) {
            const [start, end] = freshIngredientsIDRanges[i];
            if (id >= start && id <= end) {
                result++;
                break;
            }
        }
    })

    return result;
}

function partTwo(input: string): number {
    let result = 0;

    const split = input.split('\n\r');
    const overlappingRanges = split[0].split('\n').map(range => range.trim().split('-').map(range => parseInt(range)));
    overlappingRanges.sort((a, b) => a[0] - b[0]);
    const singleRanges = [overlappingRanges[0]];

    for (let i = 1; i < overlappingRanges.length; i++) {
        const [currentStart, currentEnd] = overlappingRanges[i];

        let rangeIsMerged = false;
        while (!rangeIsMerged) {
            for (let j = 0; j < singleRanges.length; j++) {
                const singleRange = singleRanges[j];

                // Check if current range overlaps with existing single range
                if (isInRange(currentStart, singleRange) && !isInRange(currentEnd, singleRange)) {
                    // Extend the end to the start of another existing range
                    let lowestStart: number | null = null;
                    singleRanges.forEach(range => {
                        if (range[0] > singleRange[1] && !isInRange(currentEnd, range)) {
                            if (lowestStart === null) lowestStart = range[0];
                            else if (range[0] < lowestStart) lowestStart = range[0];
                        }
                    })

                    if (lowestStart !== null) {
                        singleRanges[j][1] = lowestStart - 1;
                    } else {
                        singleRanges[j][1] = currentEnd;
                    }
                    rangeIsMerged = true;
                    break;
                } else if (!isInRange(currentStart, singleRange) && isInRange(currentEnd, singleRange)) {
                    // Extend the start to the end of another existing range
                    let highestEnd: number | null = null;
                    singleRanges.forEach(range => {
                        if (range[1] < singleRange[0] && isInRange(currentStart, range)) {
                            if (highestEnd === null) highestEnd = range[1];
                            else if (range[1] > highestEnd ) highestEnd = range[1];
                        }
                    });

                    if (highestEnd !== null) {
                        singleRanges[j][0] = highestEnd + 1;
                    } else {
                        singleRanges[j][0] = currentStart;
                    }

                    rangeIsMerged = true;
                    break;
                } else if (isInRange(currentStart, singleRange) && isInRange(currentEnd, singleRange)) {
                    rangeIsMerged = true;
                    break;
                }
            }
            if (!rangeIsMerged) {
                singleRanges.push([currentStart, currentEnd]);
                rangeIsMerged = true;
            }
        }
    }

    console.log(singleRanges);

    singleRanges.forEach(range => {
        result += range[1] - range[0] + 1;
    });

    return result;

}

function isInRange(id: number, range: number[]): boolean {
    const [start, end] = range;
    return id >= start && id <= end;
}

console.time('part1')
console.log('Part 1:', partOne(input));
console.timeEnd('part1')
console.time('part2')
console.log('Part 2:', partTwo(input));
console.timeEnd('part2')