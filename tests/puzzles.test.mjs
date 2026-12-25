import assert from "node:assert/strict";
import { test } from "node:test";
import {
  makeTarget,
  makeYard,
  transfer,
  combine,
  show,
  token,
  codes,
  matches,
  codePoints,
  cargoPoints,
} from "../app/games/markets/puzzles/logic.ts";

test("Cargo Shift has legal shortest routes and enforces height", () => {
  const yard = ["12", "345", ""];
  assert.equal(transfer(yard, 0, 1), null);
  assert.equal(transfer(yard, 2, 0), null);
  assert.deepEqual(transfer(yard, 0, 2), ["1", "345", "2"]);
  assert.deepEqual(yard, ["12", "345", ""]);
  for (const [i, n] of [2, 5, 5, 11, 14].entries()) {
    const { start, goal, route } = makeYard(i);
    assert.equal(route.length, n);
    assert.deepEqual(
      route.reduce((y, [a, b]) => transfer(y, a, b), start),
      goal,
    );
    assert.equal(cargoPoints(n, n), 20);
    assert.equal(cargoPoints(n + 3, n), 14);
  }
});
test("Number Forge uses all four operands and maintains exact fractions", () => {
  for (let i = 0; i < 5; i++)
    for (let j = 0; j < 3; j++) {
      const { numbers, goal, solution } = makeTarget(i, j);
      assert.equal(numbers.length, 4);
      assert.deepEqual(
        solution.work.match(/\d+/g).map(Number).sort(),
        numbers.sort(),
      );
      assert.equal(solution.n, goal);
      assert.equal(solution.d, 1);
    }
  const t = combine(token(8), "÷", token(3));
  assert.equal(show(t), "8/3");
  assert.equal(show(combine(token(8), "÷", combine(token(3), "−", t))), "24");
  assert.equal(combine(token(2), "÷", token(0)), null);
});
test("Signal Code clues have exactly one perfect match for each code", () => {
  assert.equal(codes.length, 27);
  for (const target of codes) {
    const counts = [0, 0, 0, 0];
    for (const guess of codes) counts[matches(target, guess)]++;
    assert.deepEqual(counts, [8, 12, 6, 1]);
  }
  assert.deepEqual([1, 3, 4, 5, 6, 7].map(codePoints), [20, 20, 17, 14, 11, 0]);
});
