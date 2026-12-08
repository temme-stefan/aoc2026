import {exampleData, starData} from "./08-data";


const parse = (data: string) => {
    const [seed, startS, lengthS] = data.split("\n").map(r => r.split(": ")[1]);
    const start = parseInt(startS);
    const length = parseInt(lengthS);
    return {start, length, seed};
}

const letterAt = (n: number, seed: string) => {
    if (n<=seed.length){
        return seed[n-1];
    }
    const step = -0.5+Math.sqrt(1/4+2*(n-seed.length));
    let N = Math.ceil(step);
    //numeric stability
    const intervalBorder = (n:number)=>seed.length+(n+1)*n/2;
    while (intervalBorder(N-1)>=n) N--;
    while (intervalBorder(N)<n) N++;

    const biggestInIntervall = intervalBorder(N);
    const reversePositioninIntervall = biggestInIntervall-n;
    return letterAt(N+reversePositioninIntervall,seed);
}
const solve = (data: string) => {
    const {start, length, seed} = parse(data);
    let l = seed;
    let step = 1;
    const next = () => {
        l += [...l.substring(step - 1, step + step - 1)].reverse().join("");
        step++;
    }
    while (l.length < start + length) {
        next();
    }
    const pw = l.substring(start - 1, start - 1 + length);
    console.log("Password:", pw);

    console.log(l.length - seed.length)

    const update = 100000000000000;

    for (let i =1;i<=l.length;i++){
        if (l[i-1]!=letterAt(i,seed)){
            console.error("expected ",i,l[i-1],"got",letterAt(i,seed));
        }
    }
    const newPW = Array.from({length}).map((_,i)=>letterAt(update+i+start,seed)).join("");
    console.log("Updated: ",newPW);

}

//m: 8,10,7,8,9,10,1,12,13,14,8,7,9
console.log("Advent of Code - 2026 - 8")
console.log("https://adventofcode.com/2026/day/8")
console.time("Example");
console.log("Example")
solve(exampleData);
console.timeEnd("Example")
console.time("Stardata");
console.log("Stardata")
solve(starData);
console.timeEnd("Stardata");
