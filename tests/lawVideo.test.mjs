import test from "node:test";
import assert from "node:assert/strict";
import { lawSeconds, lawVideo } from "../app/plan/interview/lawVideo.ts";
test("law interview settings reflect the chosen office and practice area", () => {
  const bank = lawVideo("Commercial disputes", "Firm X");
  assert.equal(new Set(bank.map((q) => q.prompt)).size, 11);
  assert.equal(bank.filter((q) => q.motivation).length, 6);
  assert.ok(bank.some((q) => q.prompt.includes("commercial disputes")));
  assert.ok(bank.some((q) => q.prompt.includes("Firm X")));
  assert.ok(bank.every((q) => q.criteria.length === 4));
  assert.deepEqual(
    ["Willkie Farr & Gallagher", "Kennedys", "Other"].map(lawSeconds),
    [60, 90, 120],
  );
});
