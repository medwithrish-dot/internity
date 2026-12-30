import test from "node:test";
import assert from "node:assert/strict";
import { careers } from "../lib/careerPaths.ts";
import { financeFinals } from "../lib/financeFinals.ts";
import { calc, fmt, randomFor } from "../lib/mockItemsCore.ts";

const roles = careers
  .filter((c) =>
    [
      "Banking & investing",
      "Consulting & professional services",
      "Risk & insurance",
      "Actuarial specialisms",
    ].includes(c.group),
  )
  .map((c) => c.id);

test("finance stretch pools cover every finance career with distinct methods", () => {
  const methods = new Set();
  assert.ok(roles.length >= 31);
  for (const id of roles) {
    const pool = financeFinals(id, randomFor(id, 1));
    assert.ok(pool.length >= 16, id);
    const skills = pool.map((q) => q[0]);
    assert.equal(new Set(skills).size, skills.length, id);
    skills.forEach((skill) => methods.add(skill));
    assert.deepEqual(financeFinals(id, randomFor(id, 1)), pool);
    assert.deepEqual(
      financeFinals(id, randomFor(id, 2)).map((q) => q[0]),
      skills,
    );
  }
  assert.ok(methods.size >= 68);
  for (const id of ["law", "software", "mechanical", "unknown", "constructor"])
    assert.deepEqual(financeFinals(id, randomFor(id, 1)), []);
});

test("each draw has four distinct choices and legible worked answers", () => {
  for (const id of roles) {
    const rand = randomFor(id, 17);
    for (let x = 4; x <= 9; x++) {
      for (const row of financeFinals(id, () => x)) {
        const q = calc(rand, row);
        assert.equal(new Set(q.choices).size, 4, q.skill);
        assert.equal(q.choices[q.answer], fmt(row[2]));
        assert.ok(q.explanation.endsWith(" = " + fmt(row[2]) + "."), q.skill);
        assert.doesNotMatch(
          q.prompt + q.explanation,
          /NaN|undefined|Infinity|\.\d{7,}/,
        );
        assert.ok(q.prompt.includes("?"), q.skill);
      }
    }
  }
});

test("independently recompute representative cases including threshold crossings", () => {
  for (let x = 4; x <= 9; x++) {
    const answers = new Map(
      roles
        .flatMap((id) => financeFinals(id, () => x))
        .map((q) => [q[0], q[2]]),
    );
    function check(skill, expected) {
      assert.ok(Math.abs(answers.get(skill) - expected) < 1e-8, skill);
    }
    check("Preference conversion", Math.min(45, 50 - x) * 0.6);
    check("Completion accounts", 190 - 32 - x + 5 - 3 - 4);
    check("Break-even merger savings", ((20 + x) * 2 - 40 - 5 + 3) / 0.75);
    check("Cash flow at maturity", ((80 + x) * 0.75 + 8 - 14 - 4) * 12.5 - 65);
    check("Debt service ceiling", (42 + x - 15) / 1.5 / 0.16);
    check("Forward borrowing rate", (100 * (5 + x)) / (90 - x));
    check(
      "Hedged spread",
      [48, 56, 70].reduce(
        (s, p) => s + Math.max(0, p - 50) - Math.max(0, p - 62),
        0,
      ) /
        3 -
        x +
        2,
    );
    check(
      "Cash flow timing",
      100 * ((1 + x / 100) * (1 - (1 + x) / (120 + x)) - 1),
    );
    check("Credibility blend", (600 * (12 * x + 32)) / (100 * x + 400));
    check("Inventory profit elimination", (60 + x) * 1.25 * 0.4 * 0.8 + 20);
    check(
      "Loss utilisation",
      (30 + 2 * x - Math.min(35, 10 + (20 + 2 * x) / 2)) / 4,
    );
    check("Pension commutation", (20 + x) / (1 / 4 + 1 / 15));
    check(
      "Paid development",
      (((180 + 140) / (120 + 80)) * 1.05 - 1) * (100 + 10 * x),
    );
    check(
      "Aggregate recovery limit",
      30 +
        x -
        Math.min(
          17,
          [8 + x, 18, 4].reduce(
            (s, n) => s + Math.max(0, Math.min(10, n - 5)),
            0,
          ),
        ),
    );
    check("Stressed funding", 110 * 1.05 * 1.2 + 12 - (150 + x) * 0.92);
    let balance = -120 - 4 * (20 + x);
    let month = 0;
    while (balance < 0) balance += (++month <= 3 ? 1 : 2) * (20 + x);
    check("Migration break-even", month);
    check("Stratified misstatement", 14 + x * 5 - 6);
    check("Cut-off adjustment", 100 + x - 36 + 21 + 18 - 9);
    check("Sample risk", 100 - 100 * ((100 - x + x * 0.2) / 100) ** 25);
    check("Materiality headroom", (8000 + 1000 * x - 2000) * 0.035 - 210);
    check("Interest restriction", 2 - Math.max(3, 0.3 * (12 + x)) / 4);
    check(
      "Foreign tax credit",
      0.2 * (80 + 2 * x) + 7 - Math.min(7, (20 + x) / 5),
    );
    check(
      "Tax shield timing",
      (50 + x) / 5 - ((50 + x) / 10) * (1 / 1.08 + 1 / 1.08 ** 2),
    );
    check("Disposal and allowances", 85 - 4 - (85 - 4 - 100 + 40 + x) / 4);
  }
});
