import {exampleData, starData} from "./03-data";

const parse = (data: string) => data.split("\n").map(r => r.split("").map(c => c === "#"))
const solve = (data: string) => {
    const map = parse(data);
    let squareCount = 0;
    let diagSquareCount =0;
    let edgeSize = Math.min(map.length,map[0].length);
    while (edgeSize>=2){
        for (let startRow=0; startRow<map.length-1;startRow++){
            for (let startCol = 0; startCol<map[0].length-1;startCol++ ){
                if (map[startRow][startCol]){
                    let dRow=0;
                    let dCol = edgeSize-1;
                    while (dCol>=1){
                        if (map[startRow+dRow]?.[startCol+dCol]
                        && map[startRow+dRow+dCol]?.[startCol+dCol-dRow]
                        && map[startRow+dCol]?.[startCol-dRow]
                        ){
                            if (dRow==0){
                                squareCount++;
                            }
                            else{
                                diagSquareCount++
                            }
                        }

                        dRow++;
                        dCol--;
                    }
                }
            }
        }
        edgeSize--;
    }
    console.log("Squares found:",squareCount)
    console.log("Squares found including Diagonal:",squareCount+diagSquareCount);
}
console.log("Advent of Code - 2026 - 3")
console.log("https://adventofcode.com/2026/day/3")
console.time("Example");
console.log("Example")
solve(exampleData);
console.timeEnd("Example")
console.time("Stardata");
console.log("Stardata")
solve(starData);
console.timeEnd("Stardata");
