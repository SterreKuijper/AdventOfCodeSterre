import {readInput} from "../../utils/readInput";

function partOne(input: string) {
    const program = input.split("");
    let position = "r";
    let distance = 0;

    program.forEach((waypoint) => {
        if (position === waypoint) {
            distance += 6;
            return;
        }
        while (position !== waypoint) {
            position = getNextWaypoint(position);
            distance++;
        }
    });
    return distance;
}

function partTwo(input: string) {
    const program = input.split("");
    const waypointPattern = ["r", "v", "b", "g", "y", "o"];
    program.sort(function (a, b) {
        return waypointPattern.indexOf(a) - waypointPattern.indexOf(b);
    });
    let position = "r";
    let distance = 0;

    program.forEach((waypoint) => {
        if (position === waypoint) {
            distance += 6;
            return;
        }
        while (position !== waypoint) {
            position = getNextWaypoint(position);
            distance++;
        }
    });
    return distance;
}

function getNextWaypoint(current: string): string {
    const waypointPattern = ["r","o", "y", "g", "b", "v"];
    const currentIndex = waypointPattern.indexOf(current);
    return waypointPattern[(currentIndex + 1) % waypointPattern.length];
}

console.time('part1')
console.log('Part 1:', partOne(readInput(__dirname, 1)));
console.timeEnd('part1')
console.time('part2')
console.log('Part 2:', partTwo(readInput(__dirname, 2)));
console.timeEnd('part2')
