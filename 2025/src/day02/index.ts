import {readFile} from "../utils/readFile";

const input = readFile('../inputs/day02.txt');

function partOne(input: string) {
    const ranges = input.split(',');
    let result = 0;

    for (let i = 0; i < ranges.length; i++) {
        findInvalidIDs(ranges[i]).forEach((id) => result += id);
    }
    return result;
}

function findInvalidIDs(range: string) {
    const invalidIds: number[] = [];
    const [firstID, lastID] = range.split('-').map(id => parseInt(id));

    for (let i = firstID; i <= lastID; i++) {
        if (i.toString().length % 2 === 0) {
            if (hasDoubleSequence(i)) invalidIds.push(i);
        }
    }

    return invalidIds;
}

function hasDoubleSequence(i: number) {
    const str = i.toString();
    const firstHalf = str.slice(0, str.length / 2);
    const secondHalf = str.slice(str.length / 2);
    return firstHalf == secondHalf;
}

function partTwo(input: string) {
    const ranges = input.split(',');
    let result = 0;

    for (let i = 0; i < ranges.length; i++) {
        findInvalidIDsV2(ranges[i]).forEach((id) => result += id);
    }
    return result;
}

function findInvalidIDsV2(range: string) {
    const invalidIds: number[] = [];
    const [firstID, lastID] = range.split('-').map(id => parseInt(id));

    for (let i = firstID; i <= lastID; i++) {
        if (hasSequence(i)) invalidIds.push(i);
    }

    return invalidIds;

}

function hasSequence(i: number) {
    const str = i.toString();

    for (let size = 1; size < str.length; size++) {
        if (str.length / size < 2 || str.length % size !== 0) continue;
        const sequence: string[] = [];

        for (let j = 0; j < str.length; j += size) {
            sequence.push(str.slice(j, j + size));
        }

        if (sequence.every(char => char === sequence[0])) return true;
    }

    return false;
}

console.time('part1')
console.log('Part 1:', partOne(input));
console.timeEnd('part1')
console.time('part2')
console.log('Part 2:', partTwo(input));
console.timeEnd('part2')