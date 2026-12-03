import {exampleData, exampleData2, starData} from "./02-data";

const pattern =["r","o","y","g","b","v"];

const distanceMap = new Map(pattern.map(
    (from,i)=>[from,new Map(pattern.map((to,j)=>[to,j!=i?(j-i+pattern.length)%pattern.length:pattern.length]))]));
const distanceTo = (position:number,target:string) :number =>{
    const pos = position%pattern.length;
    return distanceMap.get(pattern[pos])!.get(target)!;
}
const solve = (data: string) => {
    let position = 0;
    for (let i=0;i<data.length;i++){
        position+=distanceTo(position,data[i]);
    }
    console.log("Traveldistance",position);
}
const rearrange = (data:string):string =>{
    const bag = new Map();
    for (const letter of data){
        bag.set(letter,(bag.get(letter)??0)+1);
    }
    let current = "r";
    let rearranged = "";
    while (bag.size>0){
        const maxKey = [...bag.keys()].reduce(([maxDist,maxKey],key)=>{
            const dist = distanceMap.get(current)!.get(key)!;
            if (dist>maxDist){
                maxDist=dist;
                maxKey=key;
            }
            return[maxDist,maxKey];
        },[0,""])[1];
        const maxCount = bag.get(maxKey);
        bag.delete(maxKey);
        current=maxKey;
        rearranged+=maxKey.repeat(maxCount);
    }
    console.log(`rearranged from "${data}" to "${rearranged}"`);
    return rearranged;
}

console.log("Advent of Code - 2026 - 2")
console.log("https://adventofcode.com/2026/day/2")
console.time("Example");
console.log("Example")
for (const example of exampleData) {
    solve(example);
}
for(const example of exampleData2){
    solve(rearrange(example));
}
console.timeEnd("Example")
console.time("Stardata");
console.log("Stardata")
solve(starData);
solve(rearrange((starData)));
console.timeEnd("Stardata");
