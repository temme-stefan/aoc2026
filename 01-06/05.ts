import {exampleData, starData} from "./05-data";

const parse = (button: string) => {
    let action: (x: number) => number = x => x;

    switch (true) {
        case /\[([0-9])]/.test(button): //[A]
            action = x => x * 10 + parseInt(button[1]);
            break;
        case /\[\*[0-9]]/.test(button): //[*A]
            action = x => x * parseInt(button[2]);
            break;
        case /\[\/[0-9]]/.test(button): //[/A]
            action = x => Math.round(Math.floor(x / parseInt(button[2])));
            break;
        case /\[[0-9]->[0-9]]/.test(button): //[*A]
            action = x => parseInt(`${x}`.replaceAll(button[1], button[4]));
            break;
        case "[oct]" == button:
            action = x => parseInt(x.toString(8));
            break;
        case "[bksp]" == button:
            action = x => Math.round(Math.floor(x / 10));
            break;
    }
    return action;
}

const solve = (data: string, timeLabel: string) => {
    const buttons = data.split(" ");
    const buttonFunctions = buttons.map(parse);
    const numbers = new Set<number>([0]);
    const steps = 3;

    const applyFunctions = () => {
        const newValues = [...numbers].flatMap(x => buttonFunctions.map(f => f(x)).filter(x => x < 10000));
        newValues.forEach(x => numbers.add(x));
    }

    for (let i = 0; i < steps; i++) {
        applyFunctions();
    }
    // console.log([...numbers].toSorted((a,b)=>Math.sign (a-b)));
    console.log("Sum of available Numbers in 3 Steps:", [...numbers].reduce((a, b) => a + b, 0));
    console.timeLog(timeLabel);
    let setSize = numbers.size - 1;
    let i = 3;
    while (setSize != numbers.size) {
        setSize = numbers.size;
        applyFunctions();
        i++;
    }
    console.log("Sum of available Numbers:", [...numbers].reduce((a, b) => a + b, 0),i);
}
console.log("Advent of Code - 2026 - 5")
console.log("https://adventofcode.com/2026/day/5")
console.time("Example");
console.log("Example")
solve(exampleData, "Example");
console.timeEnd("Example")
console.time("Stardata");
console.log("Stardata")
solve(starData, "Stardata");
console.timeEnd("Stardata");
