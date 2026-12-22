import { test } from "node:test";
import assert from "node:assert/strict";
import { finance } from "../lib/finance.ts";
import { build, respond, view } from "../lib/assessment.ts";
test("ten technical sets, distinct wording and independently calculated controls", () => {
  assert.equal(finance.length, 200);
  assert.equal(
    new Set(finance.map((q) => q.text.toLowerCase().replace(/[\d.,]+/g, "#")))
      .size,
    200,
  );
  for (const skill of new Set(finance.map((q) => q.skill))) {
    const s = build(
      {
        count: 20,
        level: -1,
        skill,
        cat: 7,
        role: 1,
        mode: "Exam",
        seconds: 60,
        calculator: true,
      },
      5,
      "x",
      0,
      finance,
    );
    assert.ok(
      s.questions.every(
        (q) =>
          q.unit && Number.isFinite(+q.key) && q.level < 3 && q.ratingReason,
      ),
    );
    assert.doesNotMatch(JSON.stringify(view(s, 1)), /"(key|why|concept|hint)"/);
    for (const [i, q] of s.questions.entries())
      assert.ok(respond(s, { action: "answer", i, answer: q.key }, 5));
  }
  const controls = {
    "operating-3": 100 / 3,
    "operating-7": 65,
    "operating-19": 37.5,
    "cash-3": 870,
    "cash-14": 50,
    "cash-15": 49,
    "balance-5": 18,
    "balance-8": 34,
    "balance-16": -5,
    "bridge-4": 341,
    "bridge-13": 425,
    "bridge-15": 662,
    "multiples-7": 253,
    "multiples-10": 350,
    "multiples-19": 200,
    "dcf-3": 400 / 121,
    "dcf-7": 240.33,
    "dcf-17": 68.04,
    "capital-4": 9.05,
    "capital-9": 1.32,
    "capital-17": 4.64,
    "buyouts-2": 130,
    "buyouts-5": 176.78,
    "buyouts-20": 2,
    "mergers-3": 0.625,
    "mergers-8": 10,
    "mergers-19": 48,
    "issuance-7": 7.4,
    "issuance-8": 1,
    "issuance-12": 50,
  };
  for (const [ref, n] of Object.entries(controls))
    assert.equal(
      +finance.find((q) => q.id === "fin-" + ref).key,
      +n.toFixed(2),
      ref,
    );
});
