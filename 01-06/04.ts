import {exampleData, exampleData2, starData} from "./04-data";


const getMinCount = (code: string): number => {
    const positionMap = new Map<string, number[]>();
    for (let i = 0; i < code.length; i++) {
        const key = code[i];
        if (key != "?") {
            positionMap.set(key, [...positionMap.get(key) ?? [], i]);
        }
    }
    if (positionMap.size == 0 && code.length > 0) {
        return 1;
    }
    const minLength = positionMap.size;
    const maxLength = code.length;
    let currentLength = minLength;
    const checkArrays = [...positionMap.values()];
    while (currentLength < maxLength) {
        const residueClasses = checkArrays.map(arr=>new Set(arr.map(n=>n%currentLength)));
        const {union,count} = residueClasses.reduce(({count,union},current)=> {
            count+=current.size;
            union = union.union(current);
            return {count, union};
        },{count:0,union:new Set<number>()})
        if (union.size == count){
            // console.log(code, currentLength)
            return currentLength;
        }
        currentLength++;
    }
    return maxLength;
}

const solve = (data: string) => {
    const codes = data.split("\n");
    const sum = codes.reduce((a, c) => a + getMinCount(c), 0);
    console.log("Total Number of instructions", sum)
    const asSingleLine = codes.join("");
    console.log("AsSingleCode", getMinCount(asSingleLine));

}
console.log("Advent of Code - 2026 - 4")
console.log("https://adventofcode.com/2026/day/4")
console.time("Example");
console.log("Example")
solve(exampleData);
solve(exampleData2);
console.timeEnd("Example")
console.time("Stardata");
console.log("Stardata")
solve(starData);
console.timeEnd("Stardata");
