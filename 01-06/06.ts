import {exampleData, starData} from "./06-data";


const parse = (data: string) => {
    const nodes = new Set<number>()
    const edges: [number, number][] = []
    for (const line of data.split("\n")) {
        const [aS, list] = line.split("-");
        const a = parseInt(aS);
        const connections = list.split(",").map(n => parseInt(n));
        nodes.add(a);
        for (const node of connections) {
            nodes.add(node);
            edges.push([a, node]);
        }
    }
    const adjList = new Map<number, Set<number>>([...nodes].map(n => [n, new Set()]));
    for (const edge of edges) {
        const [a, b] = edge;
        adjList.get(a)!.add(b);
        adjList.get(b)!.add(a);
    }
    return {nodes, adjList};

}
type TCoord = [number, number];
const solve = (data: string, [id1, id2, id3]: [TCoord, TCoord, TCoord], searchID: number) => {
    const {nodes, adjList} = parse(data);
    const gridSize = Math.sqrt(nodes.size);
    const available = new Set(nodes);
    const firstCorner = [...nodes].find(n => adjList.get(n)!.size == 2)!
    const grid = Array.from({length: gridSize}).map(_ => Array.from({length: gridSize}).map(__ => -1));
    grid[0][0] = firstCorner;
    available.delete(firstCorner)
    for (let i = 0; i < gridSize; i++) {
        for (let j = 0; j < gridSize; j++) {
            if (i == 0 && j == 0) {
                continue; //corner set first
            }
            const search = [i > 0 ? adjList.get(grid[i - 1][j]) : null, j > 0 ? adjList.get(grid[i][j - 1]) : null].filter(x => x != null).reduce((a, b) => a.intersection(b));
            const next = [...search.intersection(available)].toSorted((a, b) => Math.sign(adjList.get(a)!.size - adjList.get(b)!.size))[0]; //prefer edges over center pieces (first row)
            available.delete(next);
            grid[i][j] = next;
        }
    }
    const center = Math.floor(gridSize / 2);
    console.log("Centerpiece:", grid[center][center]);
    let pos1: TCoord = [-1, -1], pos2: TCoord = [-1, -1], pos3: TCoord = [-1, -1], posSearch: TCoord = [-1, -1];
    for (let i = 0; i < gridSize; i++) {
        for (let j = 0; j < gridSize; j++) {
            switch (grid[i][j]) {
                case 1:
                    pos1 = [i, j];
                    break;
                case 2:
                    pos2 = [i, j];
                    break;
                case 3:
                    pos3 = [i, j];
                    break;
                case searchID:
                    posSearch = [i, j];
                    break;
            }
        }
    }
    const delta = (c1: TCoord, c2: TCoord): TCoord => [c1[0] - c2[0], c1[1] - c2[1]];
    const add = (c1: TCoord, c2: TCoord): TCoord => [c1[0] + c2[0], c1[1] + c2[1]];
    const rotate = (c: TCoord): TCoord => [c[1], gridSize - 1 - c[0]];
    const mirror = (c: TCoord): TCoord => [c[1], c[0]]

    const options = [
        [],
        [mirror],
        [rotate],
        [mirror, rotate],
        [rotate, rotate],
        [mirror, rotate, rotate],
        [rotate, rotate, rotate],
        [mirror, rotate, rotate, rotate]
    ].map(steps => steps.reduce((a, step) => (x => step(a(x))), (x: TCoord) => x))

    const pairs = [
        {d: delta(id1, id2), pos: [pos1, pos2]},
        {d: delta(id1, id3), pos: [pos1, pos3]},
        {d: delta(id2, id3), pos: [pos2, pos3]}
    ];
    const orientation = options.find(f => pairs.every(({pos, d}) => {
        const testD = delta(f(pos[0]), f(pos[1]));
        return testD[0] == d[0] && testD[1] == d[1];
    }))!;
    const offset = delta(id1, orientation(pos1));
    const result = add(orientation(posSearch), offset);
    console.log(`ID ${searchID} at ${result[0]},${result[1]}`)

}
console.log("Advent of Code - 2026 - 6")
console.log("https://adventofcode.com/2026/day/6")
console.time("Example");
console.log("Example")
solve(exampleData, [[11, 20], [10, 22], [12, 20]], 7);
console.timeEnd("Example")
console.time("Stardata");
console.log("Stardata")
solve(starData, [[47, 30], [29, 59], [56, 35]], 2026);
console.timeEnd("Stardata");
