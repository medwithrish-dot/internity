import test from "node:test";
import assert from "node:assert/strict";
import { branches } from "../lib/branches.ts";
import { branchCases } from "../lib/branchTasks.ts";
import { planAssessment } from "../lib/planAssessment.ts";
import { interviewFor } from "../app/plan/interview/questions.ts";
import { interviewSet, focusedAssessment } from "../lib/focusedSets.ts";
test("Specialist paths have relevant worked problems, interviews and 100 distinct paper and video examples", () => {
  for (const b of branches) {
    const paper = planAssessment(b, "");
    const technical = branchCases(b.id, 22, 7);
    assert.ok(
      technical.every(([skill]) => paper.some((q) => q.skill === skill)),
      b.name,
    );
    assert.equal(interviewFor(b.id, b.name, "").prompt.prompt, b.story);
    const prompts = new Set();
    for (let i = 1; i <= 100; i++) {
      const test = focusedAssessment(b.role, i, b.id);
      assert.equal(test.length, 12);
      const item = test.find((t) => t.skill.startsWith(b.name + " · "));
      assert.ok(item.technical && item.choices[item.answer]);
      assert.equal(new Set(item.choices).size, 4);
      const video = interviewSet(b.role, i, "", b.id);
      assert.equal(video[3].topic, b.name);
      assert.equal(video[3].criteria.length, 4);
      prompts.add(item.prompt);
      prompts.add(video[3].prompt);
    }
    assert.equal(prompts.size, 200, b.id);
  }
});
