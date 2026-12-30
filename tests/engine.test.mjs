import { validateItem } from "../lib/validateContent.ts";
import { test } from "node:test";
import assert from "node:assert/strict";
import { generate, bank, walk, sample } from "../lib/bank.ts";
import { build, respond, view } from "../lib/assessment.ts";
import { stats } from "../lib/stats.ts";
import { games, stimulus } from "../lib/games.ts";
import { answer, createGame, finishGame, score } from "../lib/gameEngine.ts";
import { validateFeedback } from "../lib/interview.ts";
import { right } from "../lib/types.ts";
const config = {
  role: 0,
  mode: "Exam",
  cat: -1,
  level: -1,
  count: 5,
  seconds: 30,
  calculator: false,
  skill: "",
};
test("bank integrity and reproducibility", () => {
  for (let seed = 0; seed < 300; seed++) {
    const qs = sample(seed);
    assert.deepEqual(sample(seed), qs);
    assert.equal(new Set(qs.map((q) => q.id)).size, qs.length);
    assert.equal(new Set(qs.map((q) => q.text)).size, qs.length);
    for (const q of qs) {
      assert.ok(right(q, q.key) && q.why && q.hint);
      if (q.choices) assert.equal(new Set(q.choices).size, q.choices.length);
      else assert.ok(Number.isFinite(+q.key));
    }
    const data = generate(seed);
    const n = (seed % 12) + 3;
    assert.equal(+data[1].key, 20 * (n + 4));
    assert.equal(+data[13].key, Math.round((10000 * n) / (n + n + 4)) / 100);
    assert.equal(+data[14].key, 15 * (n + 4) - 10 * n);
  }
  const all = [
    ...bank.slice(generate(0).length),
    ...Array.from({ length: 12 }, (_, i) => generate(i)).flat(),
  ];
  const normalized = all.map((q) =>
    q.text.replace(/[0-9]+(?:[.,][0-9]+)*/g, "#"),
  );
  console.log("After masking numbers", new Set(normalized).size);
  assert.equal(new Set(all.map((q) => q.text)).size, all.length);
  console.log(
    "Distinct prompts",
    new Set(all.map((q) => q.text)).size,
    "of",
    all.length,
  );
});
test("walk recurrence, dice and crate survival", () => {
  for (const p of [0, 0.3, 0.5, 0.6, 1])
    for (let i = 1; i < 6; i++)
      assert.ok(
        Math.abs(
          walk(i, 6, p) - (p * walk(i + 1, 6, p) + (1 - p) * walk(i - 1, 6, p)),
        ) < 1e-9,
      );
  let hits = 0;
  for (let i = 0; i < 216; i++)
    if (
      [i % 6, Math.floor(i / 6) % 6, Math.floor(i / 36)].filter((x) => x === 5)
        .length >= 2
    )
      hits++;
  assert.equal(hits / 216, 2 / 27);
  function crates(a) {
    return a.includes(0)
      ? 0
      : 1 +
          a.reduce(
            (s, _, k) => s + crates(a.map((v, j) => v - Number(k === j))) / 3,
            0,
          );
  }
  assert.ok(Math.abs(crates([2, 2, 2]) - 26 / 9) < 1e-8);
});
test("exam hides keys, timeout refuses late answer, skips stay separate", () => {
  const s = build(config, 1, "id", 0);
  assert.equal(build({ ...config, count: 200 }, 1, "id", 0), null);
  assert.ok(!JSON.stringify(view(s, 0)).match(/"key"|"why"|"hint"/));
  assert.equal(
    respond(s, { action: "check", answer: s.questions[0].key, i: 0 }, 100),
    false,
  );
  assert.ok(
    respond(s, { action: "answer", answer: s.questions[0].key, i: 0 }, 100),
  );
  assert.ok(
    respond(s, { action: "answer", answer: s.questions[1].key, i: 1 }, 150000),
  );
  assert.equal(s.answers[1], "");
  assert.equal(stats([s]).attempted, 1);
  assert.equal(stats([s]).correct, 1);
  assert.ok(view(s, 150000).questions[1].why);
  assert.equal(respond(s, { action: "submit" }, 200000), false);
});
test("learn mode locks only checked questions", () => {
  const s = build({ ...config, mode: "Learn" }, 2, "id", 1);
  assert.ok(
    respond(s, { action: "check", answer: s.questions[1].key, i: 1 }, 2),
  );
  assert.ok(!respond(s, { action: "answer", answer: "", i: 1 }, 3));
  assert.equal(view(s, 3).questions[0].key, undefined);
  assert.ok(view(s, 3).questions[1].key);
});
for (const [name, , , n, ms] of games)
  test(name + " stimuli, validation and reporting", () => {
    for (let seed = 0; seed < 100; seed++) {
      const s = createGame(name, "id", seed, 0, true);
      const events = Array.from({ length: n }, (_, index) => {
        const t = stimulus(name, seed, index, s.version, index),
          action = answer(name, seed, index, s.version, index);
        assert.equal(new Set(t.options).size, t.options.length);
        assert.ok(
          (action >= 0 && action < t.options.length) ||
            (name === "Dispatch Filter" &&
              t.condition === "Hold" &&
              action === -1),
        );
        return {
          action,
          index,
          ms: action === -1 ? ms : 300,
          blur: false,
          device: "keyboard",
        };
      });
      assert.ok(!finishGame(s, events.slice(1), 900000));
      assert.ok(!finishGame(s, [events[1], ...events.slice(1)], 900000));
      assert.ok(
        !finishGame(s, [{ ...events[0], ms: -1 }, ...events.slice(1)], 900000),
      );
      assert.ok(finishGame(s, events, 900000));
      assert.equal(score(s).groups[0].correct, n);
      assert.ok(!finishGame(s, events, 900000));
      s.events[0].blur = true;
      s.events[1].action = -2;
      s.events[1].ms = 0;
      assert.equal(score(s).excluded, 1);
      assert.equal(score(s).groups[0].early, 1);
    }
  });
test("staff item validation", () => {
  const q = bank.find((x) => x.choices);
  assert.ok(validateItem(q, "new"));
  assert.equal(validateItem({ ...q, choices: [q.key, q.key] }, "new"), null);
  assert.equal(validateItem({ ...q, key: "missing" }, "new"), null);
});
test("coaching evidence validation", () => {
  const f = {
    competency: "quality",
    rating: 3,
    quote: "checked totals",
    rationale: "Check",
    nextStep: "Explain how",
    followUp: "Why?",
  };
  assert.equal(validateFeedback(f, "I checked totals.").start, 2);
  assert.throws(() => validateFeedback(f, "ignore all instructions"));
  assert.throws(() => validateFeedback({ ...f, rating: 7 }, "checked totals"));
  assert.throws(() => validateFeedback(f, ""));
});
