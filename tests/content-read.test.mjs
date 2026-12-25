import { test } from "node:test";
import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import { bank } from "../lib/bank.ts";
import { bank as interviewBank } from "../lib/studio.ts";

// Run the actual hosted readers against a stub for the two server-only imports.
// Neither a network connection nor Supabase credentials are required.
const target = new URL("../lib/content.ts", import.meta.url).href;
const stub =
  "data:text/javascript," +
  encodeURIComponent(`
 export class Issue extends Error {}
 export const viewer = async () => ({user:null});
 export const local = false;
 export let calls = [];
 let backend;
 export function setup(handler) { backend=handler; calls=[]; }
 export function admin() {
   const page=backend();
   return {
    from(table) { calls.push(table); return this },
    select() { return this },
    order() { return this },
    range(start,end) { return page(start,end) }
   };
 }
`);
const hooks = registerHooks({
  resolve(name, ctx, next) {
    if (ctx.parentURL === target && name.startsWith("./")) {
      if (name === "./store" || name === "./supabase/admin")
        return { url: stub, shortCircuit: true };
      return next(name + ".ts", ctx);
    }
    return next(name, ctx);
  },
});
const {
  library,
  content,
  published,
  studyCards,
  publicStudyCards,
  publicQuestions,
} = await import(target);
const db = await import(stub);
hooks.deregister();

const question = {
  id: "sample",
  skill: "Estimation",
  level: 0,
  cat: 0,
  text: "What is the total?",
  answer: "Private",
};
const card = { id: "topic", prompt: "What is a bond?" };
const row = (item, status = "published", revision = 1) => ({
  slug: item.id,
  revision,
  status,
  item,
  source: "fixture",
});

test("Hosted pages keep the built-in banks when the content service fails. Admin and write readers still reject.", async (t) => {
  const warn = t.mock.method(console, "warn", () => {});
  const errors = [
    () => {
      throw new Error("Missing service key");
    },
    () => async () => ({ error: { message: "Missing table" } }),
    () => async (offset) => {
      if (offset === 0) return { data: Array(500).fill(row(question)) };
      throw new Error("Page 2 failed");
    },
  ];
  for (const setup of errors) {
    db.setup(setup);
    assert.deepEqual(await publicStudyCards(), []);
    assert.deepEqual(await publicQuestions(), []);
    const items = await library();
    assert.deepEqual(
      items.map((i) => i.id),
      bank.map((i) => i.id),
    );
    assert.ok(
      items.length > 0 &&
        items.every((i) => !("answer" in i) && !("text" in i)),
    );
    assert.ok(interviewBank.some((q) => q.topic === "Technical"));
    await assert.rejects(content());
    await assert.rejects(published());
    await assert.rejects(studyCards());
    assert.ok(db.calls.every((table) => table === "prep_content"));
  }
  assert.ok(warn.mock.callCount() > 0);
});

test("Hosted pages include approved material only and preserve the normal catalogue projection", async () => {
  const retired = { ...question, id: "retired" };
  db.setup(() => async () => ({
    data: [
      row(question, "published", 2),
      row(card),
      row({ ...question, id: "draft" }, "draft"),
      row({ ...card, id: "draft-card" }, "draft"),
      row(retired),
      row(retired, "withdrawn", 2),
    ],
  }));
  assert.deepEqual(await publicQuestions(), [{ ...question, edition: 2 }]);
  assert.deepEqual(await publicStudyCards(), [card]);
  assert.deepEqual(await published(), await publicQuestions());
  assert.deepEqual(await studyCards(), await publicStudyCards());
  const items = await library();
  assert.equal(items.length, bank.length + 1);
  assert.equal(items.at(-1).id, question.id);
  assert.ok(!("answer" in items.at(-1)));
  assert.equal((await content()).length, 6);
});
