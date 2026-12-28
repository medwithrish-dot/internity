import { test } from "node:test";
import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import ts from "typescript";
import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { drillSheet } from "../lib/drills.ts";
const root = new URL("../", import.meta.url);
const page = new URL("app/practice/drills/page.tsx", root).href;
const mod = (src) => "data:text/javascript," + encodeURIComponent(src);
const store = mod(
  "export let storageReady=true, premium=false;export function configure(ready,paid){storageReady=ready;premium=paid};export async function viewer(){return {owner:'sample',premium}};export class Issue extends Error {}",
);
const hooks = registerHooks({
  resolve(spec, ctx, next) {
    if (ctx.parentURL === page) {
      const stubs = {
        "@/lib/store": store,
        "@/components/PracticeNav": mod("export default ()=>null"),
        "next/link": mod("export default ({children})=>children"),
        "./Sheet": mod(
          "export default ({questions})=>questions.map(q=>q.prompt).join(' ')",
        ),
        "./drills.module.css": mod("export default {}"),
      };
      if (stubs[spec]) return { shortCircuit: true, url: stubs[spec] };
      if (spec.startsWith("@/lib/"))
        return next(new URL(spec.slice(2) + ".ts", root).href, ctx);
      if (spec === "../../mocks/paths") return next(spec + ".ts", ctx);
    }
    return next(spec, ctx);
  },
  load(url, ctx, next) {
    if (url === page)
      return {
        shortCircuit: true,
        format: "module",
        source: ts.transpileModule(readFileSync(new URL(url), "utf8"), {
          compilerOptions: {
            module: ts.ModuleKind.ESNext,
            target: ts.ScriptTarget.ES2022,
            jsx: ts.JsxEmit.ReactJSX,
          },
        }).outputText,
      };
    return next(url, ctx);
  },
});
test("Premium exercise page keeps questions off free and storage-unavailable responses", async () => {
  try {
    const { configure } = await import(store);
    const Page = (await import(page)).default;
    const query = (role = "engineering", set = "27") =>
      Page({
        searchParams: Promise.resolve({ role, set }),
      }).then(renderToStaticMarkup);
    const prompt = drillSheet("engineering", 27)[0].prompt.slice(0, 20);
    for (const ready of [true, false]) {
      configure(ready, false);
      const text = await query();
      assert.match(text, /free assessment/);
      assert.ok(!text.includes(prompt));
      assert.doesNotMatch(await query("logic", "1"), /festival visitor/);
    }
    configure(true, true);
    assert.ok((await query()).includes(prompt));
    assert.match(await query("logic", "1"), /festival visitor/);
  } finally {
    hooks.deregister();
  }
});
