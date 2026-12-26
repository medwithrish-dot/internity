import { test } from "node:test";
import assert from "node:assert/strict";
import { bank, exerciseId, sample, promptCount } from "../lib/bank.ts";
import { build, focusSkills, view } from "../lib/assessment.ts";
import { calculations } from "../lib/calculations.ts";
import { matchesPlan, reviewAllowance } from "../lib/plans.ts";
const config = {
  mode: "Exam",
  cat: 0,
  role: 0,
  count: 5,
  seconds: 60,
  skill: "",
  calculator: true,
  level: -1,
};
test("catalogue variants, accepted options and exact manual sets", () => {
  const ids = new Set(bank.map((q) => exerciseId(q.id)));
  assert.equal(ids.size, 840);
  assert.equal(promptCount, 2358);
  for (let i = 0; i < 12; i++) {
    const qs = sample(i);
    assert.deepEqual(new Set(qs.map((q) => exerciseId(q.id))), ids);
    for (const q of qs) {
      assert.ok(q.key.length <= 100);
      if (q.choices) {
        assert.ok(q.choices.includes(q.key));
        assert.ok(q.choices.every((a) => a.length <= 100));
      }
    }
  }
  for (let i = 0; i < bank.length; i += 40) {
    const selection = bank.slice(i, i + 40).map((q) => q.id);
    const session = build(
      { ...config, mode: "Learn", count: selection.length, selection },
      11,
      "id",
      0,
    );
    assert.deepEqual(
      new Set(session.questions.map((q) => q.id)),
      new Set(selection),
    );
    assert.ok(view(session, 0).questions.every((q) => !q.key && !q.why));
  }
  for (const selection of [[], ["unknown"], [bank[0].id, bank[0].id], [null]])
    assert.equal(
      build(
        { ...config, mode: "Learn", count: selection.length, selection },
        0,
        "id",
        0,
      ),
      null,
    );
});
test("alternate draw, missed skills and focus mocks respect the requested category", () => {
  const first = build(config, 3, "first", 0);
  const again = build(config, 3, "next", 0, [], [first]);
  const seen = new Set(first.questions.map((q) => exerciseId(q.id)));
  assert.ok(again.questions.every((q) => !seen.has(exerciseId(q.id))));
  first.questions = [bank[0], bank[1]];
  first.answers = ["99999", ""];
  assert.deepEqual(focusSkills([first]), []);
  first.end = 5;
  assert.deepEqual(focusSkills([first]), [
    { skill: "Proportions", cat: 0, total: 1, misses: 1 },
  ]);
  assert.equal(
    build({ ...config, targeted: true, cat: 3 }, 4, "id", 0, [], [first]),
    null,
  );
  const mock = build({ ...config, targeted: true }, 4, "id", 0, [], [first]);
  assert.ok(
    mock.questions.filter((q) => q.skill === "Proportions").length >= 3,
  );
  assert.ok(mock.questions.every((q) => q.cat === 0));
});
test("cross-check generated answers with enumeration and independent calculations", () => {
  for (let n = 3; n <= 14; n++) {
    const rows = calculations(n);
    const answer = (prefix) =>
      Number(rows.find((r) => r.text.startsWith(prefix)).key);
    const check = (prefix, value) =>
      assert.ok(Math.abs(answer(prefix) - value) < 0.0050001, prefix + " " + n);
    const b = n + 11;
    let sum = 0;
    for (let i = 1; i <= b; i++)
      for (let j = 1; j <= b; j++) sum += Math.max(i, j);
    check("A fair " + b + "-sided die", sum / (b * b));
    let placements = 0;
    for (let i = 0; i < n + 6; i++)
      for (let j = i + 2; j < n + 6; j++) placements++;
    check("A row of", placements);
    const days = Array.from({ length: 80 }, (_, i) => i + 1).filter(
      (day) => day >= n && (day - n) % 7 === 0,
    );
    check("An event repeats", days.length);
    check(
      "A score follows",
      Math.max(
        ...Array.from({ length: 100 }, (_, x) => (6 * n + 14) * x - x * x),
      ),
    );
    check("Four interview scores", 4 * 72 - 68 - 75 - 60 - n);
    check("An average of", ((50 + n) * 40 - 58 + 85) / 40);
    check("A courier rides", 2 / (1 / (2 * (n + 6)) + 1 / (2 * (n + 11))));
  }
});
test("only the advertised monthly GBP plan matches checkout", () => {
  const plan = {
    active: true,
    unit_amount: 799,
    currency: "gbp",
    billing_scheme: "per_unit",
    recurring: { interval: "month", interval_count: 1, usage_type: "licensed" },
  };
  assert.ok(matchesPlan(plan));
  assert.equal(matchesPlan(plan, "max"), false);
  const max = { ...plan, unit_amount: 9000 };
  assert.equal(matchesPlan(max), false);
  assert.ok(matchesPlan(max, "max"));
  assert.equal(matchesPlan({ ...max, currency: "usd" }, "max"), false);
  assert.equal(reviewAllowance(12, true), 60);
  assert.equal(reviewAllowance(12, false), 12);
  assert.equal(reviewAllowance(NaN, true), 0);
  for (const patch of [
    { active: false },
    { unit_amount: 999 },
    { currency: "usd" },
    { billing_scheme: "tiered" },
    { recurring: null },
    { recurring: { ...plan.recurring, interval: "year" } },
    { recurring: { ...plan.recurring, interval_count: 3 } },
    { recurring: { ...plan.recurring, usage_type: "metered" } },
  ])
    assert.equal(matchesPlan({ ...plan, ...patch }), false);
});
