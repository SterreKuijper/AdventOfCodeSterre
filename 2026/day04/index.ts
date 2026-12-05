import {readInput} from "../../utils/readInput";

function partOne(input: string) {
    const barcodes = input.split("\n");
    return barcodes.reduce((total, barcode) => total + findInstruction(barcode), 0);
}

function partTwo(input: string) {
    return findInstruction(input.split("\n").join(""));
}

function findInstruction(barcode: string) {
    // trying every sequence length possible until the shortest is found
    for (let sequenceLength = 1; sequenceLength <= barcode.length; sequenceLength++) {
        let sequenceFound = true;
        // option for the sequence that could work
        let sequence = new Array(sequenceLength).fill("");
        for (let index = 0; index < barcode.length; index++) {
            // first check if there is still an empty spot in the possible sequence and color is not ?
            // if yes fill it with the current color
            // else if color is not the corresponding with the sequence
            // and color is not ? then the sequence doesn't work
            // so break and go to try the next sequence.
            const color = barcode[index];
            if (sequence[index % sequenceLength] === "" && color != "?") {
                sequence[index % sequenceLength] = color;
            } else if (sequence[index % sequenceLength] !== color && color !== "?") {
                sequenceFound = false;
                break;
            }
        }
        if (sequenceFound) {
            return sequenceLength;
        }
    }
    return barcode.length;
}

console.time('part1')
console.log('Part 1:', partOne(readInput(__dirname, 1)));
console.timeEnd('part1')
console.time('part2')
console.log('Part 2:', partTwo(readInput(__dirname, 2)));
console.timeEnd('part2')
