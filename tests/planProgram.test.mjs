import test from "node:test";
import assert from "node:assert/strict";
import { careers } from "../lib/careerPaths.ts";
import { assignments, recommendedSets } from "../lib/planProgram.ts";
import { planAssessment } from "../lib/planAssessment.ts";
import { assessmentSet } from "../lib/mockQuestions.ts";
import { coaching } from "../lib/planCoaching.ts";

test("The extended schedule includes both initial Premium assignments", () => {
  for (const career of careers) {
    const papers = recommendedSets(career, career.firms[0], 10);
    assert.equal(new Set(papers).size, 10);
    assert.deepEqual(
      papers.slice(0, 2),
      recommendedSets(career, career.firms[0]),
    );
    assert.ok(papers.every((n) => n > 0 && n <= 100));
  }
});
test("Only Premium plans get coaching, case debriefs and mock assignments", () => {
  assert.deepEqual(
    Object.keys(coaching).sort(),
    careers.map((c) => c.id).sort(),
  );
  for (const c of careers) {
    const company = c.firms[0];
    assert.equal(assignments(c, company, false), null);
    const tasks = assignments(c, company, true);
    assert.deepEqual(
      tasks.map((t) => t.id),
      ["cv", "mocks", "interviews", "centre", "final"],
    );
    assert.ok(tasks[0].instruction.includes(company));
    assert.ok(tasks[3].debrief);
    assert.ok(tasks.every((t) => t.activity && t.links.length > 0));
  }
});
test("The next 24 questions on each plan differ from the starter and preserve employer and field", () => {
  for (const c of careers)
    for (const company of ["", ...c.firms, "A & B / Partners"]) {
      const tasks = assignments(c, company, true);
      const links = tasks[1].links
        .map(([, href]) => href)
        .filter((href) => href.startsWith("/mocks?"));
      assert.equal(links.length, 2);
      const used = new Set(planAssessment(c, company).map((q) => q.prompt));
      for (const href of links) {
        const p = new URL(href, "https://www.internityprep.com").searchParams;
        assert.equal(p.get("company") || "", company);
        assert.equal(p.get("role"), c.role);
        assert.equal(p.get("fromPlan"), c.id);
        const n = Number(p.get("set"));
        assert.ok(n >= 1 && n <= 100);
        for (const q of assessmentSet(c.role, n)) {
          assert.ok(!used.has(q.prompt));
          used.add(q.prompt);
        }
      }
      assert.equal(used.size, 44);
      assert.match(tasks[2].links[0][1], /mode=video/);
    }
});
