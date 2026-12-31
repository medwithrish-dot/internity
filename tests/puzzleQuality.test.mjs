import { test } from "node:test";
import assert from "node:assert/strict";
import { networkPuzzle } from "../lib/networkPuzzles.ts";

const key = (q) => Number(q.choices[q.answer]);
test("The grid always has a legal path for the stated number of restricted squares", () => {
  for (let i = 0; i < 600; i++) {
    const q = networkPuzzle(0, i);
    const target =
      q.skill === "Lattice routes"
        ? 0
        : q.skill === "Single clearance"
          ? 1
          : Number(q.prompt.match(/exactly (\d+)/)[1]);
    function walk(x, y, remaining) {
      if (x > 5 || y > 3 || remaining < 0) return 0;
      if (x === 5 && y === 3) return Number(remaining === 0);
      const left = remaining - Number(q.grid[y][x] === "×");
      return walk(x + 1, y, left) + walk(x, y + 1, left);
    }
    assert.equal(key(q), walk(0, 0, target));
    assert.ok(key(q) > 0);
    assert.ok(q.choices.every((n) => +n >= 0 && +n <= 56));
  }
});

test("Matching keys count distinct advisers, and perimeter keys count only exposed edges", () => {
  for (let i = 0; i < 600; i++) {
    const team = networkPuzzle(6, i);
    const choices = team.grid.map((row) =>
      [...row].flatMap((c, j) => (c === "✓" ? [j] : [])),
    );
    assert.ok(choices.every((row) => row.length >= 2));
    let ways = 0;
    for (const a of choices[0])
      for (const b of choices[1])
        for (const c of choices[2]) if (a !== b && b !== c && a !== c) ways++;
    assert.equal(key(team), ways);
    const plate = networkPuzzle(9, i);
    let edges = 0;
    for (let y = 0; y < 3; y++)
      for (let x = 0; x < 4; x++) {
        if (plate.grid[y][x] !== "■") continue;
        for (const [dy, dx] of [
          [0, 1],
          [0, -1],
          [1, 0],
          [-1, 0],
        ])
          if (plate.grid[y + dy]?.[x + dx] !== "■") edges++;
      }
    assert.equal(key(plate), edges);
    assert.ok(plate.choices.every((n) => +n % 2 === 0));
  }
});

test("Route probability and pairing keys use full link combinations and the requested precision", () => {
  for (let i = 0; i < 600; i++) {
    const q = networkPuzzle(8, i);
    const routes = [];
    for (let j = 1; j <= 3; j++)
      for (let k = 0; k < q.table[1][j] * q.table[2][j]; k++) routes.push(j);
    let different = 0,
      pairs = 0;
    routes.forEach((a, x) =>
      routes.forEach((b, y) => {
        if (a !== b) different++;
        else if (x < y) pairs++;
      }),
    );
    if (q.skill === "Weighted paths") assert.equal(key(q), pairs);
    else {
      assert.equal(
        q.choices[q.answer],
        (different / routes.length ** 2).toFixed(4),
      );
      assert.ok(q.choices.every((v) => /^0\.\d{4}$/.test(v) && +v <= 0.6667));
    }
  }
});
