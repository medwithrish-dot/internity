import { test } from "node:test";
import assert from "node:assert/strict";
import { course, taster, canStudy, lessonFor } from "../lib/course.ts";
import { progressOf, assess, nextSection } from "../lib/courseProgress.ts";
import { revise } from "../lib/notebook.ts";
import { readFileSync } from "node:fs";
import { runPython } from "../lib/runPython.ts";

const wasm = new WebAssembly.Module(
  readFileSync(
    new URL("../public/python/micropython-0.1a2.wasm", import.meta.url),
  ),
);

test("the Python course has one complete taster and sixteen working exercises", () => {
  assert.equal(course.length, 8);
  assert.equal(new Set(course.map((s) => s.slug)).size, course.length);
  assert.deepEqual(
    course.filter((s) => canStudy(s, false)),
    [taster],
  );
  for (const section of course) {
    assert.doesNotMatch(
      JSON.stringify(section),
      /javascript|function solve|console\.log|\.length\b|\.push\(|undefined|=>|===|&&|\|\|/i,
    );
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
      assert.match(task.starter, /^def solve\(.*\):\n    /);
      const data = runPython(wasm, task.solution, task.tests);
      assert.ok(
        data.every((r) => r.passed),
        task.title + " " + JSON.stringify(data),
      );
      assert.ok(
        runPython(wasm, task.starter, task.tests).some((r) => !r.passed),
      );
    }
  }
});

test("all eight worked examples produce the results described in the notes", () => {
  const examples = [
    [[3, 4], 14],
    [[16, true], true],
    [[[6, 2, 5]], 11],
    [[[{ city: "York", open: true }]], ["York"]],
    [[["Lee", "Sam", " LEE "]], 2],
    [[[2, 5, 5, 8], 5], 1],
    [[[4, 3, 8], 2], 11],
    [
      [
        [
          { id: 3, cost: 40, open: true },
          { id: 1, cost: 40, open: true },
          { id: 2, cost: 35, open: true },
        ],
        2,
      ],
      [2, 1],
    ],
  ];
  for (const [i, section] of course.entries()) {
    const [args, expected] = examples[i];
    const [result] = runPython(wasm, section.example, [{ args, expected }]);
    assert.ok(result.passed, section.title + " " + JSON.stringify(result));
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
