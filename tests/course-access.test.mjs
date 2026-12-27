import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { registerHooks } from "node:module";
import { renderToStaticMarkup } from "react-dom/server";
import ts from "typescript";
import { course, taster } from "../lib/course.ts";

// Exercise the actual server pages and route without credentials. Stub storage
// and the client editor so an accidental database read or paid payload fails.
const source = (code) => "data:text/javascript," + encodeURIComponent(code);
const store = source(`
  export let storageReady=false, premium=false;
  export const configure=(ready,paid)=>{storageReady=ready;premium=paid};
  export class Issue extends Error {
    constructor(message,status=400){super(message);this.status=status}
  }
  export const failure=e=>{
    if (!(e instanceof Issue)) throw e;
    return Response.json({error:e.message},{status:e.status});
  }
  export const body=req=>req.json();
  export const viewer=()=>{
    if (!storageReady) throw Error("Storage unavailable");
    return {owner:"guest",premium,user:null};
  }
  export const identity=viewer;
  export const notebook=()=>{viewer();return {rev:0,items:[]}};
  export const putBook=()=>{throw Error("Unexpected write")};
`);
const root = new URL("../", import.meta.url);
const courseDir = new URL("app/coding/course/", root).href;
const route = new URL("app/api/course/route.ts", root).href;
const hooks = registerHooks({
  resolve(name, ctx, next) {
    if (ctx.parentURL === route || ctx.parentURL?.startsWith(courseDir)) {
      const mock = {
        "@/lib/store": store,
        "@/components/CourseLesson": source(
          "export default ({lesson,preview}) => (preview?'Preview ':'Full ') + lesson.practice.title",
        ),
        "next/navigation": source(
          "export const notFound=()=>{throw Error('Unknown slug')}",
        ),
        "next/link": source("export default p=>p.children"),
      }[name];
      if (mock) return { shortCircuit: true, url: mock };
      if (name.startsWith("@/lib/"))
        return next(new URL(name.slice(2) + ".ts", root).href, ctx);
      if (name === "../CourseNotes") return next(name + ".tsx", ctx);
    }
    return next(name, ctx);
  },
  load(url, ctx, next) {
    if (url.startsWith(courseDir) && url.endsWith(".tsx")) {
      const output = ts.transpileModule(readFileSync(new URL(url), "utf8"), {
        compilerOptions: {
          module: ts.ModuleKind.ESNext,
          target: ts.ScriptTarget.ES2022,
          jsx: ts.JsxEmit.ReactJSX,
        },
      });
      return {
        shortCircuit: true,
        format: "module",
        source: output.outputText,
      };
    }
    return next(url, ctx);
  },
});
const { configure } = await import(store);
const { POST } = await import(route);
const { default: Index } = await import(courseDir + "page.tsx");
const { default: Page } = await import(courseDir + "[slug]/page.tsx");
hooks.deregister();
const page = async (slug) =>
  renderToStaticMarkup(await Page({ params: Promise.resolve({ slug }) }));
const send = (data) =>
  POST(
    new Request("https://example.test/api/course", {
      method: "POST",
      body: JSON.stringify({ slug: taster.slug, ...data }),
    }),
  );

test("direct course and taster pages work without storage, paid tasks never reach a free visitor", async () => {
  for (const ready of [false, true]) {
    configure(ready, false);
    const index = renderToStaticMarkup(await Index());
    assert.match(index, /Python for interviews/);
    assert.doesNotMatch(index, /javascript/i);
    assert.match(
      await page("functions"),
      ready ? /Full Society budget/ : /Preview Society budget/,
    );
    for (const section of course.slice(1)) {
      const content = await page(section.slug);
      assert.ok(content.includes(section.notes[0][0]));
      assert.ok(content.includes("def solve("));
      assert.ok(!content.includes(section.practice.title));
      assert.ok(!content.includes(section.mock.title));
      const attempt = await send({
        slug: section.slug,
        action: "submit",
        preview: { step: 2, best: null },
        codePassed: true,
        answers: [0, 1, 2],
      });
      assert.equal(attempt.status, 403);
    }
  }
  configure(true, true);
  for (const section of course)
    assert.ok((await page(section.slug)).includes(section.practice.title));
});

test("a storage-free taster can reach review without saving, stored sessions ignore preview progress", async () => {
  configure(false, false);
  const notes = await (await send({ action: "notes" })).json();
  assert.equal(notes.progress.step, 1);
  const practice = await (
    await send({
      action: "practice",
      codePassed: true,
      preview: notes.progress,
    })
  ).json();
  assert.equal(practice.progress.step, 2);
  const submission = {
    action: "submit",
    preview: practice.progress,
    answers: taster.questions.map((q) => q.answer),
    codePassed: true,
  };
  const completed = await (await send(submission)).json();
  assert.deepEqual(completed.progress, { step: 3, best: 4 });
  assert.match(completed.report.solution, /^def solve\(/);
  assert.equal(
    (await send({ ...submission, preview: { step: 9, best: 100 } })).status,
    400,
  );
  configure(true, false);
  assert.equal((await send(submission)).status, 400);
});
