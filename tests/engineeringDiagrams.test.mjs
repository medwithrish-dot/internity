import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import ts from "typescript";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { engineeringFinals } from "../lib/engineeringFinals.ts";
const require = createRequire(import.meta.url);
const code = ts.transpileModule(
  readFileSync(new URL("../app/mocks/Visual.tsx", import.meta.url), "utf8"),
  {
    compilerOptions: {
      jsx: ts.JsxEmit.ReactJSX,
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
    },
  },
).outputText;
const mod = {};
new Function("require", "exports", code)(
  (x) => (x.endsWith(".css") ? { default: {} } : require(x)),
  mod,
);
test("Engineering diagrams and process labels use the actual figures in each variant", () => {
  for (let k = 5; k <= 20; k++) {
    for (const [id, text] of [
      ["mechanical", 4 + (k * (k + 1)) / 2 + " J"],
      ["electrical", 5 * k + " Ω each"],
      ["structural", 25 * k + " N"],
      ["civil", "2 m bed"],
      ["naval", 180 - 2 * k + " cm at t = 0"],
      ["systems", "Ready at " + (8 * k - 1) + " ms"],
      ["robotics", 4 * k + " mm"],
      ["electronics", 4 * k + " Hz away"],
      ["environmental", "Limit · " + (10 + k) + " mg/L"],
      [
        "manufacturing",
        "Available time · " + (14 * k + 3 * (1 + (k % 4)) + 1) + " min",
      ],
      ["materials", "Extend by " + k / 10 + " mm at 10 kN"],
      ["energy", "Store up to " + 5 * k + " kWh"],
      ["chemical", "Start · " + 6 * k + " g in 4 L"],
      ["aerospace", "Original airspeed · " + 5 * k + " m/s"],
      ["nuclear", 100 * k + " pulses in 1 s"],
      ["automotive", "Moving right at " + (10 + k) + " m/s"],
    ]) {
      const [skill, prompt] = engineeringFinals(id, () => k)[4];
      const html = renderToStaticMarkup(
        React.createElement(mod.default, { q: { skill, prompt } }),
      );
      assert.ok(html.includes(text), skill + " " + text);
      assert.doesNotMatch(html, /NaN|undefined/);
    }
  }
});
