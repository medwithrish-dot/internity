import { test } from "node:test";
import assert from "node:assert/strict";
import { careers } from "../lib/careerPaths.ts";
import { planAssessment } from "../lib/planAssessment.ts";
import { questionKey } from "../lib/questionRotation.ts";
import { launchAssessment } from "../lib/launchAssessment.ts";
import { pausedTechnology } from "../lib/techPause.ts";

test("five starter mocks per active career rotate every final method even when the firm changes", () => {
  for (const c of careers.filter(
    (c) => !pausedTechnology("/plan", new URLSearchParams({ career: c.id })),
  )) {
    let history = [],
      finals = new Set();
    for (let i = 0; i < 5; i++) {
      const qs = planAssessment(
        c,
        i % 2 ? "" : (c.firms[0] ?? ""),
        i + 2,
        history,
      );
      assert.equal(qs.length, 20, c.id);
      assert.equal(new Set(qs.map(questionKey)).size, 20, c.id);
      for (const q of qs.slice(c.role === "engineering" ? -2 : -3)) {
        assert.ok(!finals.has(q.skill), c.id + " " + q.skill);
        finals.add(q.skill);
        assert.equal(new Set(q.choices).size, 4);
        assert.ok(q.choices[q.answer] && q.explanation);
      }
      for (const q of qs)
        assert.ok(
          !history.slice(-20).includes(questionKey(q)),
          c.id + " " + q.skill,
        );
      history.push(...qs.map(questionKey));
    }
    const extra = launchAssessment(c.role, 1, c.id, history, 77);
    assert.equal(extra.length, 12);
    assert.equal(extra.at(-1).difficulty, "Stretch");
  }
});

test("twelve retakes keep the hardest questions fresh across sectors", () => {
  for (const id of ["mechanical", "law", "pensions", "banking"]) {
    const c = careers.find((x) => x.id === id);
    assert.ok(c, id);
    const history = [],
      finals = new Set();
    for (let i = 0; i < 12; i++) {
      const paper = planAssessment(c, "", i + 1, history);
      for (const q of paper.slice(-2)) {
        const key = questionKey(q);
        assert.ok(!finals.has(key), id + " " + i + " " + q.skill);
        finals.add(key);
      }
      history.push(...paper.map(questionKey));
    }
  }
});
