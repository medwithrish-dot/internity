import test from "node:test";
import assert from "node:assert/strict";
import { careers, findCareer } from "../lib/careerPaths.ts";
import { planAssessment } from "../lib/planAssessment.ts";

test("each career and company gives a reproducible 20-question paper with worked answers", () => {
  for (const career of careers) {
    for (const company of ["", ...career.firms]) {
      const paper = planAssessment(career, company);
      assert.deepEqual(paper, planAssessment(career, company));
      assert.equal(paper.length, 20);
      assert.equal(new Set(paper.map((q) => q.prompt)).size, 20);
      assert.equal(paper.filter((q) => q.technical).length, 12);
      assert.ok(paper[0].technical);
      if (company) {
        assert.equal(
          paper.filter((q) =>
            q.prompt.startsWith(`Imagine you are on placement at ${company}.`),
          ).length,
          2,
        );
      }
      for (const q of paper) {
        assert.equal(q.choices.length, 4);
        assert.equal(new Set(q.choices).size, 4);
        assert.ok(q.choices[q.answer]);
        assert.ok(q.explanation.length > 20);
        assert.doesNotMatch(
          q.prompt + q.explanation,
          /undefined|NaN|Infinity|\d+\.\d{8,}/,
        );
      }
    }
  }
});

test("specialist cases distinguish paths with a shared library and key the shuffled choices correctly", () => {
  for (const [id, skill, calculate] of [
    ["audit", "Sample projection", ([, error]) => error * 20],
    [
      "accounting",
      "Bank reconciliation",
      ([balance, deposits, payments]) => balance + deposits - payments,
    ],
    ["insurance", "Policy limit", ([, cap, loss]) => loss - cap],
    [
      "actuarial",
      "Survival probability",
      ([first, second]) => (first * second) / 100,
    ],
    [
      "consulting",
      "Market sizing",
      ([homes, share, count, price]) =>
        (homes * share * count * price) / 100000,
    ],
    [
      "tech-consulting",
      "Migration cost",
      ([months, old, current, setup]) => months * (old + current) + setup,
    ],
    [
      "corporate-banking",
      "Facility headroom",
      ([limit, drawn, guarantees]) => limit - drawn - guarantees,
    ],
    [
      "deals",
      "Normalised earnings",
      ([ebitda, cost, gain]) => ebitda + cost - gain,
    ],
    [
      "fintech",
      "Payment acceptance",
      ([accepted]) => accepted + (100 - accepted) / 2,
    ],
    [
      "tax",
      "Taxable profit",
      ([profit, costs, allowance]) => profit + costs - allowance,
    ],
  ]) {
    const career = findCareer(id);
    for (const company of career.firms) {
      const q = planAssessment(career, company)[0];
      assert.equal(q.skill, skill);
      const values = q.prompt.match(/\d+/g).map(Number);
      assert.equal(Number(q.choices[q.answer]), calculate(values), q.prompt);
    }
  }
});
