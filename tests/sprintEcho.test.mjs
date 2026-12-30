import test from "node:test";
import assert from "node:assert/strict";
import { stimulus } from "../lib/games.ts";
import { sprintPoints } from "../lib/sprint.ts";
import {
  reviewRun,
  finishGame,
  score,
  createGame,
  solution,
} from "../lib/gameEngine.ts";

test("true and false sprint items stay in range and round roots to tenths", () => {
  const ops = new Set();
  for (let seed = 0; seed < 300; seed++)
    for (let i = 0; i < 24; i++) {
      const q = stimulus("Effort Sprint", seed, i, 3),
        [a, b, c] = q.label.match(/\d+(?:\.\d+)?/g).map(Number);
      const expected = {
        Addition: a + b,
        Subtraction: a - b,
        Squares: a * a,
        "Square roots": Math.round(Math.sqrt(a) * 10) / 10,
        Division: a / b,
        Multiplication: a * b,
      }[q.condition];
      assert.equal(q.maths.answer, Number((c ?? b) !== expected), q.label);
      ops.add(q.condition);
      assert.ok(expected >= 0 && expected <= 625 && a <= 625);
      if (["Addition", "Subtraction"].includes(q.condition))
        assert.ok(a <= 200 && expected <= 200);
    }
  assert.equal(ops.size, 6);
  assert.ok(sprintPoints(1000, 1) > sprintPoints(2500, 0.22));
  assert.equal(sprintPoints(3500, 1), 0);
});
test("echo length follows correct responses, including saved event replay", () => {
  const game = "Code Echo",
    session = createGame(game, "test", 21, 0, true),
    rows = [];
  for (let i = 0; i < 12; i++) {
    const q = stimulus(game, 21, i, 3, i > 4 ? i - 1 : i);
    assert.equal(q.options.includes(q.preview.join(" ")), false);
    assert.equal(new Set(q.options).size, 3);
    rows.push({
      index: i,
      ms: 450,
      device: "keyboard",
      blur: false,
      action: (solution(game, q).index + Number(i === 4)) % 3,
    });
  }
  assert.equal(finishGame(session, rows, 300000), true);
  assert.equal(score(session).groups[0].correct, 11);
  assert.deepEqual(
    reviewRun(game, 21, rows, 3).map((x) => x.item.preview.length),
    [3, 4, 5, 6, 7, 7, 8, 9, 10, 11, 12, 13],
  );
});
