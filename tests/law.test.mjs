import { lawFirms, lawRoute } from "../lib/lawRoutes.ts";
import { profiles, writingProfile } from "../lib/firmWriting.ts";
import test from "node:test";
import assert from "node:assert/strict";
import { careers } from "../lib/careerPaths.ts";
import { lawBriefs } from "../lib/lawBriefs.ts";
import { assignments } from "../lib/planProgram.ts";
test("Law writing exercises are separate from video quotas and track the chosen firm and specialism", () => {
  const letters = new Set();
  for (const c of careers.filter((c) => c.role === "law")) {
    const company = "A & B";
    const basic = lawBriefs(c, company, false),
      all = lawBriefs(c, company, true);
    assert.deepEqual(
      basic.map((t) => t.id),
      [
        "statement",
        "essay",
        "own-form",
        "why-law",
        "why-firm",
        "practice",
        "development",
        "behaviour",
        "technical",
        "service",
        "growth",
        "neighbour",
        "seat-file",
      ],
    );
    assert.ok(basic.find((t) => t.id === "why-firm").prompt.includes(company));
    assert.equal(all.length, 19);
    assert.equal(new Set(all.map((t) => t.id)).size, 19);
    assert.ok(
      all.every(
        (t) =>
          t.prompt &&
          t.checks.length >= 3 &&
          t.challenge &&
          t.example &&
          t.limit > 0 &&
          t.minutes > 0,
      ),
    );
    letters.add(basic.find((t) => t.id === "technical").prompt);
    assert.equal(new Set(profiles.map((p) => p.title)).size, lawFirms.length);
    for (const f of lawFirms) assert.ok(writingProfile(f.name), f.name);
    for (const profile of profiles) {
      const paid = lawBriefs(c, profile.name, true);
      assert.equal(
        new Set(paid.map((b) => b.id)).size,
        23 + lawRoute(profile.name).route.exercises.length,
      );
      assert.equal(
        lawBriefs(c, profile.name, false).length,
        13 + lawRoute(profile.name).route.exercises.length,
      );
      assert.ok(
        paid
          .find((b) => b.id === "firm-case")
          .prompt.includes(c.name.toLowerCase()),
      );
      assert.equal(
        paid.find((b) => b.id === "firm-handover").evidence.length,
        2,
      );
    }
    assert.equal(writingProfile("Slaughter & May").name, "Slaughter and May");
    assert.equal(all.find((t) => t.id === "board").minutes, 60);
    assert.equal(all.find((t) => t.id === "panel").minutes, 20);
    for (const [, link] of assignments(c, company, true)
      .flatMap((t) => t.links)
      .filter(([, url]) => url.startsWith("/plan/law"))) {
      const q = new URL(link, "https://www.internityprep.com").searchParams;
      assert.equal(q.get("career"), c.id);
      assert.equal(q.get("company"), company);
      assert.ok(all.some((t) => t.id === q.get("task")));
    }
  }
  assert.equal(letters.size, 13);
  assert.throws(() =>
    lawBriefs(
      careers.find((c) => c.role !== "law"),
      "",
      true,
    ),
  );
});

test("Every law route opens its sourced tasks and keeps published units separate", () => {
  const c = careers.find((c) => c.id === "law");
  for (const f of lawFirms)
    for (const [i, r] of f.routes.entries()) {
      assert.equal(lawRoute(f.name, String(i)).route, r);
      assert.ok(r.stages.length && r.exercises.length && r.sources.length);
      for (const s of r.sources) assert.equal(new URL(s).protocol, "https:");
      const briefs = lawBriefs(c, f.name, false, String(i));
      for (const [j, e] of r.exercises.entries()) {
        assert.equal(
          [e.words, e.characters, e.practiceWords].filter(Boolean).length,
          1,
        );
        assert.equal(briefs[j].published, !!(e.words || e.characters));
        assert.equal(briefs[j].unit, e.characters ? "characters" : "words");
        assert.equal(briefs[j].prompt, e.prompt);
        assert.ok(e.checks.length >= 3 && e.challenge && e.example);
      }
      assert.equal(new Set(briefs.map((q) => q.id)).size, briefs.length);
    }
});
