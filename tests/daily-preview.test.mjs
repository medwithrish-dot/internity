import { test } from "node:test";
import assert from "node:assert/strict";
import { bank } from "../lib/bank.ts";
import { dailyPreview } from "../lib/dailyPreview.ts";

test("daily library rotates seven distinct exercises in four bands", () => {
  const day = 20000;
  const daily = dailyPreview(bank, day);
  assert.deepEqual(daily, dailyPreview(bank, day));
  assert.notDeepEqual(daily, dailyPreview(bank, day + 1));
  assert.deepEqual(
    daily.map((q) => q.level),
    [0, 0, 1, 1, 2, 2, 3],
  );
  for (const cat of new Set(bank.map((q) => q.cat))) {
    const pool = bank.filter((q) => q.cat === cat);
    const selected = dailyPreview(pool, day);
    assert.equal(new Set(selected.map((q) => q.id)).size, 7);
    assert.equal(dailyPreview(pool.slice(0, 3), day).length, 3);
  }
  assert.deepEqual(dailyPreview([], day), []);
});
