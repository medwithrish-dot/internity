import { test } from "node:test";
import assert from "node:assert/strict";
import { concepts } from "../lib/concepts.ts";
import {
  lookup,
  trace,
  fit,
  compound,
  perpetuity,
  technical,
} from "../lib/study.ts";
import { bank } from "../lib/studio.ts";
import { preview } from "../lib/expansion.ts";
test("concept searches, links and interview references resolve", () => {
  assert.equal(concepts.length, 100);
  assert.equal(new Set(concepts.map((c) => c.field)).size, 10);
  assert.deepEqual(
    lookup(concepts, "gamma").map((c) => c.id),
    ["delta", "gamma-dist"],
  );
  assert.deepEqual(
    lookup(concepts, "beta").map((c) => c.id),
    ["beta", "regression"],
  );
  for (const [term, id] of [
    ["ebidta", "ebitda"],
    ["EBITDA", "ebitda"],
    ["R2", "r2"],
    ["R squared", "r2"],
    ["R²", "r2"],
    ["internal rate of return", "irr"],
  ])
    assert.equal(lookup(concepts, term)[0].id, id);
  const ids = new Set(concepts.map((c) => c.id));
  assert.equal(ids.size, concepts.length);
  for (const c of concepts) {
    assert.ok(
      c.title && c.body && c.more && c.prompt && c.answer && c.probe,
      c.id,
    );
    for (const id of c.links) assert.ok(ids.has(id), id);
  }
  for (const q of preview) if (q.concept) assert.ok(ids.has(q.concept), q.id);
  const all = bank.concat(technical(concepts));
  for (const prop of ["id", "prompt"])
    assert.equal(new Set(all.map((q) => q[prop])).size, all.length);
});
test("finance and statistics examples reconcile", () => {
  assert.equal(70 + 12 + 3, 85);
  assert.equal(+compound(100, 121, 2).toFixed(4), 10);
  assert.equal(+compound(1, 2, 4).toFixed(2), 18.92);
  assert.equal(+compound(40, 110 - 30, 3).toFixed(2), 25.99);
  assert.equal(compound(0, 20, 3), null);
  assert.equal(perpetuity(3, 4, 4), null);
  assert.equal(perpetuity(3, 2, 4), null);
  assert.equal(18 * 7 - 34 + 9, 101);
  assert.equal(11 - 8, 3);
  assert.equal(1.3 * 2, 2.6);
  assert.equal(0.4 + 0.06, 0.46);
  assert.equal(1 - 140 / 500, 0.72);
  assert.equal(+(38 * 0.73 * 0.51).toFixed(4), 14.1474);
  assert.deepEqual(trace(20), { relief: 2, income: -8, cash: 2, assets: -8 });
  for (let t = 0; t <= 50; t++)
    assert.equal(trace(t).cash - 10, trace(t).income);
  const m = fit([10, 20, 30, 40, 50], [118, 155.5, 213, 235.5, 278]);
  assert.deepEqual(
    [m.slope, m.intercept, m.predicted[2], m.residuals[2]],
    [4, 80, 200, 13],
  );
  assert.equal(fit([1, 1], [2, 4]), null);
  assert.equal(fit([1, 2], [3, 3]).r2, null);
});
test("conditional dice, stopping and waiting time controls", () => {
  const d = [1, 2, 3, 4, 5, 6];
  const pairs = d
    .flatMap((a) => d.map((b) => [a, b]))
    .filter(([a, b]) => a + b >= 10);
  assert.equal(pairs.filter((x) => x.includes(6)).length / pairs.length, 5 / 6);
  assert.equal(d.reduce((s, v) => s + Math.max(v, 3.5), 0) / 6, 4.25);
  let a = 0,
    b = 0;
  for (let j = 0; j < 250; j++) [a, b] = [1 + (a + b) / 2, 1 + a / 2];
  assert.ok(Math.abs(a - 6) < 1e-10);
});
