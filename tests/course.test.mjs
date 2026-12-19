import { test } from "node:test";
import assert from "node:assert/strict";
import { course, taster, canStudy, lessonFor } from "../lib/course.ts";
import { progressOf, assess, nextSection } from "../lib/courseProgress.ts";
import { revise } from "../lib/notebook.ts";
import { runCode } from "../lib/runCode.ts";

test("the course has one complete taster, distinct exercises and working solutions", async () => {
  assert.equal(course.length, 8);
  assert.equal(new Set(course.map((s) => s.slug)).size, course.length);
  assert.deepEqual(
    course.filter((s) => canStudy(s, false)),
    [taster],
  );
  for (const section of course) {
    assert.ok(canStudy(section, true));
    const view = lessonFor(section);
    assert.ok(!("solution" in view.mock));
    assert.equal(view.questions.length, 3);
    assert.notEqual(view.practice.title, view.mock.title);
    for (const q of view.questions) {
      assert.ok(!("answer" in q) && !("why" in q));
      assert.equal(new Set(q.options).size, 3);
    }
    for (const task of [section.practice, section.mock]) {
      assert.ok(task.tests.length >= 4);
      const data = await runCode(task.solution, task.tests);
      assert.ok(
        data.every((r) => r.passed),
        task.title + " " + JSON.stringify(data),
      );
      assert.ok(
        (await runCode(task.starter, task.tests)).some((r) => !r.passed),
      );
    }
  }
});
test("ordered checkpoints, coding requirement, stored best and no regression on retry", () => {
  let book = { rev: 0, items: [] };
  for (const section of course) {
    assert.equal(nextSection(book), section);
    const begin = progressOf(book, section.slug);
    const keys = section.questions.map((q) => q.answer);
    assert.equal(assess(section, begin, "submit", keys, true), null);
    assert.equal(assess(section, begin, "practice", [], true), null);
    const read = assess(section, begin, "notes").progress;
    assert.equal(assess(section, read, "practice", [], false), null);
    const ready = assess(section, read, "practice", [], true).progress;
    for (const bad of [null, [1], [0, 1, 3], ["0", 1, 2], [0, 1, 2, 0]])
      assert.equal(assess(section, ready, "submit", bad, true), null);
    const failed = assess(section, ready, "submit", keys, false);
    assert.deepEqual(failed.progress, { step: 2, best: 3 });
    assert.equal(failed.report.passed, false);
    const pass = assess(
      section,
      failed.progress,
      "submit",
      keys.map((k, i) => (i ? k : (k + 1) % 3)),
      true,
    );
    assert.equal(pass.report.passed, true);
    const completed = assess(section, pass.progress, "submit", keys, true);
    assert.deepEqual(completed.progress, { step: 3, best: 4 });
    const retry = assess(
      section,
      completed.progress,
      "submit",
      keys.map((k) => (k + 1) % 3),
      false,
    );
    assert.equal(retry.report.score, 0);
    assert.deepEqual(retry.progress, completed.progress);
    book = revise(book, "course", section.slug, retry.progress, "now");
    assert.deepEqual(progressOf(book, section.slug), completed.progress);
  }
  assert.equal(nextSection(book), undefined);
});
