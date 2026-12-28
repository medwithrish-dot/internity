import test from "node:test";
import assert from "node:assert/strict";
import { assessmentSet } from "../lib/mockQuestions.ts";
import { sectorItems } from "../lib/sectorItems.ts";
import { randomFor } from "../lib/mockItemsCore.ts";

// Recompute quantitative keys independently from the figures printed in
// each question. This catches a right explanation paired with a wrong choice.
const answers = {
  "Minimum overlap": ([total, signed, checked]) => signed + checked - total,
  "Fee comparison": ([fixed, base, rate]) => (fixed - base) / rate,
  "Service credit cap": ([rate, cap, a, b]) =>
    Math.min(rate * a, cap) + Math.min(rate * b, cap),
  "Staged consideration": ([price, a, b]) => price * (1 - a / 100 - b / 100),
  "Process bottleneck": ([a, b, h]) => Math.min(a, b) * h,
  "Dimensional tolerance": ([n, d, v]) => v - (n - d),
  "Energy use": ([power, minutes]) => power * (minutes / 60),
  "Drawing scale": ([drawing, from, to]) => (drawing * to) / from / 1000,
  "Material volume": ([l, w, h]) => (l * w * h) / 10,
  "First-pass yield": ([n, failed]) => n * (1 - failed / 100),
  "Volume balance": ([initial, inflow, outflow, t]) =>
    initial + t * (inflow - outflow),
  "Calibration offset": ([reading, known, value]) => value - (reading - known),
};

for (const role of ["law", "engineering"]) {
  test(
    role +
      " has 100 mixed forms and rotates thirty-six specialist skills without adjacent repeats",
    () => {
      const seen = new Set();
      const prompts = new Set();
      const block = new Set();
      const positions = [0, 0, 0, 0];
      let previous = new Set(),
        lastForm = new Set();
      for (let set = 1; set <= 100; set++) {
        const paper = assessmentSet(role, set);
        assert.deepEqual(paper, assessmentSet(role, set));
        assert.equal(paper.length, 12);
        assert.equal(new Set(paper.map((q) => q.prompt)).size, 12);
        assert.ok(!paper.some((q) => lastForm.has(q.prompt)));
        lastForm = new Set(paper.map((q) => q.prompt));
        const specialist = paper.filter((q) => q.technical);
        assert.equal(specialist.length, 4);
        const current = new Set(specialist.map((q) => q.skill));
        assert.equal(current.size, 4);
        for (const q of specialist) {
          assert.ok(!previous.has(q.skill));
          assert.ok(!prompts.has(q.prompt));
          prompts.add(q.prompt);
          seen.add(q.skill);
          block.add(q.skill);
          positions[q.answer]++;
          assert.equal(q.choices.length, 4);
          assert.equal(new Set(q.choices).size, 4);
          assert.ok(q.choices[q.answer]?.trim());
          assert.ok(q.explanation.length >= 30);
          assert.doesNotMatch(JSON.stringify(q), /undefined|NaN|Infinity/);
          if (answers[q.skill]) {
            const expected = answers[q.skill](
              q.prompt.match(/\d+/g).map(Number),
            );
            assert.ok(
              Math.abs(expected - Number(q.choices[q.answer])) < 0.00005,
              q.prompt,
            );
          }
        }
        previous = current;
        if (set % 3 === 0) {
          assert.equal(block.size, 12);
          block.clear();
        }
      }
      assert.equal(seen.size, 36);
      assert.equal(prompts.size, 400);
      assert.ok(positions.every((n) => n > 55 && n < 145));
    },
  );
}

test("notice windows carry minutes into the next hour and have one matching option", () => {
  for (let set = 1; set <= 100; set++) {
    const item = sectorItems("law", randomFor("law", set), "Sample").find(
      (q) => q.skill === "Notice window",
    );
    const [hours, extra, start, minutes] = item.prompt
      .match(/\d+/g)
      .map(Number);
    const end = (hours + start) * 60 + extra + minutes;
    const expected =
      String(Math.floor(end / 60)).padStart(2, "0") +
      ":" +
      String(end % 60).padStart(2, "0");
    assert.equal(item.choices[item.answer], expected);
    assert.equal(new Set(item.choices).size, 4);
  }
});
