import { test } from "node:test";
import assert from "node:assert/strict";
import { approved, planChanges, reviewSlug } from "../lib/revisions.ts";
import { importPlan, jsonSample, csvSample } from "../lib/importContent.ts";
import { bank, mergeBank, sample } from "../lib/bank.ts";
import { evidence } from "../lib/evidence.ts";
import { repairQuestions } from "../lib/exhibits.ts";
test("bulk release, difficulty change and restore preserve past grading", () => {
  const batch = repairQuestions.slice(2, 4);
  const changes = (revision, restore) =>
    batch.map((q) => ({ slug: reviewSlug(q), revision, restore }));
  const first = planChanges(batch, [], changes(1), -1, "Reviewed", "published");
  const previous = approved(first).questions;
  const next = planChanges(
    batch,
    first,
    changes(2),
    1,
    "Two direct steps",
    "published",
  );
  assert.equal(approved([...first, ...next]).questions[0].level, 1);
  assert.equal(previous[0].level, 2);
  assert.equal(
    planChanges(batch, first, changes(1), 1, "stale", "published"),
    null,
  );
  assert.equal(planChanges(batch, first, changes(2), 1, "", "published"), null);
  const undo = planChanges(
    batch,
    [...next, ...first],
    changes(3, 1),
    -1,
    "Reverse",
    "published",
  );
  assert.equal(approved([...first, ...next, ...undo]).questions[0].level, 2);
  const seed = sample(5);
  const merged = mergeBank(seed, [{ ...bank[0], level: 2 }]);
  assert.equal(merged.length, seed.length);
  assert.deepEqual(merged[0], {
    ...seed[0],
    level: 2,
    edition: undefined,
    ratingReason: undefined,
  });
});
test("templates validate, repeat safely, reject malformed evidence", () => {
  for (const sample of [jsonSample, csvSample]) {
    const plan = importPlan(sample, []);
    assert.deepEqual(plan.errors, []);
    assert.equal(plan.entries.length, 1);
    assert.equal(importPlan(sample, plan.entries).skipped, 1);
  }
  assert.equal(importPlan(jsonSample.replace("A1", "A9"), []).errors.length, 1);
  assert.equal(
    importPlan(csvSample.replace("£8;£20", "£8;£8"), []).errors.length,
    1,
  );
});
test("report first attempts separately from retries, skips and hints", () => {
  const q = repairQuestions[0];
  const attempt = (a, start, assisted = []) => ({
    owner: "private",
    payload: {
      mode: "Learn",
      start,
      end: start + 2,
      answers: [a],
      questions: [q],
      assisted,
    },
  });
  const stats = evidence([
    attempt(q.key, 3),
    attempt("York", 1),
    attempt("", 2),
    attempt(q.key, 4, [0]),
  ]);
  assert.equal(stats.length, 2);
  assert.equal(stats[0].first, 0);
  assert.equal(stats[0].learners, 1);
  assert.equal(stats[0].attempts, 2);
  assert.equal(stats[0].skips, 1);
  assert.equal(stats[1].first, 1);
  assert.ok(!JSON.stringify(stats).includes("private"));
});
