import test from "node:test";
import assert from "node:assert/strict";
import { advance } from "../lib/videoWindow.ts";
test("24 hours from first completion across careers, including reloads and stale tabs", () => {
  const until = 86400001;
  assert.equal(advance(undefined, "banking", 0).save, undefined);
  const first = advance(undefined, "banking", 1, "Behavioural").save;
  assert.equal(first.until, until);
  assert.equal(advance(first, "banking", 2).stage, "Technical");
  assert.equal(advance(first, "banking", 2, "Behavioural").stale, true);
  assert.equal(advance(first, "software", 3, "Behavioural").locked, first);
  const last = advance(first, "banking", 4, "Technical", until).save;
  assert.equal(last.until, until);
  for (const career of ["banking", "software"]) {
    assert.equal(advance(last, career, until - 1).locked, last);
    assert.equal(advance(last, career, until).stage, "Behavioural");
  }
  assert.equal(
    advance(first, "banking", until, "Technical", until).stale,
    true,
  );
});
