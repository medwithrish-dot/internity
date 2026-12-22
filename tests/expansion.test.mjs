import assert from "node:assert/strict";
import { test } from "node:test";
import { build, respond, view } from "../lib/assessment.ts";
import { preview } from "../lib/expansion.ts";
import { estimates } from "../lib/estimation.ts";
import { sufficiency as evidence } from "../lib/sufficiency.ts";
test("sufficiency includes independent yes and no proofs, counterexamples and empty sets", () => {
  const suff = evidence.filter((q) => q.cat === 0);
  assert.equal(suff.length, 20);
  assert.deepEqual(
    Object.values(Object.groupBy(suff, (q) => q.key)).map((g) => g.length),
    [4, 4, 4, 4, 4],
  );
  assert.deepEqual(
    evidence.slice(20).map((q) => q.key),
    [
      "Must follow",
      "Undetermined",
      "Must follow",
      "Must be false",
      "Undetermined",
      "Must be false",
    ],
  );
});
test("sprint choices, mock durations and legacy timed sessions", () => {
  assert.deepEqual(
    estimates.map((q) => +q.key),
    [
      9.5, 105, 850, 9700, 6, 62, 12, 700, 60, 39000, 26, -0.3, 197, 20, 99,
      250000, 5, 214, 14, 66, 3590, 35, 96, 15,
    ],
  );
  for (const duration of [30, 60, 120]) {
    const s = build(
      { ...config, skill: "Estimation", collection: undefined, duration },
      42,
      "run",
      500,
      preview,
    );
    assert.equal(s.deadline, 500 + 1000 * duration);
    s.mode = "Learn";
    assert.equal(
      respond(s, { action: "check", i: 0, answer: s.questions[0].key }, 501),
      false,
    );
    s.checked = [0];
    assert.equal(view(s, 502).questions[0].key, undefined);
  }
});
import { repairQuestions as repair } from "../lib/exhibits.ts";
import { bank } from "../lib/bank.ts";
import { right } from "../lib/types.ts";
const config = {
  role: 1,
  cat: 0,
  skill: repair[0].skill,
  collection: repair[0].collection,
  mode: "Exam",
  level: -1,
  seconds: 0,
  duration: 600,
  count: 10,
  calculator: true,
};
test("no duplicate references, text or malformed choices", () => {
  const all = bank.concat(preview);
  for (const key of ["id", "text"])
    assert.equal(new Set(all.map((q) => q[key])).size, all.length);
  for (const q of preview) {
    assert.ok(q.why && q.hint && q.ratingReason && right(q, q.key), q.id);
    if (q.choices) {
      assert.equal(
        new Set(q.choices.map((x) => x.trim().toLowerCase())).size,
        q.choices.length,
        q.text,
      );
      assert.ok(
        q.choices.includes(q.key) &&
          q.choices.every((x) => x && x.length <= 100),
        q.text,
      );
    }
  }
});
test("repair brief reconciles to displayed rows", () => {
  const [a, b, c, d, e, f] = repair[0].exhibits.map((t) =>
    t.rows.slice(1).map((row) => row.slice(1).map(Number)),
  );
  const visits = a.map(([n], i) => (n * b[i][0]) / 100);
  const costs = visits.map((n, i) => n * c[i][0]);
  assert.deepEqual(visits, [60, 72, 60]);
  assert.deepEqual(costs, [2520, 2304, 2880]);
  const total = (x) => x.reduce((s, [n]) => s + n, 0);
  assert.deepEqual(
    repair.map((q) => q.key),
    [
      "Dundee",
      "Exeter",
      "Dundee by £" + (costs[2] - costs[0]),
      ((100 * visits.reduce((a, b) => a + b)) / total(a)).toFixed(2) + "%",
      "Insufficient information",
      (150 - total(a) / total(d)).toFixed(2),
      String(Math.ceil(a[2][0] / 110) - 10),
      "£" +
        f.reduce((s, [n, p]) => s + (n * p) / 100, 0).toLocaleString("en-GB"),
      String(total(a) - total(e)),
      "Exeter",
    ],
  );
});
test("collection, deadline, review and assistance boundaries", () => {
  const s = build(config, 9, "x", 10, preview);
  assert.equal(s.deadline, 600010);
  assert.equal(build({ ...config, count: 11 }, 8, "x", 10, preview), null);
  for (const action of ["check", "assist"])
    assert.equal(
      respond(s, { action, i: 0, answer: s.questions[0].key }, 45),
      false,
    );
  assert.doesNotMatch(
    JSON.stringify(view(s, 50)),
    /"(key|why|hint|cells|concept)"/,
  );
  assert.ok(respond(s, { action: "submit" }, 55));
  assert.ok(view(s, 56).questions.every((q) => q.why && q.cells));
  assert.equal(respond(s, { action: "submit" }, 57), false);
});
import { deals, calculate } from "../lib/dealCases.ts";
test("acquisition, fund, lender and warehouse controls", () => {
  const expected = [
    8,
    207,
    12.5,
    2,
    20,
    0.27,
    20,
    7.2,
    1.5,
    "Vale",
    22,
    16.2,
    7.9,
    56.45,
    24,
    7.2,
    2.5,
    29.27,
    14,
    3.25,
    1.5,
    266,
    20.21,
    15,
    37,
    48.72,
    86.67,
    13,
    "Cannot tell",
    "Insufficient data",
    43,
    203.28,
    110,
    0.26,
    20,
    78.42,
    56.5,
    82,
    -0.35,
    "Cannot determine",
    6710,
    97.11,
    "Bath",
    2,
    126,
    6.76,
    369.41,
    41.92,
    "Bath, 24 points",
    110,
    720,
    "Mersey £720k",
    7.73,
    5,
    100,
    270,
    53200,
    "8,000 m²",
    136800,
    "No, the two market values are missing",
  ];
  assert.deepEqual(
    deals.map((q) => q.key),
    expected.map(String),
  );
  for (const q of deals)
    for (const cell of q.cells) {
      const row = q.exhibits[cell.charCodeAt(0) - 65].rows[+cell[1] || 0];
      assert.ok(row[+cell[3] || 0]);
    }
  assert.throws(() => calculate("100/(1-1)"));
  assert.throws(() => calculate("1+2)"));
  assert.equal(calculate("100*((121/100)^(1/2)-1)"), 10);
  for (let seed = 0; seed < 300; seed++) {
    const s = build(
      { ...config, collection: deals[0].collection, count: 30, duration: 1200 },
      seed,
      "id",
      1,
      preview,
    );
    assert.equal(new Set(s.questions.map((q) => q.id)).size, 30);
    assert.equal(s.deadline, 1200001);
  }
});
