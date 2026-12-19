import { test } from "node:test";
import assert from "node:assert/strict";
import { games, stimulus, freeGames } from "../lib/games.ts";
import {
  answer,
  createGame,
  finishGame,
  review,
  score,
  gameMistakes,
} from "../lib/gameEngine.ts";

test("old reports still use their original stimuli and keys", () => {
  const keys = [
    [0, 0, 1],
    [0, 0, -1],
    [0, 0, 1],
    [1, 0, 1],
    [1, 0, 1],
    [1, 0, 1],
    [0, 0, 1],
    [0, 0, 1],
    [0, 0, 1],
    [0, 0, 1],
    [1, 0, 1],
    [1, 0, 1],
    [0, 0, 1],
  ];
  games.forEach(([name], i) => {
    const s = createGame(name, "fixture", 733, 1, true);
    s.version = 1;
    s.events = keys[i].map((action, index) => ({
      action,
      index,
      device: "keyboard",
      blur: false,
      ms: 300,
    }));
    assert.equal(score(s).groups[0].correct, 3, name);
    assert.equal(gameMistakes(s).length, 0);
  });
});

test("all games have clear, attainable answers, timed and relaxed feedback and the same Premium boundaries", () => {
  for (const [gameIndex, [name, , , length, ms]] of games.entries()) {
    assert.equal(!!createGame(name, "id", 19, 1, false), gameIndex < freeGames);
    const variants = new Set();
    for (let seed = 0; seed < 50; seed++) {
      const outcomes = new Set();
      for (let i = 0; i < length; i++) {
        const item = stimulus(name, seed, i);
        const action = answer(name, seed, i);
        const options = item.options;
        const selected = options[action];
        const [a, b, c, d] = (item.label.match(/\d+/g) ?? []).map(Number);
        variants.add(JSON.stringify(item));
        outcomes.add(action);
        let expected;
        switch (name) {
          case "Signal Dock":
            expected = item.label;
            break;
          case "Dispatch Filter":
            expected = item.label === "△ Striped" ? "Accept" : undefined;
            break;
          case "Harbour Dispatcher":
            expected = item.label.startsWith("Inspection")
              ? item.label.includes("●")
                ? "Circle"
                : "Triangle"
              : a % 2
                ? "Odd"
                : "Even";
            break;
          case "Route Composer": {
            const letters = item.label.split("\n")[0].split(/\s+/);
            expected = [a, b, c, d].map((x) => letters[x - 1]).join("");
            assert.notEqual(expected, letters.join(""));
            break;
          }
          case "Beacon Trail":
            expected = item.preview.join(" ");
            break;
          case "Cargo Equilibrium":
            expected = String((2 * b - a) / 2);
            break;
          case "Priority Grid": {
            const valid = [
              [a, b, c, d],
              [c, d, a, b],
            ].map(([x, p, y, q]) => x <= p && x + y <= q);
            expected = valid.every(Boolean)
              ? "Either order"
              : valid[0]
                ? "A then B"
                : valid[1]
                  ? "B then A"
                  : "Neither order";
            break;
          }
          case "Detail Scanner":
            expected = a === b ? "Same" : "Different";
            break;
          case "Orbit Control":
            expected = item.label[2];
            break;
          case "Phase Relay": {
            const arrow = item.label.at(-1);
            expected = item.label.startsWith("Direct")
              ? arrow
              : arrow === "←"
                ? "→"
                : "←";
            break;
          }
          case "Code Echo":
            expected = item.preview.toReversed().join(" ");
            break;
          case "Update Queue":
            expected = item.preview.at(-2);
            break;
          case "Effort Sprint":
            expected = String(a * b === c).replace(/^./, (x) =>
              x.toUpperCase(),
            );
            break;
        }
        assert.equal(selected, expected, name);
        const e = {
          index: i,
          action,
          device: "touch",
          ms: action < 0 ? ms : 170,
          blur: false,
        };
        const r = review(name, seed, e);
        assert.ok(r.correct && r.why.length > 15, name);
        assert.equal(
          review(name, seed, { ...e, ms: 2 }, 2, false).correct,
          true,
        );
        if (action >= 0)
          assert.equal(
            review(name, seed, { ...e, ms: 2 }).title,
            "False start",
          );
      }
      if (name === "Priority Grid") assert.equal(outcomes.size, 4);
    }
    assert.ok(variants.size >= 4, name);
  }
});

test("missed presses, deliberate passes, timeouts and interruptions have different feedback", () => {
  const name = "Dispatch Filter";
  const go = [0, 1, 2].find((i) => answer(name, 1, i) === 0);
  const hold = [0, 1, 2].find((i) => answer(name, 1, i) === -1);
  const pass = { index: go, action: -1, ms: 1450, device: "none", blur: false };
  assert.equal(review(name, 1, pass).title, "Time’s up");
  assert.equal(review(name, 1, pass, 2, false).given, "Pass");
  assert.equal(review(name, 1, pass, 2, false).title, "Incorrect");
  assert.equal(review(name, 1, { ...pass, index: hold }).correct, true);
  assert.equal(
    review(name, 1, { ...pass, index: hold, blur: true }).correct,
    false,
  );
});
test("reject late and incomplete scored submissions, exclude interruptions and retain exact mistakes", () => {
  const name = "Priority Grid",
    seed = 772;
  const s = createGame(name, "test", seed, 100, true);
  const rows = Array.from({ length: 12 }, (_, index) => ({
    index,
    action: answer(name, seed, index),
    ms: 600,
    device: "touch",
    blur: false,
  }));
  assert.ok(!finishGame(s, rows, 250));
  assert.ok(
    !finishGame(s, [{ ...rows[0], ms: 11000 }, ...rows.slice(1)], 500000),
  );
  rows[0] = { ...rows[0], blur: true, ms: 0, action: -2, device: "none" };
  rows[1].action = (rows[1].action + 1) % 4;
  assert.ok(finishGame(s, rows, 500000));
  assert.equal(score(s).excluded, 1);
  assert.equal(score(s).groups[0].correct, 10);
  const mistakes = gameMistakes(s);
  assert.equal(mistakes.length, 1);
  assert.deepEqual(mistakes[0].item, stimulus(name, seed, 1));
});
