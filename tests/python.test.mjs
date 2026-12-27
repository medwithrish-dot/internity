import assert from "node:assert/strict";
import test from "node:test";
import fs from "node:fs";
import { createHash } from "node:crypto";
import { challenges } from "../lib/challenges.ts";
import { pythonTask } from "../lib/pythonTasks.ts";
import { runPython } from "../lib/runPython.ts";
import { topics } from "../app/coding/python/topics.ts";
import { runCode } from "../lib/runCode.ts";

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
test("every Python solution passes the same cases as JavaScript", () => {
  for (const q of challenges.map(pythonTask)) {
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
test("worked examples actually print the advertised values in both languages", async () => {
  for (const t of topics) {
    const py = runPython(wasm, t.python + "\ndef solve():\n    return 0", [
      { args: [], expected: 0 },
    ]);
    const js = await runCode(t.javascript + "\nfunction solve(){return 0}", [
      { args: [], expected: 0 },
    ]);
    for (const result of [py, js])
      assert.deepEqual(result[0].logs, [t.choices[t.answer]], t.title);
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
