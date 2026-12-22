import assert from "node:assert/strict";
import { test } from "node:test";
import { grids, solutions, fixture, matches } from "../lib/logic.ts";
import { describeGrid, right } from "../lib/types.ts";
import { build, respond, view } from "../lib/assessment.ts";
test("every timetable solves independently, with different clue structures", () => {
  const patterns = new Set();
  for (const { q, rules } of grids) {
    const { slots, groups } = q.grid,
      n = slots.length;
    assert.deepEqual(solutions(q.grid, rules), [q.key], q.id);
    const positions = groups.flatMap((row, g) =>
      row.map((_, i) => q.key.slice(g * n, g * n + n).indexOf(String(i + 1))),
    );
    for (const r of rules)
      assert.ok(matches(r, positions[r[0]], positions[r[1]]));
    patterns.add(
      rules
        .map(([a, b, op, x, y]) =>
          [
            Math.floor(a / n),
            positions[a],
            Math.floor(b / n),
            positions[b],
            op,
            x,
            y,
          ].join(),
        )
        .sort()
        .join("/"),
    );
  }
  assert.equal(patterns.size, grids.length);
});
test("starter solution, ambiguity and contradiction", () => {
  const { q, rules } = fixture;
  assert.equal(
    describeGrid(q.grid, q.key),
    "Monday · Cleo, Oak / Tuesday · Asha, Elm / Wednesday · Ben, Pine",
  );
  assert.deepEqual(solutions(q.grid, [...rules, [0, 0, "at", 0, 0]]), []);
  assert.equal(solutions(q.grid, []).length, 2);
});
test("mark only the complete, valid final timetable", () => {
  const s = build(
    {
      count: 1,
      mode: "Learn",
      cat: 5,
      role: 1,
      level: 0,
      seconds: 0,
      calculator: false,
      skill: "Logic grids",
    },
    1,
    "test",
    0,
    [fixture.q],
  );
  assert.equal(view(s, 2).questions[0].key, undefined);
  for (const answer of ["111111", "1123", "0", "2132130"])
    assert.equal(respond(s, { action: "answer", answer, i: 0 }, 3), false);
  assert.ok(respond(s, { action: "check", answer: fixture.q.key, i: 0 }, 4));
  assert.ok(right(s.questions[0], s.answers[0]));
});
