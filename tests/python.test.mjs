import assert from "node:assert/strict";
import test from "node:test";
import fs from "node:fs";
import { createHash } from "node:crypto";
import {
  challenges,
  tracks,
  isFreeChallenge,
  challengeCatalogue,
} from "../lib/challenges.ts";
import { runPython } from "../lib/runPython.ts";
import { topics } from "../app/coding/python/topics.ts";

const bytes = fs.readFileSync(
  new URL("../public/python/micropython-0.1a2.wasm", import.meta.url),
);
const wasm = new WebAssembly.Module(bytes);
test("pinned Python binary has bounded memory and a narrow host interface", () => {
  assert.equal(
    createHash("sha256").update(bytes).digest("base64"),
    "NVr7lim/sfIROwXWMnqofNyhalREHbPAxs+rJJ8eMDs=",
  );
  assert.equal(bytes.subarray(2875, 2882).toString("hex"), "05050101038002");
  assert.ok(
    WebAssembly.Module.imports(wasm).every(
      (i) =>
        i.kind === "function" &&
        ["micropython_wasm", "wasi_snapshot_preview1"].includes(i.module),
    ),
  );
});
test("two free challenges per track and no private data on catalogue entries", () => {
  const catalogue = challengeCatalogue();
  assert.equal(catalogue.length, challenges.length);
  assert.equal(isFreeChallenge("unknown"), false);
  for (const q of catalogue) {
    assert.deepEqual(Object.keys(q).sort(), [
      "concept",
      "description",
      "free",
      "id",
      "minutes",
      "title",
      "track",
    ]);
    assert.ok(q.description && q.title && tracks[q.track]);
    assert.equal(q.free, isFreeChallenge(q.id));
  }
  tracks.forEach((_, i) => {
    const all = challenges.filter((q) => q.track === i);
    assert.ok(all.length > 2);
    assert.deepEqual(
      all.filter((q) => isFreeChallenge(q.id)),
      all.slice(0, 2),
    );
  });
});
test("every Python solution passes and each starter can run", () => {
  for (const q of challenges) {
    assert.match(q.solution, /^def solve\(/);
    const solved = runPython(wasm, q.solution, q.tests);
    assert.ok(
      solved.every((result) => result.passed),
      q.id + " " + JSON.stringify(solved),
    );
    const starter = runPython(wasm, q.starter, q.tests);
    assert.ok(
      starter.some((result) => !result.passed),
      q.id,
    );
    assert.ok(
      starter.every((result) => !result.error),
      q.id,
    );
  }
});
test("all 10 walkthroughs print the advertised output", () => {
  assert.equal(topics.length, 10);
  for (const t of topics) {
    const py = runPython(wasm, t.python + "\ndef solve():\n    return 0", [
      { args: [], expected: 0 },
    ]);
    assert.deepEqual(py[0].logs, [t.choices[t.answer]], t.title);
    assert.ok(challenges.some((q) => q.id === t.exercise));
  }
});
test("Python cases reset state, report errors and bound console output", () => {
  const cases = [
    { args: [], expected: 1 },
    { args: [], expected: 1 },
  ];
  assert.ok(
    runPython(
      wasm,
      "items=[]\ndef solve():\n    items.append(0)\n    return len(items)",
      cases,
    ).every((r) => r.passed),
  );
  assert.match(
    runPython(wasm, "def solve(): return 1/0", cases)[0].error,
    /ZeroDivisionError/,
  );
  assert.match(
    runPython(wasm, "def solve(): print('x'*17000)", cases)[0].error,
    /Too much output/,
  );
  assert.match(runPython(wasm, "import js", cases)[0].error, /ImportError/);
  assert.ok(
    runPython(wasm, "def solve(): return open('file.txt').read()", cases)[0]
      .error,
  );
});
