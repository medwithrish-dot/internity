import { test } from "node:test";
import assert from "node:assert/strict";
import { logicSets, logicSheet } from "../lib/logicBank.ts";
import { planAssessment } from "../lib/planAssessment.ts";
import { careers } from "../lib/careerPaths.ts";
test("logic sets have unique prompts, consistent tables and valid answer keys", () => {
  const seen = new Set();
  for (let set = 1; set <= logicSets; set++) {
    const qs = logicSheet(set);
    assert.equal(qs.length, 10);
    assert.equal(new Set(qs.map((q) => q.skill)).size, 10);
    for (const q of qs) {
      assert.ok(!seen.has(q.prompt));
      seen.add(q.prompt);
      assert.equal(new Set(q.choices).size, 4);
      assert.ok(q.choices[q.answer] && q.explanation.length > 20);
      assert.doesNotMatch(JSON.stringify(q), /undefined|Infinity|NaN/);
      if (q.beamLoads) {
        const moment = q.beamLoads.reduce(
          (sum, v, i) => sum + v * (i + 1) * (i % 2 ? 1 : -1),
          0,
        );
        const correct =
          moment /
          (q.skill === "Moving support"
            ? q.beamLoads.reduce((a, b) => a + b)
            : 2);
        assert.ok(Math.abs(correct - Number(q.choices[q.answer])) < 0.000051);
      }
      if (set === 1)
        assert.ok(q.table.every((row) => row.length === q.table[0].length));
    }
  }
  assert.deepEqual(
    logicSheet(1).map((q) => q.choices[q.answer]),
    [
      "7/15",
      "60%",
      "16%",
      "Between 5 and 8 inclusive",
      "7",
      "I and III only",
      "100",
      "70 m",
      "£19",
      "March",
    ],
  );
});
test("changing seed draws new papers and retains engineering progression", () => {
  for (const career of careers) {
    const papers = [2, 25, 46, 78].map((seed) =>
      planAssessment(career, "", seed),
    );
    assert.equal(
      new Set(papers.map((p) => JSON.stringify(p.map((q) => q.prompt)))).size,
      4,
    );
    for (const paper of papers) {
      assert.equal(new Set(paper.map((q) => q.prompt)).size, 20);
      if (career.role === "engineering")
        assert.deepEqual(
          ["Very easy", "Easy", "Medium", "Hard", "Very hard"].map(
            (d) => paper.filter((q) => q.difficulty === d).length,
          ),
          [2, 4, 8, 4, 2],
        );
    }
  }
});
