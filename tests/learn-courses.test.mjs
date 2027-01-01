import test from "node:test";
import assert from "node:assert/strict";
import { courses } from "../app/learn/courses/lessons.ts";
import { findTask } from "../lib/challenges.ts";
import { desks } from "../app/learn/finance/desks.ts";
import { profiles } from "../app/learn/roles/profiles.ts";

test("crash courses use unique links and valid checks", () => {
  assert.equal(new Set(courses.map((c) => c.id)).size, courses.length);
  assert.ok(courses.some((c) => c.id === "python"));
  for (const course of courses) {
    const path = course.practice[1];
    if (path.startsWith("/coding/")) {
      assert.match(path, /^\/coding\/python\//);
      assert.ok(findTask(path.split("/").at(-1)), path);
    }
    for (const step of course.steps) {
      assert.ok(step.options[step.answer], step.title);
      assert.equal(new Set(step.options).size, step.options.length);
      assert.ok(step.why.length > 25);
    }
  }
});
test("coding examples are Python and have output explanations", () => {
  assert.doesNotMatch(
    JSON.stringify([courses, profiles, desks]),
    /javascript|typescript|\b(?:MATLAB|SQL)\b|function solve|Math\.max|new Set\(/i,
  );
  for (const id of ["python", "algorithms", "dynamic", "graphs"]) {
    const course = courses.find((c) => c.id === id);
    assert.ok(course);
    for (const step of course.steps) {
      assert.match(step.worked, /print\(/);
      assert.ok(step.trace.output);
      assert.ok(step.trace.explanation.length > 60);
    }
  }
});

import { actuarialCourses } from "../app/learn/courses/actuarial.ts";
test("Actuarial lessons provide a second example with a new answer", () => {
  assert.equal(actuarialCourses.length, 8);
  for (const c of actuarialCourses)
    for (const step of c.steps) {
      assert.ok(step.idea.length > 60);
      assert.ok(!step.worked.includes(step.question));
      assert.ok(step.why.endsWith(" = " + step.options[step.answer] + "."));
    }
});

import {
  branches,
  courseFor,
  summaries,
} from "../app/learn/courses/branches.ts";
import { careers } from "../lib/careerPaths.ts";
test("Every public career has a beginner opening, a worked demonstration and a branch", () => {
  const available = courses.filter((c) => c.group !== "Technology");
  const ids = branches.flatMap((b) => b.ids);
  assert.equal(branches.filter((b) => b.sector === "Finance").length, 6);
  assert.deepEqual(ids.slice().sort(), available.map((c) => c.id).sort());
  for (const b of branches) assert.ok(summaries[b.name]);
  for (const c of careers.filter((c) => c.group !== "Technology"))
    assert.ok(ids.includes(courseFor(c.id)), c.name);
  for (const c of available) {
    const intro = c.steps[0];
    assert.ok(c.steps.length >= 3 && intro.idea.length > 80, c.id);
    assert.doesNotMatch(intro.idea + intro.worked, /\?/);
    assert.ok(intro.worked.length > 45, c.id);
    assert.equal(
      c.steps.length,
      new Set(c.steps.map((s) => s.title)).size,
      c.id,
    );
  }
});
