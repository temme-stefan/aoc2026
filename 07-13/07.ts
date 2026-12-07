import {exampleData, starData} from "./07-data";

type TCoord = [number, number];
type TGetter = () => TCoord;
const getMap = (data: string) => {
    const coords = new Map<string, TCoord>();
    const dependend: { deps: Set<string>, f: TGetter, key: string }[] = [];


    const map = new Map<string, TGetter[]>();
    const add = (key: string, f: TGetter) => {
        map.set(key, [...(map.get(key) ?? []), f]);
    }
    const getter = (key: string) => coords.get(key);

    for (const row of data.split("\n")) {
        const m = /([A-Z]+) (is|is at|is between) ((\+?-?[0-9]+),(\+?-?[0-9]+) from ([A-Z]+)|(-?[0-9]+),(-?[0-9]+)|([A-Z]+) and ([A-Z]+))/.exec(row);
        if (m) {
            const key = m[1];
            switch (m[2]) {
                case "is": //is from
                    dependend.push({
                        key,
                        deps: new Set([m[6]]), f: () => {
                            const c = coords.get(m[6])!;
                            return [c[0] + parseInt(m[4]), c[1] + parseInt(m[5])];
                        }
                    });
                    dependend.push({
                        key: m[6],
                        deps: new Set([key]), f: () => {
                            const c = coords.get(key)!;
                            return [c[0] - parseInt(m[4]), c[1] - parseInt(m[5])];
                        }
                    });
                    break;
                case "is at":
                    coords.set(key, [parseInt(m[7]), parseInt(m[8])]);
                    break;
                case "is between":

                    dependend.push({
                        key,
                        deps: new Set([m[9], m[10]]),
                        f: () => {
                            const coords1 = coords.get(m[9])!;
                            const coords2 = coords.get(m[10])!;
                            return [(coords1[0] + coords2[0]) / 2, (coords1[1] + coords2[1]) / 2];
                        }
                    });

                    dependend.push({
                        key: m[9],
                        deps: new Set([key, m[10]]),
                        f: () => {
                            const c = coords.get(key)!;
                            const other = coords.get(m[10])!;
                            return [2 * c[0] - other[0], 2 * c[1] - other[1]]
                        }
                    });
                    dependend.push({
                        key: m[10],
                        deps: new Set([key, m[9]]),
                        f: () => {
                            const c = coords.get(key)!;
                            const other = coords.get(m[9])!;
                            return [2 * c[0] - other[0], 2 * c[1] - other[1]]
                        }
                    });
                    break;

            }
        } else {
            throw "not matched"
        }
    }
    const getNext = () => {
        const next = dependend.findIndex(d => d.deps.isSubsetOf(coords))
        if (next < 0) {
            return null;
        }
        return dependend.splice(next, 1)[0];
    }

    let next = getNext();
    while (next) {
        const {key, f} = next;
        const val = f();
        if (coords.has(key)) {
            const check = coords.get(key)!;
            if (check.some((x, i) => val[i] != x)) {
                console.error("verschiedene Werte für", key, val, check);
            }
        }
        coords.set(key, val);
        next = getNext();
    }
    const findTriple = ()=>{
        for (const a of coords.keys()){
            const t = dependend.filter(({key, deps})=>a==key && deps.size == 2)
                .map (d=> [d,dependend.find(d2=>d2.key==[...d.deps][0] && d2.deps.size==1 && d2.deps.has([...d.deps][1]))])
                .filter(pair=>pair[1]!=null);
            if (t.length>0){
                console.log(t);
            }
        }
    }
findTriple()
    let needed = new Set("X");
    let old = needed.size-1;
    while (old != needed.size){
        old=needed.size;
        for( const s of needed){
            dependend.filter(({key})=>key==s)
                .forEach(({deps})=>needed=needed.union((deps)));
        }

    }
    console.log("Bla:", needed.difference(coords).size,coords.size);

    return getter;
}
const solve = (data: string) => {
    const getter = getMap(data);
    const shovel = getter("SHOVEL");
    console.log("SHOVEL at ", shovel);
    const x = getter("X");
    if (x) {
        {
            console.log("X at ", x);
        }
    }
}
console.log("Advent of Code - 2026 - 7")
console.log("https://adventofcode.com/2026/day/7")
console.time("Example");
console.log("Example")
solve(exampleData);
console.timeEnd("Example")
console.time("Stardata");
console.log("Stardata")
solve(starData);
console.timeEnd("Stardata");
