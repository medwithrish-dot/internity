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
        "why-law",
        "why-firm",
        "practice",
        "development",
        "behaviour",
        "technical",
        "service",
      ],
    );
    assert.ok(basic[1].prompt.includes(company));
    assert.equal(all.length, 13);
    assert.equal(new Set(all.map((t) => t.id)).size, 13);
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
    letters.add(basic[5].prompt);
    for (const profile of profiles) {
      const paid = lawBriefs(c, profile.name, true);
      assert.equal(new Set(paid.map((b) => b.id)).size, 16);
      assert.equal(lawBriefs(c, profile.name, false).length, 7);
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
