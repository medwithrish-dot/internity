import { test } from "node:test";
import assert from "node:assert/strict";
import { fields } from "../app/mocks/paths.ts";
import { interviewSet, interviewPoints } from "../lib/mockInterviews.ts";

test("every role has 100 deterministic interview sets with five distinct questions and worked criteria", () => {
  assert.equal(Object.keys(fields).length, 18);
  for (const role of Object.keys(fields)) {
    const seen = new Set();
    for (let set = 1; set <= 100; set++) {
      const questions = interviewSet(role, set, "Example Firm");
      assert.deepEqual(questions, interviewSet(role, set, "Example Firm"));
      assert.deepEqual(
        questions.map((q) => q.kind),
        ["Motivation", "Behaviour", "Judgement", "Technical", "Commercial"],
      );
      for (const question of questions) {
        assert.equal(question.criteria.length, 4);
        assert.equal(new Set(question.criteria).size, 4);
        assert.ok(question.prompt.endsWith("?"));
        assert.ok(question.followUp.endsWith("?"));
        assert.ok(
          !seen.has(question.prompt),
          role + " set " + set + " duplicate " + question.kind,
        );
        seen.add(question.prompt);
        for (const line of [
          question.prompt,
          question.followUp,
          ...question.criteria,
        ]) {
          assert.ok(line.trim().length > 10);
          assert.doesNotMatch(line, /\b(undefined|NaN|Infinity|null)\b|\$\{/);
        }
      }
      const tech = questions[3];
      assert.match(tech.prompt, /\d/);
      assert.match(tech.criteria[2], /\d/);
    }
    assert.equal(seen.size, 500);
  }
});

test("examples have the right numerical checks for each scenario", () => {
  // First set uses the first numerical family and input 1 in each track.
  const references = {
    banking: "£48m",
    markets: "£10.",
    quant: "−£0.75",
    asset: "1.4%",
    private: "£24m",
    accounting: "£1,000",
    risk: "£10000",
    insurance: "£8000",
    research: "10 times",
    wealth: "£6600",
    software: "525 ms",
    data: "1%",
    ai: "99%",
    product: "1 percentage point",
    security: "99%",
    cloud: "£18.",
    law: "£6k higher",
    engineering: "196 acceptable parts",
  };
  for (const [role, expected] of Object.entries(references)) {
    const technical = interviewSet(role, 1, "Firm")[3];
    assert.ok(
      technical.criteria[2].includes(expected),
      role + ": " + technical.criteria[2],
    );
  }
});

test("law and engineering include five distinct practice cases with worked calculations", () => {
  for (const [role, answers] of [
    ["law", ["£6k higher", "6 hours", "£12.6m", "£1100 remains", "£1450."]],
    [
      "engineering",
      ["196 acceptable parts", "24.15 mm", "13.5 kWh", "40 litres", "13%."],
    ],
  ]) {
    for (const [index, answer] of answers.entries()) {
      const worked = interviewSet(role, index + 1, "Example Firm")[3];
      assert.ok(worked.criteria[2].includes(answer), worked.criteria[2]);
    }
  }
});

test("company names give context without changing any answers or technical figures", () => {
  const one = interviewSet("cloud", 100, "Orbit");
  const two = interviewSet("cloud", 100, "  ");
  assert.match(one[0].prompt, /Orbit/);
  assert.match(two[0].prompt, /the firm/);
  assert.deepEqual(one[3], two[3]);
  assert.deepEqual(
    one.map((q) => q.criteria),
    two.map((q) => q.criteria),
  );
  for (const bad of [0, 101, NaN, 1.5])
    assert.throws(() => interviewSet("risk", bad, "Test"), RangeError);
  assert.throws(() => interviewSet("constructor", 10, "Test"), RangeError);
});

test("only checked criteria count and a five-question interview is worth 100", () => {
  assert.equal(interviewPoints([]), 0);
  assert.equal(
    interviewPoints([
      [true, false, false, true],
      [false, false, true, true],
    ]),
    20,
  );
  assert.equal(
    interviewPoints(Array.from({ length: 5 }, () => Array(4).fill(true))),
    100,
  );
  assert.equal(
    interviewPoints(Array.from({ length: 7 }, () => Array(6).fill(true))),
    100,
  );
});
