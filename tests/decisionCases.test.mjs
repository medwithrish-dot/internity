import assert from "node:assert/strict";
import test from "node:test";
import { caseSheet } from "../lib/casePuzzles.ts";
import { availableCount } from "../lib/drillCount.ts";
test("decision sets include 50 objectives, feasible hearings and independently counted grid paths", () => {
  const skills = new Set();
  for (let i = 0; i < 125; i++) {
    const paper = caseSheet(i);
    for (const q of paper) skills.add(q.skill);
    const witness = paper.find((q) => q.prompt.startsWith("Five witnesses"));
    assert.doesNotMatch(witness.explanation, /orders are \./);
    const q = paper.find((q) => q.lattice);
    const [a, b, x, y] = q.lattice;
    function paths(u, v) {
      let result = 1;
      for (let j = 1; j <= v; j++) result = (result * (j + u)) / j;
      return result;
    }
    const all = paths(a, b),
      through = paths(x, y) * paths(a - x, b - y),
      west = paths(x - 1, y) * paths(a - x, b - y);
    assert.equal(
      Number(q.choices[q.answer]),
      [all - through, through, west, all - west, paths(x, y)][(i + 8) % 5],
    );
  }
  assert.equal(skills.size, 50);
  assert.equal(availableCount, 10130);
});
