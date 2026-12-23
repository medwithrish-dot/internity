import test from "node:test";
import assert from "node:assert/strict";
import {
  count,
  drills,
  makeSet,
  points,
} from "../app/games/markets/questions.ts";

function sample(seed) {
  return () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

test("all drills allow a full answer window, never give speed credit for an error and award zero exactly at expiry", () => {
  for (const { limit } of Object.values(drills)) {
    const ms = limit * 1000;
    assert.equal(points(true, 0, ms), 100);
    assert.equal(points(true, ms / 2, ms), 80);
    assert.equal(points(true, ms - 1, ms), 60);
    assert.equal(points(true, ms, ms), 0);
    assert.equal(points(true, ms + 1, ms), 0);
    assert.equal(points(false, 1, ms), 0);
  }
});

test("all arithmetic prompts have exact, non-negative, keypad-friendly decimal solutions", () => {
  for (let seed = 0; seed < 100; seed++) {
    const questions = makeSet("maths", sample(seed));
    assert.equal(questions.length, count);
    questions.forEach(({ prompt, answer, reason }, i) => {
      const [a, b, c, d] = prompt.match(/\d+(?:\.\d+)?/g).map(Number);
      const expected = [
        a + b - c,
        a * b,
        a / b,
        (a * b) / 100,
        (a / b) * c,
        a * b,
        a / b + c / d,
        a - (a * b) / 100,
        a / b,
        a * b,
        (a / b + c) ** 2,
        a * (1 + b / 100) * (1 - c / 100),
      ][i];
      assert.ok(Math.abs(expected - answer) < 1e-8, prompt);
      assert.match(String(answer), /^\d+(\.\d{1,3})?$/);
      assert.ok(reason.length > 10);
    });
  }
});

test("sequence answers follow the same pattern as the visible examples", () => {
  for (let seed = 0; seed < 100; seed++) {
    const questions = makeSet("series", sample(seed));
    assert.equal(questions.length, count);
    questions.forEach(({ terms, answer, reason }, i) => {
      assert.equal(terms.length, 6);
      const [a, b, c, d, e, f] = terms;
      const expected = [
        f + b - a,
        f * (b / a),
        f + (f - e) + (c - 2 * b + a),
        f + c - b,
        e + f,
        2 * f + b - 2 * a,
        e + c - a,
        f + (f - e) + (c - 2 * b + a),
        f + c - b,
        e + f + c - a - b,
        2 * f + b - 2 * a,
        f + c - b,
      ][i];
      assert.equal(answer, expected, reason);
      assert.ok(d > 0 && answer > 0 && Number.isInteger(answer));
    });
  }
});

test("quotes are never tied and all callouts match an independent expected value calculation", () => {
  const sides = new Set();
  for (let seed = 0; seed < 250; seed++) {
    const set = makeSet("market", sample(seed));
    assert.equal(set.length, count);
    assert.equal(new Set(set.map((q) => q.prompt)).size, count);
    for (const { contract, answer } of set) {
      const { chance, high, low, quote } = contract;
      const value = low + (chance / 100) * (high - low);
      assert.ok(chance > 0 && chance < 100 && high > low && quote > 0);
      assert.ok(Math.abs(value - quote) > 0.24);
      assert.equal(answer, value > quote ? "Higher" : "Lower");
      sides.add(answer);
    }
  }
  assert.equal(sides.size, 2);
});
