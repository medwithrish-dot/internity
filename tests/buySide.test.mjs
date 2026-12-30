import test from "node:test";
import assert from "node:assert/strict";
import { buySideCases } from "../lib/buySide.ts";
import { launchAssessment } from "../lib/launchAssessment.ts";
import { questionKey } from "../lib/questionRotation.ts";

test("Buy-side exhibits and worked answer keys", () => {
  const keys = [
    "300",
    "A £9,000 fall",
    "None",
    "260",
    "Up 20%",
    "£540",
    "2",
    "12, 10, 9",
    "Randomly assign",
    "−£1,400",
    "The new rate is at least 3%",
    "A 10% shortfall",
    "£6m, down £2m",
    "B by £60",
    "10 jobs",
    "£9.125m",
  ];
  assert.equal(buySideCases.length, keys.length);
  buySideCases.forEach((q, i) => {
    assert.ok(q.choices[q.answer].startsWith(keys[i]), q.skill);
    assert.equal(new Set(q.choices).size, 4);
    assert.ok(
      q.table.length >= 3 &&
        q.table.every((row) => row.length === q.table[0].length),
    );
    assert.ok(q.explanation.length > 95);
  });
});
test("Each investment track cycles every case before reuse with the right answer after shuffling", () => {
  for (const [role, focus] of [
    ["asset", ""],
    ["research", ""],
    ["private", ""],
    ["private", "venture"],
  ]) {
    const seen = new Set(),
      history = [];
    for (let i = 0; i < buySideCases.length; i++) {
      const paper = launchAssessment(role, 1, focus, history, 244);
      const cases = paper.filter((q) => q.skill.startsWith("Buy-side"));
      assert.equal(paper.length, 12);
      assert.equal(paper.filter((q) => q.technical).length, 4);
      assert.equal(cases.length, 1);
      const q = cases[0],
        source = buySideCases.find((c) => c.skill === q.skill);
      assert.equal(q.choices[q.answer], source.choices[source.answer]);
      assert.ok(!seen.has(q.skill));
      seen.add(q.skill);
      history.push(...paper.map(questionKey));
    }
  }
  assert.ok(
    !launchAssessment("law", 1, "law", [], 1).some((q) =>
      q.skill.startsWith("Buy-side"),
    ),
  );
});
