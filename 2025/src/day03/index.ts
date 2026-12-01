import {readFile} from "../utils/readFile";

const input = readFile('../inputs/day03.txt');

function partOne(input: string) {
    let result = 0;

    const banks = input.split('\n');

    banks.forEach(bank => {
        const batteries = bank.trim().split('').map(battery => parseInt(battery));

        let highestBattery = {value: 0, index: -1}

        for (let i = 0; i < batteries.length - 1; i++) {
            const battery = batteries[i];
            if (battery > highestBattery.value) {
                highestBattery = {value: battery, index: i};
            }
        }

        let secondBattery = {value: 0, index: -1}

        for (let i = highestBattery.index + 1; i < batteries.length; i++) {
            const battery = batteries[i];
            if (battery > secondBattery.value) {
                secondBattery = {value: battery, index: i};
            }
        }
        result += highestBattery.value * 10 + secondBattery.value;
    })

    return result;
}

function partTwo(input: string) {
    let result = 0;

    const banks = input.split('\n');

    banks.forEach(bank => {
        const batteries = bank.trim().split('').map(battery => parseInt(battery));

        // creating an empty array for all the batteries that need to be turned on
        const turnedOnBatteries: { value: number, index: number }[] = [];
        for (let i = 0; i < 12; i++) {
            turnedOnBatteries.push({value: 0, index: -1});
        }

        // finding 12 batteries to turn on
        for (let i = 0; i < turnedOnBatteries.length; i++) {

            // going over all batteries to find the highest one that is not already turned on
            for (let j = i == 0 ? 0 : turnedOnBatteries[i - 1].index + 1; j < batteries.length - (turnedOnBatteries.length - (i + 1)); j++) {
                const battery = batteries[j];
                if (battery > turnedOnBatteries[i].value) {
                    if (!turnedOnBatteries.some(b => b.index === j)) {
                        turnedOnBatteries[i] = {value: battery, index: j};
                    }
                }
            }
        }

        turnedOnBatteries.forEach((battery, index) => {
            result += battery.value * Math.pow(10, 11 - index);
        })

    })

    return result;
}

console.time('part1')
console.log('Part 1:', partOne(input));
console.timeEnd('part1')
console.time('part2')
console.log('Part 2:', partTwo(input));
console.timeEnd('part2')