import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { registerHooks } from "node:module";
import { renderToStaticMarkup } from "react-dom/server";
import ts from "typescript";

// Render the actual page branches. Never load the paid client or access a
// network account. The storage fixture stays inside this test process.
const source = (code) => "data:text/javascript," + encodeURIComponent(code);
const store = source(`
  export let storageReady, local, user, available;
  export class Issue extends Error { status=503 }
  export function setup(s) {
    storageReady=s.ready??true; local=!!s.local; available=s.available??false; user=s;
  }
  export async function viewer() {
    if(!storageReady)throw Error("Unconfigured storage was read");
    if(user.error)throw new Issue();
    return user;
  }
  export const used=async()=>user.used??0;
  export const allowance=v=>v.premium?Infinity:v.user?7:5;
  export const history=async()=>[];
  export const notebook=async()=>{if(user.broken)throw new Issue();return {}};
  export const catalogueAvailable=async()=>available;
  export const goalOf=()=>({role:0});
  export const focusSkills=()=>[];
  export const library=async()=>[];
`);
const root = new URL("../", import.meta.url);
const dir = new URL("app/mocks/", root).href;
const assessment = new URL("app/assessments/page.tsx", root).href;
const picker = new URL("components/EmployerInput.tsx", root).href;
const roles = new URL("components/CareerInput.tsx", root).href;
const own = (url) =>
  url === assessment || url === picker || url === roles || url?.startsWith(dir);
const hooks = registerHooks({
  resolve(name, ctx, next) {
    if (own(ctx.parentURL)) {
      if (
        [
          "@/lib/store",
          "@/lib/content",
          "@/lib/notebook",
          "@/lib/assessment",
        ].includes(name)
      )
        return { url: store, shortCircuit: true };
      if (name.endsWith("FreeMockPreview"))
        return next(dir + "FreeMockPreview.tsx", ctx);
      if (name === "./paths") return next(dir + "paths.ts", ctx);
      if (name === "@/components/CareerInput") return next(roles, ctx);
      if (name === "./useMenuPosition")
        return next(new URL("components/useMenuPosition.ts", root).href, ctx);
      if (name === "@/lib/careerSearch")
        return next(new URL("lib/careerSearch.ts", root).href, ctx);
      if (name === "@/components/EmployerInput") return next(picker, ctx);
      if (
        name === "@/lib/employerSearch" ||
        name === "@/app/learn/sectors/directory"
      )
        return next(new URL(name.slice(2) + ".ts", root).href, ctx);
      if (name === "@/lib/careerPaths")
        return next(new URL("lib/careerPaths.ts", root).href, ctx);
      if (name.endsWith(".css"))
        return { url: source("export default {}"), shortCircuit: true };
      const stub = {
        "@/components/Setup": "export default function Setup(){}",
        "next/link": "export default p=>p.children",
        "next/dynamic":
          "export default () => function Library(){throw Error('Paid library rendered')}",
      }[name];
      if (stub) return { url: source(stub), shortCircuit: true };
    }
    return next(name, ctx);
  },
  load(url, ctx, next) {
    if (own(url) && url.endsWith(".tsx")) {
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
const { setup } = await import(store);
const { default: Mocks } = await import(dir + "page.tsx");
const { default: Assessments } = await import(assessment);
const { default: Free, PremiumMockLibrary } = await import(
  dir + "FreeMockPreview.tsx"
);
hooks.deregister();
const deepLink = () =>
  Mocks({
    searchParams: Promise.resolve({
      role: "data",
      company: "  Example  ",
      region: "US",
      set: "100",
      mode: "video",
    }),
  });

test("free and unverified users never mount the full library through deep links or builder failures", async () => {
  for (const fixture of [
    { ready: false },
    { error: true },
    { local: true },
    { user: {}, premium: false },
    { available: true, broken: true },
  ]) {
    setup(fixture);
    const page = await deepLink();
    assert.equal(page.props.company, "Example");
    assert.equal(page.props.role, "data");
    for (const view of [page, await Assessments()]) {
      assert.equal(view.type, Free);
      assert.ok(!("first" in view.props));
      const html = renderToStaticMarkup(view);
      assert.match(html, /\/plan\/assessment/);
      assert.match(html, /\/plan\/interview/);
      assert.match(html, /20 questions/);
      assert.doesNotMatch(html, /Start Set |Jump to/);
    }
  }
});

test("only verified Premium receives the requested full set or the paid builder fallback", async () => {
  setup({ premium: true, user: {} });
  const page = await deepLink();
  assert.equal(page.type, PremiumMockLibrary);
  assert.equal(page.props.initialRole, "data");
  assert.equal(page.props.initialCompany, "Example");
  assert.equal(page.props.initialRegion, "US");
  assert.equal(page.props.initialVideo, true);
  assert.equal(page.props.first, 100);
  const alt = await Assessments();
  assert.equal(alt.type, PremiumMockLibrary);
  assert.equal(alt.props.fallback, true);
});

test("the custom builder keeps guest, free and paid allowances", async () => {
  for (const [fixture, left] of [
    [{}, 3],
    [{ user: {} }, 5],
    [{ user: {}, premium: true }, Infinity],
    [{ used: 9 }, 0],
  ]) {
    setup({ available: true, used: 2, ...fixture });
    const page = await Assessments();
    assert.equal(page.props.exam, true);
    assert.equal(page.props.remaining, left);
  }
});

test("Extra law sets respect track limits and Premium access", async () => {
  const open = (role, set) =>
    Mocks({ searchParams: Promise.resolve({ role, set }) });
  setup({ premium: true, user: {} });
  assert.equal((await open("law", "120")).props.first, 120);
  const fromLaw = await Mocks({
    searchParams: Promise.resolve({
      role: "law",
      set: "101",
      fromPlan: "disputes",
      company: "Test LLP",
    }),
  });
  assert.equal(fromLaw.props.initialCareer, "disputes");
  assert.equal(fromLaw.props.first, 101);
  assert.match(fromLaw.props.backToPlan, /career=disputes&company=Test\+LLP/);
  assert.equal((await open("law", "121")).props.first, 1);
  assert.equal((await open("banking", "101")).props.first, 1);
  setup({ premium: false, user: {} });
  assert.equal((await open("law", "101")).type, Free);
});
