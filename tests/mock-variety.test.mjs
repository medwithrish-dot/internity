import test from "node:test";
import assert from "node:assert/strict";
import { exerciseId } from "../lib/bank.ts";
import { build } from "../lib/assessment.ts";

test("custom mocks draw across skills and avoid recent exercises even with the same seed", () => {
  for (const cat of [0, 1, 7]) {
    const recent = [],
      used = new Set();
    for (let i = 0; i < 3; i++) {
      const session = build(
        {
          mode: "Exam",
          cat,
          role: 1,
          count: 8,
          seconds: 60,
          skill: "",
          calculator: true,
          level: -1,
        },
        88,
        "mock" + i,
        1,
        [],
        recent,
      );
      assert.ok(new Set(session.questions.map((q) => q.skill)).size >= 5);
      for (const q of session.questions) {
        const key = exerciseId(q.id);
        assert.ok(!used.has(key));
        used.add(key);
      }
      recent.unshift(session);
    }
  }
});
