import { test } from "node:test";
import assert from "node:assert/strict";
import { circuitMetrics, isCircuitGame, roundData } from "../lib/circuitMetrics.js";
import { deadlines, playFocus } from "../components/arcade/focus.js";
import { decisionMath } from "../components/arcade/decisions.js";
import { pinsPerSet } from "../components/arcade/learning.js";

const range = n => Array.from({length: n}, (_, i) => i);
const perfect = {score: 100, accuracy: 100, ms: null};

test("no scores for unknown games, totals, sparse arrays or malformed data", () => {
  for (const game of [undefined, "__proto__", "constructor", ["signal"], "Signal"]) {
    assert.equal(isCircuitGame(game), false);
    assert.equal(roundData(game, {rounds: []}), null);
    assert.equal(circuitMetrics(game, [[1]]), null);
  }
  for (const game of ["signal", "filter", "switch", "positions", "trail", "rotation", "balloon", "poker", "safe", "forecast"]) {
    assert.equal(isCircuitGame(game), true);
    for (const input of [null, [], {score: 100}, {length: 10}, Array(6), Array(10), Array(77), [null], [[1, 2, 3]]]) {
      assert.equal(circuitMetrics(game, input), null);
    }
  }
});

test("all timed game lengths replay actual player rounds and ignore forged points and review content", () => {
  for (const game of Object.keys(deadlines)) for (const count of [6, 12, 40]) {
    let result, advance, respond, timeout, now = 0;
    playFocus({
      stage: { querySelector: () => ({}), querySelectorAll: () => [{}, {}] },
      hud() {},
      now: () => now,
      keys: fn => { respond = fn; },
      after: fn => { advance = fn; },
      timer: (_, fn) => { timeout = fn; },
      stopTimer: () => { timeout = null; },
      end: value => { result = value; },
    }, game, count);
    for (let i = 0; i < count; i++) {
      advance();
      now += [70, 240, 385.5, deadlines[game] + 5][i % 4];
      if (i % 4 === 3) timeout();
      else respond(i % 2 ? "1" : "0");
      advance();
    }
    const original = result.score;
    const right = result.rounds.filter(r => r.points > 0);
    const correctPress = right.map(r => r.replay).filter(([, action]) => action !== -1);
    const mean = correctPress.reduce((sum, [, , ms]) => sum + ms, 0) / correctPress.length;
    result.score = -999;
    for (const row of result.rounds) { row.points = 12345; row.review = result; }
    const data = JSON.parse(JSON.stringify(roundData(game, result)));
    assert.deepEqual(circuitMetrics(game, data), {
      score: original, accuracy: right.length * 100 / count, ms: correctPress.length ? mean : null,
    });
    assert.equal(circuitMetrics(game, data.slice(1)), null);
  }
});

test("valid holds count for accuracy, misses double the following score, only correct presses affect mean ms", () => {
  const alone = [2, 2, 0, 2, 2], left = [0, 1, 0, 1, 0];
  const rows = [[alone, -1, 1000], [left, 1, 200], [left, 0, 610], [left, 0, 220], [alone, 1, 230], [alone, -1, 1000]];
  assert.deepEqual(circuitMetrics("signal", rows), {score: 68, accuracy: 400 / 6, ms: 415});
  assert.deepEqual(circuitMetrics("signal", Array(6).fill(rows[0])), perfect);
  for (const bad of [[[2, 1, 0, 1, 0], 0, 210], [left, 1, 1000], [left, -1, 0],
                     [left, "0", 200], [left, 0, NaN], [left, 0, -1], [left, 0, "200"], [left, 4, 240]]) {
    assert.equal(circuitMetrics("signal", [bad, ...rows.slice(1)]), null);
  }
  for (const [game, wrongCue] of [["switch", [true, 6, true]], ["switch", [false, 9, false]], ["filter", ["disc", "dots"]]]) {
    assert.equal(circuitMetrics(game, Array(6).fill([wrongCue, 0, 250])), null);
  }
});

test("memory replays enforce span progression, board size, unique picks and a terminal state", () => {
  for (const game of ["positions", "trail", "rotation"]) {
    const first = game === "trail" ? 5 : 4;
    const cap = game === "trail" ? 16 : 25;
    const round = (n, win) => {
      const cells = range(n);
      if (game === "rotation") return [cells, 1, win ? 1 : 0];
      return [cells, win ? (game === "trail" ? cells : cells.toReversed()) : [0, n]];
    };
    const clear = range(cap - first + 1).map(i => round(first + i, true));
    assert.deepEqual(circuitMetrics(game, clear), perfect);
    assert.equal(circuitMetrics(game, clear.slice(0, -1)), null);
    const fail = [round(first, true), round(first + 1, false), round(first, false)];
    assert.deepEqual(circuitMetrics(game, fail), {
      score: Math.round(90 * Math.sqrt(first / cap) + 10 / 3), accuracy: 100 / 3, ms: null,
    });
    assert.equal(circuitMetrics(game, [...fail, round(first - 1, true)]), null);
    assert.equal(circuitMetrics(game, [fail[0], fail[2], fail[1]]), null);
    fail[0][0][0] = 1;
    assert.equal(circuitMetrics(game, fail), null);
  }
  const out = [[0, 1, 2], [4]];
  for (const selection of [[0], [0, 0], [8, 1], [25]]) {
    assert.equal(circuitMetrics("positions", [[[0, 1, 2, 3], selection], out]), null);
  }
  assert.equal(circuitMetrics("rotation", [[[0, 1, 2, 3], 0, 4], [[1, 2, 3], 1, 3]]), null);
});

test("Daybreak ignores warm-ups and ties, validates repeated blocks and weights by probability gap", () => {
  const odds = [95, 90, 70, 50, 40, 30, 15, 10];
  const deck = [...Array(9).fill(odds).flat(), 95, 90, 50, 30, 15];
  const rows = deck.map((p, i) => [p, i < 16 || p === 50 ? null : p > 50]);
  assert.deepEqual(circuitMetrics("forecast", rows), perfect);
  rows[16][1] = null;
  assert.deepEqual(circuitMetrics("forecast", rows), {
    score: Math.round(100 * (3220 - 90) / 3220), accuracy: 5200 / 53, ms: null,
  });
  for (const [i, bad] of [[16, [95, "true"]], [7, [95, true]], [8, [10, false]], [74, [70, true]], [75, [95, true]]]) {
    assert.equal(circuitMetrics("forecast", rows.with(i, bad)), null);
  }
});

test("Pin Point requires stable retries, resets a streak on a miss, and changes every target after a set", () => {
  const set = range(pinsPerSet).map(i => {
    const turn = 2200 - 70 * Math.floor(i / 2);
    return [0, i % 2 ? 180 : -180, turn * 2.5];
  });
  const miss = [0, 180, 0];
  assert.deepEqual(circuitMetrics("safe", [set[0], miss, set[0]]), {score: 3, accuracy: 200 / 3, ms: null});
  assert.deepEqual(circuitMetrics("safe", [...set, [15, -165, 1100]]), perfect);
  assert.equal(circuitMetrics("safe", [...set, set[0]]), null);
  assert.equal(circuitMetrics("safe", [set[0], miss, [15, -165, 1100]]), null);
  for (const bad of [[30, -30, 30], [0, 180, 1100], [0, -180, -1], [10, -170, 0], [0, -180, Infinity]]) {
    assert.equal(circuitMetrics("safe", [bad]), null);
  }
  assert.equal(circuitMetrics("safe", Array(1001).fill([0, -180, 0])), null);
});

test("Air Reserve scores each pump by expected value and still rewards sound choices on bursts", () => {
  const rows = [2, 3, 4, 5, 6, 2, 3, 4, 5, 6].map(step => {
    const {values} = decisionMath.balloonValues(step);
    return [step, values.findIndex((v, n) => n > 0 && v === n * 10), 0];
  });
  assert.deepEqual(circuitMetrics("balloon", rows), perfect);
  rows[1] = [3, 2, 1];
  assert.deepEqual(circuitMetrics("balloon", rows), perfect);
  rows[2] = [4, 26, 1];
  assert.deepEqual(circuitMetrics("balloon", rows), {score: 90, accuracy: 90, ms: null});
  for (const bad of [[1, 2, 0], [3, 2, 1], [2, 1, 1], [2, 52, 1], [2, 0, 0]]) {
    assert.equal(circuitMetrics("balloon", rows.with(0, bad)), null);
  }
});

test("River Call replays visible cards, rejects impossible deals and awards the better decision regardless of river", () => {
  const rows = range(10).map(i => {
    const call = i % 2 === 0;
    const {our, board, pot, cost} = decisionMath.deal(call, i);
    return [[...our, ...board], pot, cost, Number(i === 2 ? !call : call)];
  });
  assert.deepEqual(circuitMetrics("poker", rows), {score: 90, accuracy: 90, ms: null});
  const [cards, pot, cost] = rows[0];
  for (const bad of [[cards.with(1, cards[0]), pot, cost, 0], [cards, 99, 13, 0],
                     [cards, 30, 35, 0], [cards, pot, cost, false], [cards.with(0, 52), pot, cost, 0]]) {
    assert.equal(circuitMetrics("poker", rows.with(0, bad)), null);
  }
  assert.equal(circuitMetrics("poker", rows.with(0, rows[1])), null);
});
