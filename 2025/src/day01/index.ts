import {readFile} from "../utils/readFile";

const input = readFile('../inputs/day01.txt');

function partOne(input: string) {
    let dial = 50;

    let rotations = input.split('\n');
    let result = 0;

    for (let i = 0; i < rotations.length; i++) {
        const split = rotations[i].split('');
        const direction = split[0];
        const amount = parseInt(split.slice(1).join(''));

        dial = rotateDial(dial, direction, amount);

        if (dial === 0) result++;
    }

    return result;
}

function rotateDial(dial: number, direction: string, amount: number) {
    if (direction === 'L') {
        dial -= amount;
    } else if (direction === 'R') {
        dial += amount;
    }

    while (dial < 0 || dial >= 100) {
        if (dial < 0) dial += 100;
        if (dial >= 100) dial -= 100;
    }

    return dial;
}


function partTwo(input: string) {
    let dial = 50;

    let rotations = input.split('\n');
    let result = 0;

    for (let i = 0; i < rotations.length; i++) {
        const split = rotations[i].split('');
        const direction = split[0];
        const amount = parseInt(split.slice(1).join(''));

        result += countDialPassingZero(dial, direction, amount);

        dial = rotateDial(dial, direction, amount);
    }

    return result;
}

function countDialPassingZero(dial: number, direction: string, amount: number): number {
    let result = 0;
    const step = direction === 'L' ? -1 : 1;

    for (let i = 0; i < amount; i++) {
        dial += step;
        if (dial < 0) dial = 99;
        else if (dial > 99) dial = 0;

        if (dial === 0) result++;
    }

    return result;
}



console.time('part1')
console.log('Part 1:', partOne(input));
console.timeEnd('part1')
console.time('part2')
console.log('Part 2:', partTwo(input));
console.timeEnd('part2')