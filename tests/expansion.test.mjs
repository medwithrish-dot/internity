import assert from "node:assert/strict";
import { test } from "node:test";
import { build, respond, view } from "../lib/assessment.ts";
import { preview } from "../lib/expansion.ts";
import { repairQuestions as repair } from "../lib/exhibits.ts";
import { bank } from "../lib/bank.ts";
import { right } from "../lib/types.ts";
const config = {
  role: 1,
  cat: 0,
  skill: repair[0].skill,
  collection: repair[0].collection,
  mode: "Exam",
  level: -1,
  seconds: 0,
  duration: 600,
  count: 10,
  calculator: true,
};
test("no duplicate references, text or malformed choices", () => {
  const all = bank.concat(preview);
  for (const key of ["id", "text"])
    assert.equal(new Set(all.map((q) => q[key])).size, all.length);
  for (const q of preview) {
    assert.ok(q.why && q.hint && q.ratingReason && right(q, q.key), q.id);
    if (q.choices) {
      assert.equal(
        new Set(q.choices.map((x) => x.trim().toLowerCase())).size,
        q.choices.length,
        q.text,
      );
      assert.ok(
        q.choices.includes(q.key) &&
          q.choices.every((x) => x && x.length <= 100),
        q.text,
      );
    }
  }
});
test("repair brief reconciles to displayed rows", () => {
  const [a, b, c, d, e, f] = repair[0].exhibits.map((t) =>
    t.rows.slice(1).map((row) => row.slice(1).map(Number)),
  );
  const visits = a.map(([n], i) => (n * b[i][0]) / 100);
  const costs = visits.map((n, i) => n * c[i][0]);
  assert.deepEqual(visits, [60, 72, 60]);
  assert.deepEqual(costs, [2520, 2304, 2880]);
  const total = (x) => x.reduce((s, [n]) => s + n, 0);
  assert.deepEqual(
    repair.map((q) => q.key),
    [
      "Dundee",
      "Exeter",
      "Dundee by £" + (costs[2] - costs[0]),
      ((100 * visits.reduce((a, b) => a + b)) / total(a)).toFixed(2) + "%",
      "Insufficient information",
      (150 - total(a) / total(d)).toFixed(2),
      String(Math.ceil(a[2][0] / 110) - 10),
      "£" +
        f.reduce((s, [n, p]) => s + (n * p) / 100, 0).toLocaleString("en-GB"),
      String(total(a) - total(e)),
      "Exeter",
    ],
  );
});
test("collection, deadline, review and assistance boundaries", () => {
  const s = build(config, 9, "x", 10, preview);
  assert.equal(s.deadline, 600010);
  assert.equal(build({ ...config, count: 11 }, 8, "x", 10, preview), null);
  for (const action of ["check", "assist"])
    assert.equal(
      respond(s, { action, i: 0, answer: s.questions[0].key }, 45),
      false,
    );
  assert.doesNotMatch(
    JSON.stringify(view(s, 50)),
    /"(key|why|hint|cells|concept)"/,
  );
  assert.ok(respond(s, { action: "submit" }, 55));
  assert.ok(view(s, 56).questions.every((q) => q.why && q.cells));
  assert.equal(respond(s, { action: "submit" }, 57), false);
});
