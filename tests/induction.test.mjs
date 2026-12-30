import assert from "node:assert/strict";
import test from "node:test";
import { induction } from "../lib/induction.ts";
test("new reasoning families agree with forward simulation and enumeration", () => {
  for (let i = 0; i < 12; i++) {
    const n = i + 4;
    const value = (t) => {
      const q = induction(t, i);
      return Number(q.choices[q.answer]);
    };
    const k = value(1);
    assert.ok(Number.isInteger(k));
    assert.equal(
      (3 * (n + 3) - k) * 3 - k,
      Number(induction(1, i).prompt.match(/there are (\d+) files/)[1]),
    );
    let outcome = 16 * n;
    for (let j = 0; j < 3; j++) outcome = outcome / 2 + n + 3;
    assert.equal(outcome - value(7), 2 * (n + 3));
    let cases = 0,
      both = 0;
    for (let x = 0; x < 12 * n; x++)
      for (let y = x + 1; y < 12 * n; y++) {
        if (x < 8 * n) cases++;
        if (y < 8 * n) both++;
      }
    assert.equal(value(8), Number(((100 * both) / cases).toFixed(2)));
    const limit = 7 * n + 5;
    let best = 0;
    for (let a = 0; 5 * a <= limit; a++)
      for (let b = 0; 7 * b + 5 * a <= limit; b++)
        best = Math.max(best, 8 * a + 11 * b);
    assert.equal(value(9), best);
  }
});
