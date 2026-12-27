import test from "node:test";
import assert from "node:assert/strict";
import { careers } from "../lib/careerPaths.ts";
import { desks } from "../app/learn/finance/desks.ts";
import { profiles, comparisonPair } from "../app/learn/roles/profiles.ts";

test("every career has an independent role comparison, task and solution", () => {
  assert.deepEqual(
    Object.keys(profiles).sort(),
    careers.map((c) => c.id).sort(),
  );
  for (const key of [
    "purpose",
    "routine",
    "maths",
    "question",
    "solution",
    "fit",
    "project",
  ]) {
    const cells = Object.values(profiles).map((r) => r[key]);
    assert.ok(
      cells.every((v) => v.length >= 60),
      key,
    );
    assert.equal(new Set(cells).size, careers.length);
  }
});
test("comparison handles direct links, repeats and invalid identifiers", () => {
  for (const c of careers) {
    const [a, b] = comparisonPair(c.id, c.id);
    assert.equal(a, c.id);
    assert.ok(b !== a && Object.hasOwn(profiles, b));
  }
  assert.deepEqual(comparisonPair("law", "software"), ["law", "software"]);
  assert.deepEqual(comparisonPair("constructor", "__proto__"), [
    "banking",
    "markets",
  ]);
});
test("all finance desks include a distinct daily task, maths and answer", () => {
  assert.equal(desks.length, 18);
  for (const field of ["routine", "maths", "walkthrough"]) {
    assert.equal(new Set(desks.map((d) => d[field])).size, desks.length);
    assert.ok(desks.every((d) => d[field].length > 85));
  }
  assert.ok(desks.every((d) => Object.hasOwn(profiles, d.career)));
});
