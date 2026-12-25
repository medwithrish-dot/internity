import test from "node:test";
import assert from "node:assert/strict";
import { accounts, markets } from "../app/mocks/finance/cases.ts";

export function checkPaper(paper, answers) {
  const seen = new Set();
  assert.equal(answers.length, paper.items.length);
  paper.items.forEach((q, i) => {
    assert.equal(new Set(q.choices).size, q.choices.length);
    assert.ok(!seen.has(q.prompt));
    seen.add(q.prompt);
    assert.ok(q.explanation.length > 35);
    if (q.table)
      assert.ok(q.table.every((row) => row.length === q.table[0].length));
    assert.equal(q.choices[q.answer], answers[i], q.skill);
  });
}
test("Financial statements and valuation bridges", () => {
  checkPaper(accounts, [
    "£" + (((66 - 6) * 8.5 - 120 + 30) / 24).toFixed(2),
    "No change",
    "EV / EBIT",
    "Investors had priced in a 15% decline",
    "£" + ((60 - 48) / (264 - 240)).toFixed(2),
    "£16.2m",
    "£54m",
    Math.round((100 * 90 * 3) / (90 * 11 - 75 * 8)) + "%",
    "Whether collections are slowing",
    "£10m",
    "£2m outflow",
    "Down 2.8%",
  ]);
});
test("Event payoffs and conditional probabilities", () => {
  checkPaper(markets, [
    Math.round((100 * (65 - 36)) / (84 - 36)) + "%",
    "24.8p",
    "£12.20",
    "£28",
    "£7.50",
    "£5",
    "Producer rises, can maker falls",
    "−6 percentage points",
    "£18k",
    "3/5",
    "£45",
    "£48m",
  ]);
});
