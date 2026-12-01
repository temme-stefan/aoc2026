import {exampleData, starData} from "./01-data";


const solve = (data: string) => {
const ids = data.split("\n").map(x=>parseInt(x));
const count = new Map<number,number>();
for (const id of ids){
    count.set(id,(count.get(id)??0)+1);
}
const topCountsSorted = [...count.entries()]
    .sort(([idA,countA],[idB,countB])=>Math.sign(countB-countA));
const topThree=topCountsSorted.slice(0,3);
const leastThree = topCountsSorted.slice(-3);
console.log("Product of gizmos, contraptions, and apparatuses ID's: ",topThree.reduce((a,b)=>a*b[0],1));
console.log("Product of hingamabobs, thingamajigs, and screws ID's: ",leastThree.reduce((a,b)=>a*b[0],1));

}
console.log("Advent of Code - 2026 - 1")
console.log("https://adventofcode.com/2026/day/1")
console.time("Example");
console.log("Example")
solve(exampleData);
console.timeEnd("Example")
console.time("Stardata");
console.log("Stardata")
solve(starData);
console.timeEnd("Stardata");
