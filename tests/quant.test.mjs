import assert from "node:assert/strict";
import test from "node:test";
import { generate, modes, isMode } from "../app/games/markets/quant/engine.ts";
function random(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}
test("Drill ids and timed boundaries", () => {
  assert.deepEqual(
    Object.values(modes).map((v) => [v.count, v.seconds, v.perItem]),
    [
      [30, 90, true],
      [15, 90, true],
      [80, 480, false],
      [15, 1500, false],
    ],
  );
  assert.equal(isMode("constructor"), false);
  assert.equal(isMode("odds"), true);
});
for (const mode of Object.keys(modes))
  test(
    mode + " has distinct tasks, valid answers and a full explanation",
    () => {
      const draw = random(912);
      assert.equal(generate(mode, true, draw).length, 5);
      for (let i = 0; i < 100; i++) {
        const set = generate(mode, false, draw);
        assert.equal(set.length, modes[mode].count);
        assert.equal(
          new Set(set.map((q) => q.question + JSON.stringify(q.rows))).size,
          set.length,
        );
        for (const q of set) {
          assert.ok(q.work.length > 10 && !q.work.includes("undefined"));
          if (mode === "likelihood") {
            assert.equal(q.rows.length, 3);
            const scores = q.rows.map(([a, b]) => {
              const p = a / b;
              return q.question.includes("avoids")
                ? 1 - p
                : q.question.includes("both")
                  ? p * p
                  : q.question.includes("at least")
                    ? p + p - p * p
                    : q.question.includes("exactly")
                      ? 2 * p * (1 - p)
                      : p;
            });
            assert.equal(new Set(scores).size, 3);
            assert.equal(
              q.answer,
              [0, 1, 2]
                .sort((a, b) => scores[b] - scores[a])
                .map((i) => "ABC"[i])
                .join(" → "),
            );
          } else {
            assert.equal(q.choices.length, 4);
            assert.equal(new Set(q.choices).size, 4);
            assert.equal(q.choices.includes(q.answer), true);
            if (mode === "odds") {
              const values = q.choices.map((x) => {
                const [n, d] = x.split("/").map(Number);
                return n / d;
              });
              assert.ok(values.every((x) => x > 0 && x < 1));
              assert.equal(new Set(values).size, 4);
            } else assert.ok(Number.isFinite(Number(q.answer)));
            if (mode === "sequences") assert.equal(q.series.length, 6);
          }
        }
      }
    },
  );
