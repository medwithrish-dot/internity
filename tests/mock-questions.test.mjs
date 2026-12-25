import assert from "node:assert/strict";
import test from "node:test";
import { assessmentSet } from "../lib/mockQuestions.ts";
import { randomFor } from "../lib/mockItemsCore.ts";
import { financeCases } from "../lib/mockItemsFinance.ts";
import { techCases } from "../lib/mockItemsTech.ts";
import { extensions } from "../lib/mockExtensions.ts";

const finance =
  "banking markets quant asset private accounting risk insurance research wealth".split(
    " ",
  );
const tech = "software data ai product security cloud".split(" ");

function tableResult({ skill, table }) {
  assert.deepEqual(
    table.map((row) => row.length),
    [3, 3, 3],
  );
  assert.deepEqual(table[0].slice(1), ["Assigned", "Completed"]);
  const [, [, assigned, completed], [, remote, done]] = table.map((row) =>
    row.map(Number),
  );
  assert.ok(assigned >= completed && remote >= done);
  return {
    "Completion rates": (100 * completed) / assigned,
    "Remaining volumes": assigned + remote - completed - done,
    "Target gap": remote * 0.9 - done,
    "Rate comparison": Math.abs(
      (100 * completed) / assigned - (100 * done) / remote,
    ),
    "Weighted totals": 3 * completed + 2 * done,
  }[skill];
}

for (const role of [...finance, ...tech])
  test(role + " generates 100 stable, mixed forms", () => {
    const positions = [0, 0, 0, 0];
    const fingerprints = new Set();
    const kinds = new Set();
    let previous = new Set();
    let priorPrompts = new Set();
    const block = new Set();
    for (let set = 1; set <= 100; set++) {
      const form = assessmentSet(role, set);
      assert.deepEqual(form, assessmentSet(role, set));
      assert.equal(form.length, 12);
      fingerprints.add(
        form
          .map((x) => x.prompt)
          .sort()
          .join("|"),
      );
      assert.equal(new Set(form.map((x) => x.prompt)).size, 12);
      assert.ok(form.every((q) => !priorPrompts.has(q.prompt)));
      priorPrompts = new Set(form.map((q) => q.prompt));
      const random = randomFor(role, set);
      const expected = [
        ...(tech.includes(role) ? techCases : financeCases)(role, random),
        ...extensions(role, random),
      ];
      const roleItems = new Set();
      for (const q of form) {
        assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 4);
        positions[q.answer]++;
        assert.equal(q.choices.length, 4);
        assert.equal(new Set(q.choices.map((v) => v.trim())).size, 4);
        const correct = q.choices[q.answer];
        assert.ok(
          q.skill.length > 2 &&
            q.prompt.length >= 20 &&
            q.explanation.length >= 20 &&
            q.choices.every((v) => typeof v === "string" && v.length),
        );
        assert.doesNotMatch(
          JSON.stringify(q),
          /undefined|NaN|Infinity|\[object Object\]|�/,
        );
        const item = expected.find(
          ([skill, prompt]) => skill === q.skill && prompt === q.prompt,
        );
        if (item) {
          roleItems.add(q.skill);
          kinds.add(q.skill);
          assert.ok(Math.abs(item[2] - Number(correct)) <= 0.000051);
        }
        if (Number.isFinite(Number(correct)))
          assert.ok(q.explanation.endsWith(" = " + correct + "."));
        if (q.table) assert.equal(Number(correct), tableResult(q));
        if (q.skill === "Deductive logic") {
          const order = q.explanation
            .split("Order: ")[1]
            .slice(0, -1)
            .split(" → ");
          const ordinal = q.prompt.split(" ").at(-1);
          assert.equal(
            order[["first?", "second?", "third?", "fourth?"].indexOf(ordinal)],
            correct,
          );
        }
      }
      assert.equal(roleItems.size, 4);
      for (const skill of roleItems) {
        assert.ok(
          !previous.has(skill),
          role + " " + set + " repeated " + skill,
        );
        block.add(skill);
      }
      previous = roleItems;
      if (set % 3 === 0) {
        assert.equal(block.size, 12);
        block.clear();
      }
      for (const skill of [
        "Deductive logic",
        "Inductive logic",
        "Communication",
        "Workplace judgement",
      ])
        assert.ok(form.some((q) => q.skill === skill));
      assert.equal(form.filter((q) => q.table).length, 1);
    }
    assert.equal(fingerprints.size, 100);
    assert.equal(kinds.size, 12);
    assert.ok(
      positions.every((n) => n >= 240 && n <= 360),
      JSON.stringify(positions),
    );
  });
test("role and set limits", () => {
  for (const role of ["missing", "constructor", "__proto__", ""])
    assert.throws(() => assessmentSet(role, 1), RangeError);
  for (const set of [-1, 0, 101, 1.5, NaN, Infinity, "1"])
    assert.throws(() => assessmentSet("data", set), RangeError);
});
