import { test } from "node:test";
import assert from "node:assert/strict";
import { careers } from "../lib/careerPaths.ts";
import { profiles } from "../app/learn/roles/profiles.ts";
import { roleAdvice } from "../app/learn/cv/roleAdvice.ts";
import { employers, exampleFor } from "../app/learn/cv/employers.ts";
import { roles, reviewBullet } from "../app/learn/cv/feedback.ts";
import { assignments } from "../lib/planProgram.ts";

test("each career has original CV advice, an example, a project and a deep link from its plan", () => {
  assert.deepEqual(
    Object.keys(roleAdvice).sort(),
    careers.map((c) => c.id).sort(),
  );
  const bullets = new Set(),
    leads = new Set();
  for (const c of careers) {
    const { lead, example } = roleAdvice[c.id];
    assert.ok(
      lead.length > 72 &&
        example.length > 60 &&
        profiles[c.id].project.length > 20,
      c.id,
    );
    assert.ok(!/JavaScript|\bSQL\b/i.test(lead + example));
    bullets.add(example);
    leads.add(lead);
    const name = "A & B / Example";
    const task = assignments(c, name, true)[0];
    const link = new URL(task.links[0][1], "https://www.internityprep.com");
    assert.equal(link.pathname, "/learn/cv");
    assert.equal(link.hash, "#tailor");
    assert.equal(link.searchParams.get("career"), c.id);
    assert.equal(link.searchParams.get("company"), name);
  }
  assert.equal(bullets.size, careers.length);
  assert.equal(leads.size, careers.length);
  for (const role of Object.keys(roles)) {
    const { notes } = reviewBullet("Helped with a project", role, "");
    assert.ok(notes.some((n) => n.detail.includes(roles[role].action)));
  }
});
test("only a matching employer gets a company example, with two sources", () => {
  for (const e of employers) {
    const result = exampleFor(" " + e.name.toUpperCase() + " ", "Law");
    assert.equal(result.exact, true);
    assert.equal(result.example.name, e.name);
    assert.ok(
      e.work !== e.values &&
        [e.work, e.values].every((url) => new URL(url).protocol === "https:"),
    );
  }
  for (const c of careers) {
    const { exact, example } = exampleFor("Test firm", c.group, c.id);
    assert.equal(exact, false);
    assert.ok(example.note);
  }
});
