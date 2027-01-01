import { revisionNotes } from "../lib/reasoningCues.ts";
import test from "node:test";
import assert from "node:assert/strict";
import { menuView } from "../lib/careerSearch.ts";
import { careers, findCareer } from "../lib/careerPaths.ts";
import { reasoningBank, reasoningDraw } from "../lib/reasoningMix.ts";
import { calc, randomFor } from "../lib/mockItemsCore.ts";
import { questionKey } from "../lib/questionRotation.ts";
import { planAssessment } from "../lib/planAssessment.ts";
import { launchAssessment } from "../lib/launchAssessment.ts";
import { bank, choose, packs } from "../lib/studio.ts";
import {
  assembleSession,
  verifyReview,
  delivery,
  lateralMotion,
  criteria,
} from "../lib/interviewReport.ts";

test("Broad sectors lead to short menus and searchable specialisms", () => {
  for (const [q, length] of [
    ["engineering", 5],
    ["finance", 6],
    ["law", 3],
  ]) {
    const { items } = menuView(careers, "banking", q);
    assert.equal(items.length, length);
  }
  const roots = menuView(careers, "banking", "").items;
  const available = new Set(
    roots
      .flatMap((c) => [c, ...menuView(careers, c.id, "").paths])
      .map((c) => c.id),
  );
  for (const c of careers.filter(
    (c) => !["Technology", "Tech"].includes(c.group),
  ))
    assert.ok(available.has(c.id), c.id);
  for (const query of ["pensions", "robotics", "marine", "quant"]) {
    assert.ok(menuView(careers, "banking", query).items.length, query);
  }
  const mock = [
    "insurance",
    "insurance.pensions",
    "markets",
    "quant",
    "risk",
  ].map((id) => ({ id, name: id, group: "Finance" }));
  assert.equal(menuView(mock, "quant", "finance").items.length, 3);
  assert.equal(menuView(mock, "quant", "").paths.length, 2);
  assert.equal(menuView(mock, "risk", "actuary").items[0].id, "insurance");
});
test("Reasoning items have distinct alternatives and retain their answers after shuffling", () => {
  const r = randomFor("reasoning", 817);
  for (let k = 4; k <= 23; k++)
    for (const tuple of Object.values(reasoningBank(k)).flat()) {
      const q = calc(r, tuple);
      assert.equal(new Set(q.choices).size, 4, tuple[0]);
      assert.ok(
        Math.abs(Number(q.choices[q.answer]) - tuple[2]) < 0.01,
        q.prompt,
      );
    }
  const first = reasoningDraw("insurance", r, []);
  const next = reasoningDraw("insurance", r, first.map(questionKey));
  assert.ok(next.every((q) => first.every((old) => old.skill !== q.skill)));
});
test("Probability weighting across both mock lengths keeps an independent specialist section", () => {
  for (const id of [
    "actuarial",
    "pensions",
    "quant",
    "risk",
    "markets",
    "banking",
    "mechanical",
  ]) {
    const c = findCareer(id),
      weighted = ["insurance", "risk", "markets", "quant"].includes(c.role);
    for (let i = 1; i <= 10; i++) {
      const paper = planAssessment(c, "", i);
      const short = launchAssessment(c.role, i, id, [], i);
      for (const [p, quota, expected] of [
        [paper, 6, 4],
        [short, 4, 2],
      ]) {
        assert.equal(p.filter((q) => q.technical).length, quota);
        assert.equal(new Set(p.map((q) => q.prompt)).size, p.length);
        if (weighted)
          assert.equal(
            p.filter((q) => q.skill.startsWith("Probability ·")).length,
            expected,
          );
      }
    }
  }
});
test("Studio packs offer reasoning aloud and session evaluation only accepts known questions and verbatim evidence", () => {
  const path = packs.findIndex((p) => p[0] === "insurance");
  assert.equal(choose("Pack", 3, 1, path)[1].topic, "Reasoning");
  const questions = choose("Reasoning", 8, 4, path);
  assert.equal(new Set(questions.map((q) => q.id)).size, 8);
  assert.ok(questions.every((q) => q.reference && q.topic === "Reasoning"));
  const answer = "I assumed equal chances and then checked the total.";
  const row = { id: questions[0].id, answer, prompt: "not a question" };
  assert.equal(assembleSession([row, row], bank), null);
  assert.equal(assembleSession([{ ...row, id: "invalid" }], bank), null);
  assert.equal(
    assembleSession([{ ...row, answer: "x".repeat(4001) }], bank),
    null,
  );
  const entries = assembleSession([row], bank);
  assert.equal(entries[0].prompt, questions[0].prompt);
  const review = Object.fromEntries(
    criteria.map((k) => [
      k,
      {
        rating: 3,
        quote: "equal chances",
        comment: "Clear",
        improvement: "Explain why.",
      },
    ]),
  );
  assert.deepEqual(verifyReview(review, entries), review);
  review.Clarity.quote = "made up";
  assert.throws(() => verifyReview(review, entries));
  review.Clarity.quote = "";
  assert.throws(() => verifyReview(review, entries));
  review.Clarity.rating = null;
  assert.ok(verifyReview(review, entries));
});
test("Delivery checks recognise whole words, ignore still frames and detect repeated lateral shifts", () => {
  assert.deepEqual(delivery("Umm, like, er, column. Unlike. Uh"), {
    pauses: 3,
    likes: 1,
  });
  const tracker = lateralMotion();
  const sample = (offset) =>
    tracker.sample(
      Uint8ClampedArray.from(
        { length: 64 * 48 * 4 },
        (_, i) => (((i >> 2) + offset) * 71) % 251,
      ),
    );
  for (let i = 0; i < 26; i++) sample(0);
  assert.equal(tracker.result(), 0);
  for (let i = 0; i < 5; i++)
    for (const x of [2, 4, 6, 8, 6, 4, 2, 0]) sample(x);
  assert.ok(tracker.result() >= 3);
});

test("Local coaching is question-specific and avoids calling a keyword match correct", () => {
  const cases = bank.filter((q) => q.topic === "Reasoning");
  assert.equal(cases.length, 16);
  const tips = cases.flatMap((q) => revisionNotes(q.id, "I need a minute."));
  assert.equal(tips.length, 4 * cases.length);
  assert.equal(
    new Set(tips.filter((x) => x.label === "Reasoning").map((x) => x.tip)).size,
    16,
  );
  const egg = revisionNotes(
    "reasoning-2",
    "I aim to minimise the worst case, so I would start at 14 and then reduce the gap by one.",
  );
  assert.equal(egg.length, 1);
  assert.match(egg[0].tip, /one fewer/);
  const netflix = revisionNotes(
    "reasoning-0",
    "I count paying accounts and multiply the monthly fee by twelve so I have an annual estimate.",
  );
  assert.equal(netflix[0].label, "Check");
});
