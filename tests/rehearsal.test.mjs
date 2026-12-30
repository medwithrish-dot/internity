import test from "node:test";
import assert from "node:assert/strict";
import { listings, programme } from "../app/learn/sectors/index/catalogue.ts";
import { rehearsal } from "../app/learn/sectors/index/rehearsal.ts";
test("each saved route has a source and a practice task for each listed material", () => {
  for (const employer of Object.values(listings).flat()) {
    assert.ok(employer.tracks.length);
    for (const t of employer.tracks) {
      assert.match(
        programme(t),
        /^https:\/\/app\.the-trackr\.com\/programme\/.+/,
      );
      const tasks = rehearsal(t, "cost control");
      assert.ok(tasks[0]?.length > 50);
      assert.match(tasks[1], /cost control/);
      assert.equal(
        tasks.length,
        2 + (t.needs?.split(" ").length ?? 0) + Number(!!t.test),
      );
    }
  }
});
