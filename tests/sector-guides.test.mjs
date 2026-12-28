import test from "node:test";
import assert from "node:assert/strict";
import {
  directory,
  routeNames,
  matches,
  sourceLabel,
} from "../app/learn/sectors/directory.ts";
import { courses } from "../app/learn/sectors/course.ts";
test("Law firm families and nuclear routes are discoverable", () => {
  assert.equal(
    directory.law.filter((f) => matches(f, "", "Magic Circle")).length,
    5,
  );
  assert.ok(
    directory.law.filter((f) => matches(f, "", "US firm")).length >= 20,
  );
  assert.ok(
    directory.engineering.filter((f) => matches(f, "", "nuclear")).length >= 3,
  );
});
for (const [id, employers] of Object.entries(directory)) {
  test(
    id + " profiles have named routes, distinct sources and a practice task",
    () => {
      assert.ok(employers.length >= 25);
      assert.equal(
        new Set(employers.map((e) => e.name)).size,
        employers.length,
      );
      for (const e of employers) {
        assert.ok(
          e.routes.length &&
            e.routes.every((r) => Object.hasOwn(routeNames, r)),
          e.name,
        );
        assert.ok(e.task.length > 35 && e.process.length > 60, e.name);
        assert.equal(new Set(e.sources).size, e.sources.length);
        assert.ok(
          e.sources.length &&
            e.sources.every((s) => new URL(s).protocol === "https:"),
          e.name,
        );
        if (sourceLabel(e.sources[0]) === "Trackr")
          assert.ok(e.sources.every((s) => sourceLabel(s) === "Trackr"));
      }
    },
  );
  test(id + " practice answers resolve to an option and a reason", () => {
    const course = courses[id];
    assert.ok(course.exercises.length >= 7);
    for (const [skill, prompt, options, correct, why] of course.exercises) {
      assert.ok(skill && prompt && options[correct] && why.length > 45);
      assert.equal(new Set(options).size, options.length);
    }
    for (const [, , link] of course.accounts)
      assert.equal(new URL(link).hostname, "www.linkedin.com");
  });
}
test("search combines route filters, names and assessment stages", () => {
  const firms = directory.law.filter((e) =>
    matches(e, "contract", "Clifford Watson-Glaser"),
  );
  assert.deepEqual(
    firms.map((e) => e.name),
    ["Clifford Chance"],
  );
  assert.equal(
    directory.law.filter((e) => matches(e, "vacation", "Clifford")).length,
    0,
  );
  assert.equal(
    directory.engineering.find((e) => matches(e, "graduate", "atkinsrealis"))
      ?.name,
    "AtkinsRéalis",
  );
});
