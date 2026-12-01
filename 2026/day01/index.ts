import {readInput} from "../../utils/readInput";

function partOne(input: string) {
    const top3 = sortByOccurrences(input).slice(0, 3);
    return top3[0][0] * top3[1][0] * top3[2][0];
}

function partTwo(input: string) {
    const bottom3 = sortByOccurrences(input).slice(-3);
    return bottom3[0][0] * bottom3[1][0] * bottom3[2][0];
}

function countOccurrences<T>(list: T[]) {
    const counted = new Map<T, number>();

    list.forEach((id) => {
        counted.set(id, (counted.get(id) ?? 0) + 1);
    });
    return counted;
}

function sortByOccurrences(input: string) {
    const list = input.split('\n').map(Number);
    return [...countOccurrences(list)].sort((a, b) => b[1] - a[1]);
}

console.time('part1')
console.log('Part 1:', partOne(readInput(__dirname, 1)));
console.timeEnd('part1')
console.time('part2')
console.log('Part 2:', partTwo(readInput(__dirname, 2)));
console.timeEnd('part2')
