import test from "node:test";
import assert from "node:assert/strict";
import { accounts, markets } from "../app/mocks/finance/cases.ts";
import { reasoning } from "../app/mocks/finance/reasoning.ts";
import { critical } from "../app/mocks/finance/critical.ts";
test("Conclusions, evidence and visual sequences", () => {
  checkPaper(critical, [
    "Does not necessarily follow",
    "Follows",
    "Follows",
    "Does not necessarily follow",
    "Strong argument",
    "Weak argument",
    "Strong argument",
    "Required",
    "Not required",
    "The pilot decline was 4 percentage points larger",
    "B",
    "D",
  ]);
  for (const q of critical.items.filter((q) => q.pattern)) {
    const { frames, candidates } = q.pattern;
    assert.equal(new Set(candidates).size, 4);
    for (const frame of [...frames, ...candidates]) {
      assert.equal(frame.length, 9);
      assert.match(frame, /▲/);
      assert.match(frame, /[●○]/);
    }
  }
});
test("Logic, conditional probability and ledger results", () => {
  checkPaper(reasoning, [
    "Bea",
    "1/3",
    "15 kg",
    "5/13",
    "+1.00",
    "Cal",
    "20",
    "5/12",
    "2.7",
    "324",
    "1",
    "£18",
  ]);
});
test("Skyline clues identify a single grid", () => {
  function orders(values) {
    if (!values.length) return [[]];
    return values.flatMap((v) =>
      orders(values.filter((x) => x !== v)).map((row) => [v, ...row]),
    );
  }
  const clues = reasoning.items.find((q) => q.skill === "Skyline grid").table;
  const visible = (row) =>
    row.filter((value, i) => value > Math.max(0, ...row.slice(0, i))).length;
  const rows = orders([1, 2, 3, 4]);
  const matches = [];
  function search(grid) {
    if (grid.length === 4) {
      if (
        grid[0].every(
          (_, i) => visible(grid.map((row) => row[i])) === +clues[0][i + 1],
        )
      )
        matches.push([grid[0][3], grid[1][2], grid[3][1]].join(""));
      return;
    }
    for (const row of rows)
      if (
        visible(row) === +clues[grid.length + 1][0] &&
        grid.every((prev) => row.every((val, j) => prev[j] !== val))
      )
        search([...grid, row]);
  }
  search([]);
  assert.deepEqual(matches, ["324"]);
});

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
