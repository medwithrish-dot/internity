import { test } from "node:test";
import assert from "node:assert/strict";
import { keepResult, recentResults } from "../components/arcade/standings.js";
import { catalog, timedIds } from "../components/arcade/catalog.js";
test("rolling circuit keeps zero scores, evicts the oldest and gives each game equal weight", () => {
  const store = new Map();
  const previous = Object.getOwnPropertyDescriptor(globalThis, "localStorage");
  try {
    Object.defineProperty(globalThis, "localStorage", {
      configurable: true,
      value: {
        setItem: (k, v) => store.set(k, v),
        getItem: (k) => store.get(k),
      },
    });
    assert.equal(recentResults().score, null);
    assert.equal(
      keepResult("signal", { score: 200, accuracy: 90, ms: 110 }),
      false,
    );
    for (const score of [100, 80, 0, 40])
      keepResult("signal", { score, accuracy: score, ms: score ? 250 : null });
    const first = recentResults("signal");
    assert.equal(first.counts.signal, 3);
    assert.equal(first.best, 100);
    assert.equal(first.score, 40);
    assert.equal(first.accuracy, 40);
    assert.equal(first.ms, null);
    for (const g of catalog.slice(1))
      for (let i = 0; i < 3; i++)
        keepResult(g.id, {
          score: 90,
          accuracy: 80,
          ms: timedIds.includes(g.id) ? 300 : null,
        });
    assert.equal(recentResults().score, 85);
    assert.equal(recentResults().ms, null);
    for (let i = 0; i < 3; i++)
      keepResult("signal", { score: 90, accuracy: 80, ms: 240 });
    assert.equal(recentResults().ms, 280);
    assert.equal(recentResults().score, 90);
    assert.deepEqual(Object.values(recentResults().counts), Array(10).fill(3));
  } finally {
    if (previous) Object.defineProperty(globalThis, "localStorage", previous);
    else delete globalThis.localStorage;
  }
});
