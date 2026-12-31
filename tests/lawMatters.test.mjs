import { test } from "node:test";
import assert from "node:assert/strict";
import { drillSheet } from "../lib/drills.ts";
import { sheetCount } from "../lib/drillCount.ts";
test("A thousand client file exercises cover all 50 matters and 20 skills exactly once per pairing", () => {
  assert.equal(sheetCount("law"), 150);
  const pairs = new Set(),
    answers = new Set();
  for (let i = 51; i <= 150; i++) {
    const qs = drillSheet("law", i);
    assert.deepEqual(qs, drillSheet("law", i));
    assert.equal(new Set(qs.map((q) => q.prompt.split(".")[0])).size, 10);
    for (const q of qs) {
      pairs.add(q.prompt.split(".")[0] + ":" + q.skill);
      answers.add(q.answer);
      if (q.table)
        assert.ok(
          q.table.every(
            (row) => row.length === (q.skill === "Audit trail" ? 3 : 2),
          ),
        );
    }
  }
  assert.equal(pairs.size, 1000);
  assert.equal(answers.size, 4);
  assert.throws(() => drillSheet("law", 151));
});
