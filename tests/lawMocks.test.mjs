import { test } from "node:test";
import assert from "node:assert/strict";
import { focusedAssessment, interviewSet } from "../lib/focusedSets.ts";
import { launchAssessment } from "../lib/launchAssessment.ts";
import { mockCount } from "../app/mocks/paths.ts";

test("Twenty paired law files sit alongside the established sets", () => {
  assert.equal(mockCount("law"), 120);
  assert.equal(mockCount("banking"), 100);
  const papers = new Set(),
    videos = new Set();
  for (let n = 101; n <= 120; n++) {
    const q = focusedAssessment("law", n, "law");
    assert.equal(q.length, 12);
    assert.equal(q.filter((a) => a.technical).length, 4);
    assert.equal(new Set(q.map((a) => a.skill)).size, 12);
    q.forEach((a) => papers.add(a.prompt));
    const vi = interviewSet("law", n, "Test LLP", "law");
    assert.equal(vi.length, 5);
    assert.equal(new Set(vi.map((v) => v.kind)).size, 5);
    assert.ok(vi[0].prompt.includes("Test LLP"));
    assert.ok(q[0].prompt.startsWith(vi[0].topic));
    for (const v of vi) {
      assert.ok(v.followUp && v.criteria.length === 4);
      videos.add(v.prompt);
    }
  }
  assert.equal(papers.size, 240);
  assert.equal(videos.size, 100);
  assert.throws(() => focusedAssessment("law", 121));
  assert.throws(() => interviewSet("law", 121, ""));
});
test("Case retries retain the client but refresh calculations and preserve answer keys", () => {
  for (let n = 101; n <= 120; n++) {
    const answers = new Set(),
      changes = new Set();
    for (let seed = 0; seed < 30; seed++) {
      const paper = launchAssessment("law", n, "disputes", [], seed);
      for (const q of paper) {
        assert.ok(q.choices[q.answer] && q.explanation.length > 20, q.skill);
        assert.equal(new Set(q.choices).size, 4);
        assert.ok(!/undefined|NaN|Infinity/.test(JSON.stringify(q)));
      }
      const key = (i) => paper[i].choices[paper[i].answer];
      const incomplete = paper[0].table
        .at(-1)[1]
        .includes("no supporting facts");
      assert.ok(
        key(0).includes(
          incomplete ? "does not establish" : n % 2 ? "falls short" : "meets",
        ),
      );
      const changed = paper[5].prompt.includes("Replace the relevant evidence");
      changes.add(changed);
      assert.ok(
        key(5).includes(Boolean(n % 2) === changed ? "meets" : "falls short"),
      );
      const [total, a, b, c] = [
        Number(paper[4].prompt.match(/(\d+) records/)[1]),
        ...paper[4].table.slice(1).map((row) => +row[1]),
      ];
      assert.equal(+key(4), total - a - b + c);
      const account = paper[8];
      const [recorded, cap] = account.table
        .slice(1)
        .map((row) => Number(row[1].slice(1)));
      const [cost, advance] = account.prompt
        .match(/£(\d+)/g)
        .map((v) => Number(v.slice(1)));
      assert.equal(+key(8), Math.min(recorded, cap) + cost - advance);
      answers.add(paper[11].skill);
    }
    assert.equal(changes.size, 2);
    assert.equal(answers.size, 20);
  }
});

test("Only three final questions invite a critique of the firm", () => {
  const finals = Array.from(
    { length: 20 },
    (_, i) => interviewSet("law", 101 + i, "Sample Firm")[4],
  );
  assert.equal(
    finals.filter((q) => q.kind === "Commercial judgement").length,
    17,
  );
  assert.equal(
    finals.filter(
      (q) => q.kind === "Firm insight" && q.prompt.includes("Sample Firm"),
    ).length,
    3,
  );
});

import { questionKey } from "../lib/questionRotation.ts";
import { disciplines } from "../lib/interviewDisciplines.ts";
import { lawFinals } from "../lib/lawFinals.ts";

test("Law retakes rotate separate files and closing methods for each specialism", () => {
  for (const { id } of disciplines.filter((d) => d.sector === "law")) {
    const methods = new Set(lawFinals(id, (a) => a).map((q) => q.skill));
    const history = [],
      seen = new Set();
    for (let i = 0; i < methods.size; i++) {
      const paper = launchAssessment("law", 101, id, history, 42);
      const final = paper.at(-1);
      assert.ok(methods.has(final.skill), id);
      assert.ok(!seen.has(final.skill), final.skill);
      seen.add(final.skill);
      for (const j of [2, 6, 10])
        assert.ok(!history.slice(-12).includes(questionKey(paper[j])));
      history.push(...paper.map(questionKey));
    }
  }
});

import { randomFor } from "../lib/mockItemsCore.ts";
test("Law file exhibits yield one supported answer across all 13 specialisms", () => {
  const num = (text) => Number(text.match(/\d+/)?.[0]);
  const exhibitSkills = new Set();
  for (const { id } of disciplines.filter((d) => d.sector === "law")) {
    for (let seed = 0; seed < 120; seed++) {
      const paper = lawFinals(id, randomFor(id, seed));
      assert.equal(paper.length, 20);
      for (const q of paper) assert.equal(new Set(q.choices).size, 4, q.skill);
      const { skill, prompt, table, choices, answer } = paper[0];
      exhibitSkills.add(skill);
      const rows = table.slice(1),
        values = rows.map((row) => num(row[1])),
        [a, b, c] = prompt.match(/\d+/g)?.map(Number) ?? [];
      const choose = (fn) => {
        const ok = rows.filter(fn);
        assert.equal(ok.length, 1, skill);
        return ok[0][0];
      };
      const [x, y, z, w] = values;
      let expected;
      switch (skill) {
        case "Source tracing":
          expected = choose(
            ([, first, second]) =>
              first.includes("Gate scan") && second.includes("Driver"),
          );
          break;
        case "Information controls":
          expected = choose(
            ([, age, count, share]) =>
              +age >= a && +count >= b && num(share) <= c,
          );
          break;
        case "Retention exceptions":
          expected = choose(
            ([, , days, hold]) => +days > a && hold !== "Active",
          );
          break;
        case "Panel appointment":
          expected = choose(
            ([, day, role, clear]) =>
              +day <= a &&
              role !== "Sitting adviser" &&
              (role === "None" || clear === "Both sides"),
          );
          break;
        case "Overnight rest":
          expected = choose(
            ([, days, start]) => +days < b && 24 - c + num(start) >= a,
          );
          break;
        case "Tender clarification":
          expected = choose(
            ([, score, quote]) =>
              +score >= a &&
              !quote.includes("unknown") &&
              quote
                .match(/\d+/g)
                .reduce((total, value) => total + Number(value), 0) <= b,
          );
          break;
        case "Overlapping licences":
          expected = choose(
            ([, photo, caption, rights]) =>
              +photo >= a && +caption >= a && !rights.includes("Editorial"),
          );
          break;
        case "Equity cheque":
          expected = "£" + (a - x + y - z - (15 - w)) + "m";
          break;
        case "Excluded voting rights":
          expected = String((y + z + w) * 0.75 - y);
          break;
        case "Outage credits":
          expected =
            "£" +
            rows.reduce(
              (sum, [, all, planned]) =>
                sum + Math.min(c, Math.max(0, all - planned - b)),
              0,
            ) +
            "k";
          break;
        case "Borrowing base exclusions":
          expected =
            "£" +
            ((x * a + z * b) / 100 - num(prompt.split("subtracting ")[1])) +
            "k";
          break;
        case "Rent review sequence":
          expected = "£" + (Math.min(z, Math.max(y, x)) - w) + "k";
          break;
        case "Equal ranking claims":
          expected = "£" + ((x - y) * z) / (z + w) + "k";
          break;
        default:
          assert.fail(skill);
      }
      assert.equal(choices[answer], expected, skill);
    }
  }
  assert.equal(exhibitSkills.size, 13);
});
