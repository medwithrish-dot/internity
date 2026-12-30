import { forms, profile } from "../lib/workStyles.ts";
import assert from "node:assert/strict";
import test from "node:test";
test("four work style forms have 48 distinct pairs and reverse-keyed feedback", () => {
  assert.equal(forms.length, 4);
  assert.equal(new Set(forms.flatMap((f) => f.pairs.flat())).size, 96);
  assert.ok(forms.every((f) => f.pairs.length === 12));
  assert.ok(profile(Array(12).fill(4)).every((p) => p.mean === 0 && !p.split));
  assert.ok(
    profile([...Array(6).fill(1), ...Array(6).fill(7)]).every(
      (p) => p.mean === -3 && !p.split,
    ),
  );
  assert.ok(profile(Array(12).fill(7)).every((p) => p.split));
});
