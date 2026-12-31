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
    const answers = new Set();
    for (let seed = 0; seed < 30; seed++) {
      const paper = launchAssessment("law", n, "disputes", [], seed);
      for (const q of paper) {
        assert.ok(q.choices[q.answer] && q.explanation.length > 20, q.skill);
        assert.equal(new Set(q.choices).size, 4);
        assert.ok(!/undefined|NaN|Infinity/.test(JSON.stringify(q)));
      }
      const key = (i) => paper[i].choices[paper[i].answer];
      assert.ok(key(0).includes(n % 2 ? "falls short" : "meets"));
      assert.ok(key(5).includes(n % 2 ? "meets" : "falls short"));
      const [total, a, b, c] = [
        Number(paper[4].prompt.match(/(\d+) records/)[1]),
        ...paper[4].table.slice(1).map((row) => +row[1]),
      ];
      assert.equal(+key(4), total - a - b + c);
      const [bad, all] = paper[10].prompt.match(/\d+/g).slice(0, 2).map(Number);
      assert.equal(
        +key(10),
        +(
          100 *
          (1 - ((all - bad) * (all - bad - 1)) / (all * (all - 1)))
        ).toFixed(1),
      );
      answers.add(paper[10].prompt);
    }
    assert.ok(answers.size > 5);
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
