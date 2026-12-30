import { test } from "node:test";
import assert from "node:assert/strict";
import {
  practice,
  practiceIdea,
  remember,
  retryGoal,
  storageKey,
} from "../components/arcade/progress.js";
import { catalog } from "../components/arcade/catalog.js";

function storage(initial = {}) {
  const data = new Map([[storageKey, JSON.stringify(initial)]]);
  const local = {
    getItem: (key) => data.get(key),
    setItem: (key, value) => data.set(key, value),
  };
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    value: local,
  });
  return local;
}

test("legacy scores become baselines without inventing activity dates", () => {
  storage({
    signal: { score: 74 },
    safe: { score: 0 },
    filter: { score: 103 },
    trail: { score: "bad" },
  });
  assert.equal(practice().streak, 0);
  const lower = remember("signal", 54, 12);
  assert.equal(lower.previous.score, 74);
  assert.equal(lower.row.best, 74);
  assert.deepEqual(practice().results.signal, {
    score: 54,
    best: 74,
    prior: 74,
    rounds: 12,
  });
  const higher = remember("signal", 76, 6);
  assert.equal(higher.previous.rounds, 12);
  assert.equal(higher.row.best, 76);
  assert.equal(higher.row.prior, 54);
  assert.deepEqual(Object.keys(practice().results), ["signal", "safe"]);
});

test("one streak day per local calendar date across games and year boundaries", () => {
  storage();
  const start = new Date(2026, 11, 31, 0, 5);
  assert.equal(remember("safe", 0, 12, start).streak, 1);
  assert.equal(
    remember("forecast", 56, 12, new Date(2026, 11, 31, 23, 59)).streak,
    1,
  );
  const tomorrow = new Date(2027, 0, 1, 0, 1);
  assert.equal(practice(tomorrow).today, false);
  assert.equal(practice(tomorrow).streak, 1);
  assert.equal(remember("signal", 34, 6, tomorrow).streak, 2);
  assert.equal(practice(tomorrow).today, true);
  assert.equal(practice(tomorrow).recent.id, "signal");
  assert.equal(practice(new Date(2027, 0, 3)).streak, 0);
  assert.equal(remember("signal", 30, 6, new Date(2027, 0, 3)).streak, 1);
});

test("retry goals step up toward nearby milestones and respect 100", () => {
  for (const game of catalog) {
    for (let score = 0; score < 100; score++) {
      const goal = retryGoal(game.id, { score, best: score });
      assert.ok(goal > score && goal <= 100);
      if (game.id === "poker") assert.equal(goal % 10, 0);
    }
    assert.equal(retryGoal(game.id, { score: 100, best: 100 }), 100);
  }
  assert.equal(retryGoal("signal", { score: 74, best: 85 }), 75);
  assert.equal(retryGoal("filter", { score: 58, best: 60 }), 60);
});

test("storage failures keep new marks in memory and preserve other games", () => {
  const local = storage({ safe: { score: 85 } });
  const save = local.setItem;
  local.setItem = () => {
    throw Error("Unavailable");
  };
  assert.equal(remember("signal", 53, 40).saved, false);
  assert.equal(practice().results.signal.score, 53);
  local.setItem = save;
  assert.equal(remember("trail", 0, 12).saved, true);
  assert.equal(practice().results.signal.score, 53);
  assert.equal(practice().results.safe.score, 85);
});

test("Tips favour lower scores, smooth outliers and leave play records untouched", () => {
  storage({
    signal: { score: 53 },
    filter: { score: 94 },
    safe: { score: 42, prior: 99 },
    poker: { score: 100 },
    activity: { game: "filter" },
  });
  const snapshot = practice();
  const idea = practiceIdea(snapshot);
  assert.equal(idea.game.id, "signal");
  assert.equal(idea.goal, 55);
  assert.equal(idea.score, 53);
  assert.ok(idea.game.tip);
  assert.deepEqual(practice(), snapshot);
});
test("Tips offer variety after similar runs and stay quiet with no scores to improve", () => {
  storage();
  assert.equal(practiceIdea(practice()), null);
  storage({ safe: { score: 100 } });
  assert.equal(practiceIdea(practice()), null);
  storage({
    signal: { score: 51 },
    filter: { score: 55 },
    poker: { score: 50 },
    activity: { game: "signal" },
  });
  const snapshot = practice();
  const choices = [0, 1].map((day) => practiceIdea({ ...snapshot, day }));
  assert.deepEqual(
    new Set(choices.map((c) => c.game.id)),
    new Set(["filter", "poker"]),
  );
  assert.equal(choices.find((c) => c.game.id === "poker").goal, 60);
});
