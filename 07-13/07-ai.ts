/*
 * Prompt:
 *  Ignoriere meinen Ansatz, ich finde keine Tripel, also sind es vermutlich größere Kreise, die an einer abgeleiteten Aufhängung hängen oder so.
 *  Neues Konzept: algebraisch aufziehen und als LGS lösen (Diagonalform) (dabei dann Nullzeilen eliminieren (G, H im Beispiel))
 *  Nimm keine Brüche, sondern runde am Ende. Erstelle 07-ai.ts aus template.ts und baue einen LGS-Solver.
 *
 * Modell: Claude Opus 5.5 (claude-opus-5-5)
 * Claude Code: 2.1.337
 */
import {exampleData, starData} from "./07-data";

const EPS = 1e-9;
let debug = true;
// Each sentence becomes one linear equation: sum(coef * pos) = rhs (x and y share the coefficients).
type TEquation = { coef: Map<string, number>, rhs: [number, number] };

const parse = (data: string): TEquation[] => data.split("\n").map(row => {
    const coef = new Map<string, number>();
    const add = (k: string, v: number) => coef.set(k, (coef.get(k) ?? 0) + v);
    let m;
    if ((m = /^(\w+) is at (-?\d+),(-?\d+)$/.exec(row))) {
        add(m[1], 1);
        return {coef, rhs: [+m[2], +m[3]]};
    }
    if ((m = /^(\w+) is ([+-]\d+),([+-]\d+) from (\w+)$/.exec(row))) {
        add(m[1], 1);
        add(m[4], -1);
        return {coef, rhs: [+m[2], +m[3]]};
    }
    if ((m = /^(\w+) is between (\w+) and (\w+)$/.exec(row))) {
        // 2a - b - c = 0: integer coefficients
        add(m[1], 2);
        add(m[2], -1);
        add(m[3], -1);
        return {coef, rhs: [0, 0]};
    }
    throw new Error(`not matched: ${row}`);
});

// Debug output: one column per unknown plus x/y, each at least 4 characters wide.
const formatMatrix = (rows: number[][], header: string[]) => {
    const fmt = (v: number) => String(Math.abs(v) < EPS ? 0 : Number(v.toFixed(2)));
    const widths = header.map((h, c) => Math.max(4, h.length, ...rows.map(r => fmt(r[c]).length)));
    const line = (cells: string[]) => cells.map((s, c) => s.padStart(widths[c])).join(" ");
    return [line(header), ...rows.map(r => line(r.map(fmt)))].join("\n");
};

// Reduced row echelon form; returns every unknown whose value is uniquely determined.
const solveSystem = (equations: TEquation[]) => {
    const names = [...new Set(equations.flatMap(e => [...e.coef.keys()]))];
    const col = new Map(names.map((n, i) => [n, i]));
    const n = names.length;
    // augmented matrix: n coefficient columns + 2 right-hand sides (x, y)
    const rows = equations.map(e => {
        const r = new Array<number>(n + 2).fill(0);
        e.coef.forEach((v, k) => r[col.get(k)!] = v);
        r[n] = e.rhs[0];
        r[n + 1] = e.rhs[1];
        return r;
    });

    const pivotCols: number[] = [];
    let pr = 0;
    for (let c = 0; c < n && pr < rows.length; c++) {
        // partial pivoting: largest absolute value in this column
        let best = pr;
        for (let r = pr + 1; r < rows.length; r++) {
            if (Math.abs(rows[r][c]) > Math.abs(rows[best][c])) best = r;
        }
        if (Math.abs(rows[best][c]) < EPS) continue; // free variable
        [rows[pr], rows[best]] = [rows[best], rows[pr]];
        const p = rows[pr];
        const f = p[c];
        for (let k = c; k < n + 2; k++) p[k] /= f;
        for (let r = 0; r < rows.length; r++) {
            if (r === pr) continue;
            const g = rows[r][c];
            if (Math.abs(g) < EPS) continue;
            const row = rows[r];
            for (let k = c; k < n + 2; k++) row[k] -= g * p[k];
        }
        pivotCols.push(c);
        pr++;
    }

    debug && console.debug(formatMatrix(rows, [...names, "x", "y"]));

    // remaining rows are zero rows: 0 = rhs must hold, otherwise the data contradicts itself
    for (let r = pr; r < rows.length; r++) {
        if (Math.abs(rows[r][n]) > 1e-6 || Math.abs(rows[r][n + 1]) > 1e-6) {
            console.error("Widerspruch in Zeile", r, rows[r][n], rows[r][n + 1]);
        }
    }

    const coords = new Map<string, [number, number]>();
    pivotCols.forEach((c, r) => {
        const row = rows[r];
        // determined iff no free variable remains in the row
        if (row.every((v, k) => k >= n || k === c || Math.abs(v) < EPS)) {
            coords.set(names[c], [Math.round(row[n]), Math.round(row[n + 1])]);
        }
    });
    return {coords, total: n};
};

const solve = (data: string) => {
    const equations = parse(data);
    const {coords, total} = solveSystem(equations);
    console.log(`bestimmt: ${coords.size} von ${total}`);
    for (const key of ["SHOVEL", "X"]) {
        if (coords.has(key)) console.log(`${key} at`, coords.get(key));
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
debug = false;
solve(starData);
console.timeEnd("Stardata");
