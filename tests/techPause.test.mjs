import test from "node:test";
import assert from "node:assert/strict";
import { pausedTechnology } from "../lib/techPause.ts";
import { careers } from "../lib/careerPaths.ts";
test("Technology closure preserves all other plans", () => {
  for (const c of careers)
    assert.equal(
      pausedTechnology(
        "/plan/assessment",
        new URLSearchParams({ career: c.id }),
      ),
      c.group === "Technology",
    );
  for (const path of [
    "/coding",
    "/coding/python/example",
    "/mocks?role=software",
    "/learn/courses?course=python",
    "/plan/law?career=frontend",
  ]) {
    const u = new URL(path, "https://www.internityprep.com");
    assert.ok(pausedTechnology(u.pathname, u.searchParams));
  }
});
