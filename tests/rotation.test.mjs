import assert from "node:assert/strict";
import { test } from "node:test";
import { launchAssessment } from "../lib/launchAssessment.ts";
import {
  questionKey,
  rotation,
  sanitiseHistory,
  recentQuestions,
  rememberQuestions,
} from "../lib/questionRotation.ts";

test("recency follows a method through changed numbers and specialist labels", () => {
  const a = { technical: true, skill: "Torque", prompt: "A 35 cm lever" };
  const b = {
    ...a,
    skill: "Mechanical engineering · Torque",
    prompt: "A 80 cm lever",
  };
  const c = { ...a, skill: "Pressure", prompt: "A sealed container" };
  assert.deepEqual(rotation([questionKey(a)]).order([a, b, c]), [c, b, a]);
  assert.deepEqual(rotation([questionKey(a), questionKey(c)]).order([c, b]), [
    b,
    c,
  ]);
});

test("bounded paper history survives blocked browser storage without storing text", () => {
  const q = { skill: "Communication", prompt: "Case details" };
  rememberQuestions("law", Array(620).fill(q));
  assert.equal(recentQuestions("law").length, 600);
  assert.ok(!JSON.stringify(recentQuestions("law")).includes("Case"));
  assert.deepEqual(sanitiseHistory(null), []);
  assert.deepEqual(sanitiseHistory([{}, 5, "not a key", questionKey(q)]), [
    questionKey(q),
  ]);
});

test("paid retries rotate even the featured problems, with exhibits and keys intact", () => {
  for (const [role, id] of [
    ["engineering", "mechanical"],
    ["law", "corporate-law"],
    ["banking", "ma-advisory"],
    ["quant", ""],
    ["accounting", "audit"],
  ]) {
    const history = [];
    for (let i = 0; i < 8; i++) {
      const qs = launchAssessment(role, 1, id, history, 27);
      assert.equal(qs.length, 12);
      const tech = qs.filter((q) => q.technical);
      assert.equal(tech.length, 4);
      const keys = qs.map(questionKey);
      assert.equal(new Set(keys).size, 12);
      assert.equal(
        new Set(tech.map((q) => questionKey(q).split(".")[0])).size,
        4,
      );
      assert.ok(
        !keys.some((k) => history.slice(-12).includes(k)),
        id + " " + i,
      );
      assert.ok(
        qs.every((q) => q.choices[q.answer] && new Set(q.choices).size === 4),
      );
      history.push(...keys);
    }
  }
});
