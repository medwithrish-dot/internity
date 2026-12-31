import test from "node:test";
import assert from "node:assert/strict";
import {
  careers,
  cleanCompany,
  findCareer,
  planQuery,
} from "../lib/careerPaths.ts";
import { fields } from "../app/mocks/paths.ts";
import { markStep, readSteps, planCompletion } from "../lib/planProgress.ts";

test("Career plans cover every mock family, with distinct consulting, audit, accounting and insurance paths", () => {
  assert.equal(new Set(careers.map((c) => c.id)).size, careers.length);
  assert.ok(careers.length >= 53);
  assert.deepEqual(
    new Set(careers.map((c) => c.role)),
    new Set(Object.keys(fields)),
  );
  for (const c of careers) {
    assert.equal(findCareer(c.id), c);
    assert.ok(c.firms.length > 1 && c.focus.length && c.lab[1].startsWith("/"));
  }
  for (const id of [
    "consulting",
    "audit",
    "accounting",
    "actuarial",
    "insurance",
  ])
    assert.equal(findCareer(id).id, id);
});
test("Employer stays a single optional text field, even with query delimiters", () => {
  const company = "A&B / Partners?stage=2#today";
  const params = new URLSearchParams(planQuery("quant", company));
  assert.equal(params.get("career"), "quant");
  assert.equal(params.get("company"), company);
  assert.equal(planQuery("not-a-field", "  "), "?career=banking");
  assert.equal(cleanCompany(["invalid"]), "");
  assert.equal(cleanCompany("  Big   <firm>  "), "Big firm");
  assert.equal(cleanCompany("A".repeat(100)).length, 64);
});
test("Progress is scoped to the career and employer and handles disabled storage", () => {
  const data = new Map();
  const previous = Object.getOwnPropertyDescriptor(globalThis, "localStorage");
  try {
    Object.defineProperty(globalThis, "localStorage", {
      configurable: true,
      value: { getItem: (k) => data.get(k), setItem: (k, v) => data.set(k, v) },
    });
    markStep("audit", "One", "video");
    markStep("audit", "ONE", "oa");
    assert.deepEqual(readSteps("audit", "One"), { video: true, oa: true });
    assert.deepEqual(readSteps("audit", "Two"), {});
    assert.deepEqual(readSteps("risk", "One"), {});
    markStep("audit", "One", "video", false);
    assert.equal(readSteps("audit", "One").video, false);
    Object.defineProperty(globalThis, "localStorage", {
      configurable: true,
      get() {
        throw new Error("denied");
      },
    });
    assert.deepEqual(readSteps("audit", "One"), {});
    assert.equal(markStep("audit", "One", "cv"), false);
  } finally {
    if (previous) Object.defineProperty(globalThis, "localStorage", previous);
    else delete globalThis.localStorage;
  }
});

test("Plans count only available activities, including a reviewed law draft", () => {
  const base = { oa: true, video: true, cv: true };
  const extra = ["cv", "centre", "mocks", "interviews", "final"];
  assert.equal(planCompletion({}, false, []).percent, 0);
  assert.equal(planCompletion({ oa: true }, false, []).percent, 50);
  assert.deepEqual(planCompletion(base, false, []), {
    completed: 2,
    total: 2,
    percent: 100,
  });
  assert.equal(planCompletion(base, true, []).percent, 67);
  assert.equal(
    planCompletion({ ...base, writing: true }, true, []).percent,
    100,
  );
  assert.deepEqual(planCompletion(base, false, extra), {
    completed: 3,
    total: 7,
    percent: 43,
  });
  const all = {
    ...base,
    writing: true,
    centre: true,
    mocks: true,
    interviews: true,
    final: true,
  };
  assert.equal(planCompletion(all, true, extra).percent, 100);
  assert.equal(planCompletion({ ...all, cv: false }, true, extra).percent, 88);
});

import { careerMenu, careerMatches } from "../lib/careerSearch.ts";
test("Role searches include the whole branch and work with words in any order", () => {
  const ids = (q) => careerMatches(careers, q).map((c) => c.id);
  for (const group of ["Law", "Engineering"])
    assert.deepEqual(
      ids("  " + group.toUpperCase() + " "),
      careers.filter((c) => c.group === group).map((c) => c.id),
    );
  assert.deepEqual(ids("law arbitration"), ["arbitration"]);
  assert.deepEqual(ids("engineering mech"), ["mechanical"]);
  for (const id of ["asset", "private", "banking", "markets", "pensions"])
    assert.ok(ids("finance").includes(id));
  assert.ok(ids("actuary").includes("gi-pricing"));
  assert.ok(ids("buy side").includes("venture"));
  assert.ok(ids("legal").includes("disputes"));
  assert.ok(!ids("").includes("backend"));
  assert.deepEqual(ids("zzz"), []);
});

test("Law starts with three choices and keeps every practice area searchable", () => {
  for (const q of [
    "",
    "law",
    "Law ",
    "legal",
    "solicitor",
    "vacation scheme",
  ]) {
    const menu = careerMenu(careers, q);
    const roots = menu.matches.filter((c) => c.group === "Law");
    assert.deepEqual(
      roots.map((c) => c.id),
      ["law", "public-law", "disputes"],
    );
    assert.deepEqual(
      new Set([...roots, ...menu.areas]),
      new Set(careers.filter((c) => c.group === "Law")),
    );
    for (const area of menu.areas)
      assert.ok(careerMenu(careers, area.name).matches.includes(area));
  }
  assert.deepEqual(
    careerMenu(careers, "civil law").matches.map((c) => c.id),
    ["disputes"],
  );
  assert.ok(careerMenu(careers, "civil").matches.some((c) => c.id === "civil"));
  assert.ok(
    careerMenu(careers, "dispute resolution").matches.some(
      (c) => c.id === "disputes",
    ),
  );
  assert.deepEqual(
    careerMenu(careers, "law ip").matches.map((c) => c.id),
    ["ip-law"],
  );
});
