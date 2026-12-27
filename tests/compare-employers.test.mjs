import test from "node:test";
import assert from "node:assert/strict";
import { comparison, employer, tradeoffs } from "../lib/compareEmployers.ts";
test("Ratings require evidence, weights affect ranking and removing a decisive factor can change the result", () => {
  const a = { ...employer("A"), scores: [4, 5, 3, 2, 4, 4] },
    b = { ...employer("B"), scores: [4, 2, 3, 4, 4, 4] };
  const w = [1, 1, 1, 1, 1, 1];
  assert.equal(comparison([employer("C"), b, a], w).length, 2);
  assert.equal(comparison([b, a], w)[0].name, "A");
  assert.equal(comparison([a, b], [1, 1, 1, 5, 1, 1])[0].name, "B");
  assert.equal(
    comparison(
      [a, b],
      w.map(() => 0),
    ).length,
    0,
  );
  const t = tradeoffs([a, b], w);
  assert.deepEqual(t.swing, ["Training"]);
  assert.equal(t.minus, "Pay & costs");
  assert.equal(comparison([a], [0, 1, 0, 0, 0, 0])[0].score, 100);
});
