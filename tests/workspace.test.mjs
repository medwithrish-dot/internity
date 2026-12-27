import { test } from "node:test";
import assert from "node:assert/strict";
import { projects } from "../lib/projects.ts";
import { challenges, tracks } from "../lib/challenges.ts";
import {
  bank,
  rolePool,
  packs,
  choose,
  topics,
  coaching,
} from "../lib/studio.ts";
import { roles } from "../lib/types.ts";
import { readFileSync } from "node:fs";
import { runPython } from "../lib/runPython.ts";
import { revise, rows, goalOf } from "../lib/notebook.ts";
import { londonDate, due, timeline } from "../lib/planner.ts";

const wasm = new WebAssembly.Module(
  readFileSync(
    new URL("../public/python/micropython-0.1a2.wasm", import.meta.url),
  ),
);

test("each coding exercise has working examples and a failing starter", () => {
  assert.equal(new Set(challenges.map((q) => q.id)).size, challenges.length);
  for (const t of challenges) {
    assert.ok(tracks[t.track]);
    const results = runPython(wasm, t.solution, t.tests);
    assert.ok(
      results.every((x) => x.passed),
      t.id + " " + JSON.stringify(results),
    );
    assert.ok(
      runPython(wasm, t.starter, t.tests).some((x) => !x.passed),
      t.id,
    );
  }
  for (const p of projects) assert.ok(challenges.some((q) => q.id === p.drill));
});
test("runner has independent contexts, limits and no browser bridge", () => {
  const sample = { args: [3], expected: 6 };
  const results = runPython(
    wasm,
    "def solve(x):\n    global saved\n    assert 'saved' not in globals()\n    saved=1\n    print(x)\n    return x*2",
    [sample, sample],
  );
  assert.ok(results.every((x) => x.passed && x.logs[0] === "3"));
  const [host] = runPython(wasm, "import js\ndef solve(x): return js.window", [
    sample,
  ]);
  assert.match(host.error, /ImportError/);
  assert.throws(() => runPython(wasm, " ".repeat(20001), [sample]), /size/);
  assert.throws(
    () => runPython(wasm, "def solve(x): return x", Array(11).fill(sample)),
    /size/,
  );
});
test("career packs, mixed mocks and coaching prompts resolve to distinct originals", () => {
  assert.equal(packs.length, roles.length);
  assert.equal(new Set(bank.map((q) => q.prompt)).size, bank.length);
  assert.equal(new Set(bank.map((q) => q.id)).size, bank.length);
  for (const q of bank) {
    assert.equal(coaching[q.topic].points.length, 4);
    if (["Technical", "Case"].includes(q.topic)) assert.ok(q.reference);
  }
  for (let i = 0; i < roles.length; i++) {
    const pack = rolePool(i);
    assert.ok(pack.length >= 3 && pack.every(Boolean));
    const sample = choose("Pack", 8, 101, i);
    assert.equal(new Set(sample).size, Math.min(pack.length, 8));
    assert.ok(sample.every((q) => pack.includes(q)));
    const set = choose("Mixed", 8, 101, i);
    assert.equal(new Set(set).size, 8);
    assert.equal(new Set(set.map((q) => q.topic)).size, topics.length);
  }
});
test("notebook validates goals, dates and links, allows deletion and excludes answers", () => {
  const book = { rev: 0, items: [] },
    now = new Date().toISOString();
  const g = { ...goalOf(book), name: "Ari", role: 6 };
  const changed = revise(book, "goal", "me", g, now);
  assert.equal(goalOf(changed).name, "Ari");
  assert.equal(book.items.length, 0);
  assert.equal(revise(changed, "goal", "me", { ...g, role: 99 }, now), null);
  const application = {
    company: "Sample",
    position: "Test",
    phase: "Applied",
    url: "",
    date: "2027-02-28",
    next: "",
  };
  for (const bad of [
    { url: "javascript:void(0)" },
    { url: "https://name:pw@example.com" },
    { date: "2027-02-29" },
    { phase: "Bad" },
    { extra: true },
  ])
    assert.equal(
      revise(book, "application", "test", { ...application, ...bad }, now),
      null,
    );
  const first = revise(changed, "application", "a", application, now);
  const second = revise(
    first,
    "application",
    "b",
    { ...application, date: "2027-02-27" },
    now,
  );
  assert.equal(timeline(second)[0].id, "b");
  const deleted = revise(second, "application", "b", null, now);
  assert.equal(deleted.rev, 4);
  assert.equal(rows(deleted, "application").length, 1);
  const recap = {
    topic: "Mixed",
    answered: ["case-0"],
    words: 3,
    skipped: 0,
    seconds: 30,
    checks: 2,
    reviewed: 0,
  };
  assert.equal(
    revise(book, "interview", "id", { ...recap, answer: "private" }, now),
    null,
  );
  const record = revise(book, "interview", "id", recap, now);
  assert.equal(revise(record, "interview", "id", recap, now), null);
  assert.equal(londonDate(new Date("2026-07-13T23:05:00Z")), "2026-07-14");
  assert.equal(due("2026-07-15", "2026-07-14"), "Tomorrow");
});
