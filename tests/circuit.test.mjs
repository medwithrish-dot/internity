import { test } from "node:test";
import assert from "node:assert/strict";
import { polygon } from "../components/arcade/art.js";
import { band } from "../components/arcade/catalog.js";
import {
  deadlines,
  focusScore,
  makeFilter,
  makeSignal,
  makeSwitch,
  playFocus,
  speedMark,
} from "../components/arcade/focus.js";
import { dialTravel, pinSet } from "../components/arcade/learning.js";
import { percentile, rankScore, scoreAgainst } from "../components/arcade/profile.js";

function draws(...values) {
  return () => {
    assert.ok(values.length, "unexpected extra random draw");
    return values.shift();
  };
}

test("Signal Dock has a one-third hold chance and all 32 independent full rows", () => {
  for (const centre of [0, 1]) {
    const draw = centre ? .5 : .5 - Number.EPSILON;
    assert.deepEqual(makeSignal(draws(1/3 - Number.EPSILON, draw)), {
      cells: [2, 2, centre, 2, 2], answer: -1,
    });
  }
  for (let bits = 0; bits < 32; bits++) {
    const cells = Array.from({ length: 5 }, (_, i) => (bits >> i) & 1);
    const random = cells.map(d => d ? .5 : .5 - Number.EPSILON);
    const row = makeSignal(draws(1/3, ...random));
    assert.deepEqual(row, { cells, answer: cells[2] });
  }
});

test("bubbles occupy the first fifth of draws and only striped triangles pass inspection", () => {
  const cases = [
    [[0, 0.5], "disc", "bubble", 1],
    [[0.2 - Number.EPSILON, 0.49], "triangle", "bubble", 1],
    [[0.2, 0.49], "triangle", "stripe", 0],
    [[0.2, 0.5, 0], "disc", "stripe", 1],
    [[0.5, 0.6, 1 / 3], "triangle", "plain", 1],
    [[0.99, 0.8, 2 / 3], "disc", "plain", 1],
  ];
  for (const [random, shape, fill, answer] of cases) {
    assert.deepEqual(makeFilter(draws(...random)), { shape, fill, answer });
  }
});

test("top polygons test parity and bottom polygons test regularity at every size", () => {
  for (let sides = 3; sides <= 8; sides++) {
    const size = (sides - 2.5) / 6;
    const top = makeSwitch(draws(0.49, size));
    assert.deepEqual(top, {
      top: true, sides, irregular: false, answer: sides % 2 ? 0 : 1,
    });
    for (const irregular of [false, true]) {
      const bottom = makeSwitch(draws(0.5, size, irregular ? 0.49 : 0.5));
      assert.deepEqual(bottom, {
        top: false, sides, irregular, answer: irregular ? 0 : 1,
      });
      // Check what the player sees as well as the generated answer.
      const points = polygon(sides, irregular).match(/points="([^"]+)"/)[1]
        .trim().split(/\s+/).map((p) => p.split(",").map(Number));
      assert.equal(points.length, sides);
      const edges = points.map(([x, y], i) => {
        const [x2, y2] = points[(i + 1) % sides];
        return Math.hypot(x2 - x, y2 - y);
      });
      const spread = Math.max(...edges) - Math.min(...edges);
      assert.ok(irregular ? spread > 1 : spread < 1e-8);
    }
  }
});

test("speed marks reject false starts and timeouts, then reward faster correct responses", () => {
  assert.deepEqual(deadlines, { signal: 1000, filter: 1500, switch: 3000 });
  for (const limit of Object.values(deadlines)) {
    assert.equal(speedMark(99, limit), 0);
    assert.equal(speedMark(100, limit), 100);
    assert.equal(speedMark(220, limit), 100);
    assert.equal(speedMark((220 + limit) / 2, limit), 70);
    assert.equal(speedMark(limit - 1, limit), 40);
    assert.equal(speedMark(limit, limit), 0);
    assert.equal(speedMark(limit + 1, limit), 0);
  }
});

test("signal input accepts 1 and 0, ignores 2 and rewards holds only when required", (t) => {
  // Simulate a single trial using the same callbacks as the game clock.
  function play(hold, centre, key, ms) {
    const random = t.mock.method(Math, "random", hold
      ? draws(0, centre, 0)
      : draws(.9, 0, 1/2, centre, 1/2, 0, 0));
    let now = 0, advance, respond, timeout, result;
    try {
      playFocus({
        stage: { querySelector: () => ({}), querySelectorAll: () => [{}, {}] },
        hud() {},
        now: () => now,
        keys: (fn) => { respond = fn; },
        after: (fn) => { advance = fn; },
        timer: (limit, fn) => { assert.equal(limit, 1000); timeout = fn; },
        stopTimer: () => { timeout = null; },
        end: (value) => { result = value; },
      }, "signal", 1);
    } finally {
      random.mock.restore();
    }
    advance();
    assert.equal(respond("2"), false);
    now = ms;
    if (key) respond(key);
    else timeout();
    advance();
    return result.score;
  }
  assert.equal(play(false, 0, "1", 220), 100);
  assert.equal(play(false, 0.8, "0", 610), 70);
  assert.equal(play(false, 0.8, "1", 200), 0);
  assert.equal(play(false, 0, "1", 99), 0);
  assert.equal(play(false, 0, null, 1000), 0);
  assert.equal(play(true, 0, null, 1000), 100);
  assert.equal(play(true, 0.8, "0", 200), 0);
});

test("each round straight after a miss carries double weight, including another miss", () => {
  const score = (...marks) => focusScore(marks.map(points => ({ points })));
  assert.deepEqual(score(100, 40, 70), { score: 70, afterMiss: 0, recovered: 0, longest: 0 });
  assert.deepEqual(score(100, 0, 70), { score: 60, afterMiss: 1, recovered: 1, longest: 1 });
  assert.deepEqual(score(0, 0, 0, 100, 100, 100), { score: 44, afterMiss: 3, recovered: 1, longest: 3 });
  assert.deepEqual(score(0, 100, 0, 100, 0, 100), { score: 67, afterMiss: 3, recovered: 3, longest: 1 });
  assert.deepEqual(score(100, 0), { score: 50, afterMiss: 0, recovered: 0, longest: 1 });
  assert.deepEqual(score(0, 0), { score: 0, afterMiss: 1, recovered: 0, longest: 2 });
});

test("Pin Point keeps 15 pairs of pins and replaces every target after a clear", () => {
  const first = pinSet(), next = pinSet(first);
  assert.equal(first.length,30);
  first.forEach((pin,i)=>{
    assert.equal(pin.level,1+Math.floor(i/2));
    assert.equal(pin.dir,i%2?-1:1);
    assert.ok(pin.width>=28 && pin.turn>=1200);
    assert.notEqual(pin.target,next[i].target);
  });
});

test("Pin Point is steady on lock 1 then surges and slows on the same path each lap", () => {
  for (let lock=1; lock<=15; lock++) {
    const speeds=[];
    let last=0;
    for (let i=1; i<=360; i++) {
      const angle=dialTravel(lock, i/360);
      assert.ok(angle>last);
      assert.ok(Math.abs(dialTravel(lock, i/360+1)-angle-360)<1e-8);
      speeds.push(angle-last);
      last=angle;
    }
    assert.ok(Math.abs(last-360)<1e-8);
    if(lock===1) assert.ok(speeds.every(x => Math.abs(x-1)<1e-8));
    else assert.ok(Math.max(...speeds)>1.4 && Math.min(...speeds)<.8);
  }
});

test("practice bands and modelled percentiles use separate thresholds", () => {
  assert.deepEqual([54, 55, 74, 75, 89, 90].map(band), [
    "Keep practising", "Developing", "Developing", "Strong", "Strong", "Excellent",
  ]);
  assert.equal(percentile(0), 0);
  assert.equal(percentile(65), 50);
  assert.equal(percentile(72.5), 62.5);
  assert.equal(percentile(98), 99);
  assert.equal(percentile(100), 99.99);
  assert.deepEqual([98.99, 99, 99.989, 99.99, 100].map(rankScore), [98, 99, 99, 100, 100]);
});

test("comparison percentiles give half credit for ties, including perfect scores", () => {
  const group = [...Array(30).fill(90), ...Array(30).fill(50), ...Array(40).fill(70)];
  assert.equal(percentile(49, group), 0);
  assert.equal(percentile(60, group), 30);
  assert.equal(percentile(70, group), 50);
  assert.equal(percentile(91, group), 100);
  assert.equal(scoreAgainst(91,group),99);
  assert.equal(scoreAgainst(100,Array(9999).fill(90)),99);
  assert.equal(scoreAgainst(100,Array(10000).fill(90)),100);
  assert.equal(percentile(100, Array(100).fill(100)), 50);
  assert.equal(rankScore(percentile(100, [...Array(99).fill(85), 100])), 99);
});
