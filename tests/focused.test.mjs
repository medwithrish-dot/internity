import { test } from "node:test";
import assert from "node:assert/strict";
import { careers } from "../lib/careerPaths.ts";
import { focusedAssessment, interviewSet } from "../lib/focusedSets.ts";
import { byId } from "../lib/studio.ts";
import { courses } from "../app/learn/courses/lessons.ts";
import { directory } from "../app/learn/sectors/directory.ts";
import { planAssessment } from "../lib/planAssessment.ts";
import { assignments } from "../lib/planProgram.ts";
test("every sector employer opens an existing path", () => {
  for (const [role, firms] of Object.entries(directory))
    for (const f of firms)
      assert.ok(
        careers.some((c) => c.role === role && c.id === f.career),
        f.name,
      );
});
test("each specialism leads to a lesson, an interview question and 100 focused sets", () => {
  const sector = careers.filter((c) => ["law", "engineering"].includes(c.role));
  assert.equal(sector.length, 29);
  for (const c of sector) {
    assert.ok(
      courses.some(
        (course) =>
          course.id === (c.id === "systems" ? "systems-engineering" : c.id),
      ),
      c.name,
    );
    assert.ok(byId("path-" + c.id + "-0")?.reference);
    for (let i = 1; i <= 100; i++) {
      const paper = focusedAssessment(c.role, i, c.id);
      assert.equal(
        new Set(paper.filter((q) => q.technical).map((q) => q.skill)).size,
        4,
      );
      assert.equal(new Set(paper.map((q) => q.prompt)).size, 12);
      const q = paper.find((q) => q.skill.includes(" · "));
      assert.ok(q?.technical && q.choices[q.answer], c.name);
      assert.equal(new Set(q.choices).size, 4);
      if (
        ["competition-law", "restructuring-law"].includes(c.id) &&
        q.prompt.includes("percent")
      )
        assert.ok(Number(q.choices[q.answer]) <= 100);
      assert.doesNotMatch(q.prompt, /undefined|NaN|Infinity/);
      const video = interviewSet(c.role, i, c.firms[0], c.id);
      assert.equal(video.length, 5);
      assert.ok(
        video.every((t) => t.criteria.length === 4 && t.followUp && t.prompt),
      );
    }
  }
});
test("mechanical bank includes a combined drive, with rehearsal and a worked case", () => {
  const career = careers.find((c) => c.id === "mechanical"),
    p = Array.from({ length: 60 }, (_, i) =>
      planAssessment(career, "JCB", i + 1),
    ).flat();
  const drum = p.find((q) => q.skill === "Drum acceleration");
  assert.match(drum.prompt, /coupling/);
  for (const skill of [
    "Loaded drive",
    "Moment balance",
    "Pulley ratios",
    "Thermal expansion",
  ])
    assert.ok(p.some((q) => q.skill === skill));
  const m = Number(drum.prompt.match(/\d+/)[0]),
    inertia = Number(drum.prompt.match(/inertia ([\d.]+)/)[1]);
  assert.ok(
    Math.abs(
      (0.2 * 1.06 * m) / (inertia + 0.04 * m) -
        Number(drum.choices[drum.answer]),
    ) < 0.0001,
  );
  assert.ok(assignments(career, "JCB", true)[3].debrief.length > 40);
});
