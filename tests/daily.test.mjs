import { test } from "node:test";
import assert from "node:assert/strict";
import {
  dailyModes,
  cue,
  modeFor,
  londonDay,
  duration,
  gap,
  freshRun,
  expire,
  play,
  pumpRisk,
  pinAngle,
  summary,
  scoreRun,
  recordOnce,
  standings,
} from "../lib/dailyGame.ts";

const cycle = Array.from({ length: 9 }, (_, i) => "2026-12-" + (i + 10));
const dateFor = (id) => cycle.find((day) => modeFor(day).id === id);

// Keep the live simulation independent of the submission. Only the timestamps
// and key presses are available to the server when it checks the result.
function session(id) {
  const run = freshRun(dateFor(id));
  const moves = [];
  return {
    run,
    moves,
    press(ms, choice) {
      assert.equal(play(run, ms, choice), true, id + " at " + ms);
      moves.push([ms, choice]);
    },
    verify() {
      expire(run, duration);
      assert.deepEqual(scoreRun(run.day, moves), summary(run), id);
    },
  };
}

test("Same schedule for everyone, with UK daylight saving and midnight rollover", () => {
  assert.equal(londonDay(Date.parse("2026-06-12T23:00:00Z")), "2026-06-13");
  assert.equal(londonDay(Date.parse("2026-12-12T23:00:00Z")), "2026-12-12");
  assert.equal(duration, 120000);
  assert.equal(dailyModes.length, 9);
  assert.equal(new Set(cycle.map((day) => modeFor(day).id)).size, 9);
  for (const day of cycle) {
    assert.deepEqual(freshRun(day), freshRun(day));
    assert.equal(scoreRun(day, []), null);
  }
});

test("Seven reaction games reward accurate 220 ms responses and full holds with 100/100", () => {
  for (const id of [
    "relay",
    "filter",
    "detail",
    "switch",
    "sprint",
    "orbit",
    "signal",
  ]) {
    const { run, press, verify } = session(id);
    const limit = run.mode.limit;
    assert.ok(limit > 0);
    while (run.at + limit <= duration) {
      const q = cue(run.day, run.marks.length);
      if (q.answer === -1) expire(run, run.at + limit);
      else press(run.at + 220, q.answer);
    }
    verify();
    assert.equal(run.score, 100);
    assert.equal(run.until, duration);
    assert.equal(run.misses, 0);
    assert.ok(run.hits > 20);
  }
});

test("Timing, false starts, repeated misses and recovery use the circuit weights", () => {
  const { run, press, verify } = session("relay");
  const answer = () => cue(run.day, run.marks.length).answer;
  assert.equal(play(run, run.at - 1, answer()), false);
  press(run.at + 99, answer());
  assert.equal(run.score, 0);
  press(run.at + 100, answer());
  assert.equal(run.score, 67); // (0 + 2 × 100) / 3
  assert.equal(summary(run).recovered, 1);
  assert.equal(summary(run).afterMiss, 1);
  press(run.at + 1360, answer());
  assert.equal(run.score, 68); // halfway down the speed scale gives 70
  press(run.at + 200, 1 - answer());
  press(run.at + 200, 1 - answer());
  assert.equal(run.score, 39); // (0 + 200 + 70 + 0 + 0) / 7
  press(run.at + 200, answer());
  assert.equal(run.score, 52);
  verify();
  assert.equal(run.until, duration);
});

test("Signal Dock holds apply only when all four outside arrows are blank", () => {
  const { run, press, verify } = session("signal");
  let holds = 0;
  for (let i = 0; i < 36; i++) {
    const q = cue(run.day, i);
    const outside = q.cells.filter((_, j) => j !== 2);
    assert.ok([0, 1].includes(q.cells[2]));
    if (q.answer === -1) {
      assert.deepEqual(outside, [2, 2, 2, 2]);
      if (holds++ === 0) {
        press(run.at + 200, q.cells[2]);
        assert.equal(run.ok, false);
      } else {
        expire(run, run.at + 999);
        assert.equal(run.marks.length, i);
        expire(run, run.at + 1000);
        assert.equal(run.marks[i].points, 100);
      }
    } else {
      assert.ok(outside.every((n) => n === 0 || n === 1));
      assert.equal(q.answer, q.cells[2]);
      press(run.at + 610, q.answer);
      assert.equal(run.marks[i].points, 70);
    }
  }
  assert.ok(holds > 1);
  assert.equal(summary(run).wrongHolds, 1);
  assert.equal(run.until, duration - 5000);
  assert.equal(summary(run).median, 610);
  assert.equal(run.misses, 1);
  const sum = (holds - 1) * 100 + (36 - holds) * 70;
  const miss = run.marks.findIndex((m) => m.points === 0);
  const recovery = run.marks[miss + 1].points;
  assert.equal(run.score, Math.round((sum + recovery) / 37));
  verify();
});

test("Daily Signal Dock removes five seconds once per early tap, wrong arrow or timeout", () => {
  const { run, press, verify } = session("signal");
  const nextArrow = () => {
    while (cue(run.day, run.marks.length).answer === -1)
      expire(run, run.at + run.mode.limit);
    return cue(run.day, run.marks.length).answer;
  };
  const first = nextArrow();
  press(run.at + 99, first);
  assert.equal(run.falseStarts, 1);
  assert.equal(run.until, duration - 5000);
  assert.match(run.note, /−5 s/);
  const second = nextArrow();
  press(run.at + 300, 1 - second);
  assert.equal(run.until, duration - 10000);
  nextArrow();
  assert.equal(play(run, run.at + run.mode.limit, 0), false);
  assert.equal(run.timedOut, 1);
  assert.equal(run.until, duration - 15000);
  const fourth = nextArrow();
  press(run.at + 300, fourth);
  assert.equal(run.until, duration - 15000);
  verify();
});

test("Signal Dock stops at the final mistake if less than five seconds remain", () => {
  const { run, moves, press, verify } = session("signal");
  let last;
  while (run.at + 200 < run.until) {
    const answer = cue(run.day, run.marks.length).answer;
    last = run.at + 200;
    press(last, answer === 0 ? 1 : 0);
  }
  assert.equal(run.until, last);
  assert.ok(run.misses * 5000 > duration - last);
  assert.equal(play(run, last + 1000, 0), false);
  assert.equal(scoreRun(run.day, [...moves, [last + 1000, 0]]), null);
  verify();
});

test("A timed-out press cannot hit the next cue. Time away still incurs all missed prompts", () => {
  const { run, press, verify } = session("filter");
  const deadline = run.at + run.mode.limit;
  assert.equal(play(run, deadline, 0), false);
  assert.equal(run.misses, 1);
  press(run.at + 180, cue(run.day, 1).answer);
  assert.equal(run.score, 67);
  verify();
  assert.ok(run.misses > 40);
  assert.equal(run.hits, 1);
  assert.ok(run.at + run.mode.limit > duration);
  const done = summary(run);
  expire(run, duration * 2);
  assert.deepEqual(summary(run), done);
});

test("A burst costs that balloon and ten seconds, preserving banks and allowing more play", () => {
  const { run, press, verify } = session("balloon");
  assert.equal(play(run, 0, 1), false);
  for (let i = 0; i < 2; i++) {
    assert.equal(pumpRisk(run), 0);
    press(run.at, 0);
  }
  assert.ok(pumpRisk(run) > 0);
  assert.equal(run.score, 0);
  press(run.at, 1);
  assert.equal(run.score, 20);
  while (!run.misses) press(run.at, 0);
  assert.equal(run.pumps, 0);
  assert.equal(run.score, 20);
  assert.equal(run.until, 110000);
  assert.ok(summary(run).lost >= 20);
  assert.equal(run.balloons, 2);
  press(run.at, 0);
  press(run.at, 1);
  press(run.until - 1, 0);
  verify();
  assert.equal(run.score, 30); // unbanked points expire
  assert.equal(run.hits, 2);
  assert.equal(run.misses, 1);
});

test("A burst with under ten seconds left ends play at the burst, never before it", () => {
  const probe = session("balloon");
  while (!probe.run.misses) probe.press(probe.run.at, 0);
  const { run, moves, press, verify } = session("balloon");
  for (const [ms, side] of probe.moves.slice(0, -1)) press(ms, side);
  const burst = duration - 4300;
  press(burst, 0);
  assert.equal(run.until, burst);
  assert.equal(run.misses, 1);
  assert.equal(play(run, burst + 900, 0), false);
  assert.equal(scoreRun(run.day, [...moves, [burst + 900, 0]]), null);
  verify();
});

test("Pin Point retries the same pins, retains the peak and changes targets after level 15", () => {
  const { run, press, verify } = session("safe");
  const original = structuredClone(run.patterns);
  function hit() {
    const { target, turn } = run.patterns[run.pins];
    // Search the actual moving marker over one revolution in either direction.
    for (let ms = run.at; ms < run.at + turn; ms++) {
      if (Math.abs(pinAngle(run, ms) - target) < 1) {
        press(ms, 0);
        assert.equal(run.ok, true);
        return;
      }
    }
    assert.fail("Unreachable pin");
  }
  assert.equal(play(run, run.at, 1), false);
  hit();
  assert.equal(run.score, 1);
  hit();
  assert.equal(run.score, 2);
  hit();
  press(run.at, 0);
  assert.equal(run.pins, 0);
  assert.equal(run.score, 2);
  assert.deepEqual(run.patterns, original);
  for (let i = 0; i < 30; i++) hit();
  assert.equal(run.sets, 1);
  assert.equal(run.pins, 0);
  assert.equal(run.score, 16);
  assert.ok(run.patterns.every((p, i) => p.target !== original[i].target));
  hit();
  hit();
  press(run.at, 0);
  assert.equal(run.score, 17);
  assert.equal(run.sets, 1);
  assert.equal(run.pins, 0);
  assert.equal(run.until, duration);
  verify();
});

test("Daily runs reject fabricated totals, late or overlapping taps, and invalid actions", () => {
  const day = dateFor("balloon");
  for (const bad of [
    null,
    [],
    123,
    [[-1, 0]],
    [[duration, 0]],
    [[0, 0, 10]],
    [[0.1, 0]],
    [[0, -1]],
    [[0, 1]],
    [[0, 2]],
    Array(Math.ceil(duration / gap) + 1).fill([0, 0]),
    [
      [0, 0],
      [gap - 1, 1],
    ],
    [
      [0, 1],
      [0, 0],
    ],
  ])
    assert.equal(scoreRun(day, bad), null);
});
test("One result per player, rank ties, no invented percentiles", () => {
  const first = recordOnce([], { player: "a", score: 10 });
  assert.equal(recordOnce(first, { player: "a", score: 30 }), first);
  assert.equal(standings(first, "a").percentile, null);
  const rows = [
    ...first,
    { player: "b", score: 20 },
    { player: "c", score: 20 },
    { player: "d", score: -20 },
  ];
  const board = standings(rows, "b");
  assert.deepEqual(
    board.table.map((r) => r.rank),
    [1, 1, 3, 4],
  );
  assert.equal(board.percentile, 83.3);
  assert.equal(standings(rows.slice(1, 3), "b").percentile, 50);
  assert.equal(standings(rows, "d").percentile, 0);
  assert.equal(standings(rows, "e").percentile, null);
});
