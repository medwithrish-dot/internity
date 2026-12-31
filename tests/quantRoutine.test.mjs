import { test } from "node:test";
import assert from "node:assert/strict";
import { methods, assessQuote } from "../app/learn/quant/drills.ts";

test("Daily quant answers match independent calculations", () => {
  const answers = methods.map((m) => m.problems.map((p) => p[1]));
  const outcomes = [2, 5, 11];
  const value =
    outcomes
      .flatMap((a) => outcomes.map((b) => (a < 5 ? b - 1 : a)))
      .reduce((a, b) => a + b) / 9;
  assert.deepEqual(answers[0], [value, (15 - 8) / 2, 12 * (1 - 1 / 8)]);
  const paths = ["RRRB", "RBBB"]
    .flatMap((t) =>
      [...t].flatMap((c, i) => [...t].map((d, j) => (j !== i ? c + d : ""))),
    )
    .filter((p) => p[0] === "R");
  assert.deepEqual(answers[1], [
    (100 * paths.filter((p) => p === "RR").length) / paths.length,
    (100 * 4) / (4 + 6),
    Math.round((1000 * 36) / 37) / 10,
  ]);
  assert.deepEqual(answers[2], [(7 * 4) / 7, 10 / 10, 15 / 4]);
  const middle = [];
  for (let a = 1; a <= 7; a++)
    for (let b = a + 1; b <= 7; b++)
      for (let c = b + 1; c <= 7; c++) middle.push(b);
  assert.deepEqual(answers[3], [
    (100 - 10) / 2,
    Math.round(1000 / 3) / 10,
    middle.reduce((a, b) => a + b) / middle.length,
  ]);
  assert.equal(
    new Set(methods.flatMap((m) => m.problems.map((p) => p[0]))).size,
    12,
  );
});

test("A quote checks both sides at the full order size and rejects invalid inputs", () => {
  for (let n = 1; n <= 3; n++) {
    const payouts = Array.from({ length: 4 }, (_, i) => (i < n ? 16 : 4));
    const mean = payouts.reduce((a, b) => a + b) / 4;
    for (let bid = 0; bid < 20; bid++)
      for (let ask = bid + 1; ask <= 20; ask++) {
        const loss = Math.max(
          0,
          ...payouts.flatMap((x) => [(bid - x) * 4, (x - ask) * 4]),
        );
        assert.deepEqual(assessQuote(bid, ask, 4, n), {
          fair: mean,
          spread: ask - bid,
          buy: mean - bid,
          sell: ask - mean,
          loss,
        });
      }
  }
  for (const [bid, ask, size] of [
    [7, 7, 1],
    [8, 6, 1],
    [0, 21, 4],
    [1, 4, 0],
    [1, 4, 101],
    [1.5, 5, 2],
    [NaN, 6, 7],
  ])
    assert.equal(assessQuote(bid, ask, size, 1), null);
});
