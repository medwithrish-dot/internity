import assert from "node:assert/strict";
import test from "node:test";
import { fields } from "../app/mocks/paths.ts";
import { drillSheet } from "../lib/drills.ts";
import { sheetCount, drillCount, drillSize } from "../lib/drillCount.ts";
import { assessmentSet } from "../lib/mockQuestions.ts";
test("Premium sheets have distinct worked prompts outside the mock collection", () => {
  const seen = new Set(),
    mock = new Set();
  for (const field of Object.keys(fields))
    for (let i = 1; i <= 100; i++)
      for (const q of assessmentSet(field, i)) mock.add(q.prompt);
  for (const field of Object.keys(fields)) {
    assert.throws(() => drillSheet(field, 0));
    for (let i = 1; i <= sheetCount(field); i++) {
      const items = drillSheet(field, i);
      assert.equal(items.length, drillSize);
      assert.equal(new Set(items.map((q) => q.skill)).size, drillSize);
      for (const q of items) {
        assert.ok(!seen.has(q.prompt) && !mock.has(q.prompt), q.prompt);
        seen.add(q.prompt);
        assert.equal(new Set(q.choices).size, 4, q.prompt);
        assert.ok(q.choices[q.answer] && q.explanation.length >= 20, q.prompt);
        assert.doesNotMatch(JSON.stringify(q), /undefined|NaN|Infinity/);
      }
    }
  }
  assert.equal(seen.size, drillCount);
  assert.ok(drillCount >= 4000);
});
