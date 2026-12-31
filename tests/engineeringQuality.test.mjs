import test from "node:test";
import assert from "node:assert/strict";
import { engineeringFinals } from "../lib/engineeringFinals.ts";
import { careers } from "../lib/careerPaths.ts";
import { calc, fmt, randomFor } from "../lib/mockItemsCore.ts";

const roles = careers.filter((c) => c.role === "engineering").map((c) => c.id);
const close = (a, b) =>
  assert.ok(Math.abs(a - b) < 1e-7, `${a} differs from ${b}`);

test("New engineering cases satisfy their balances and discrete boundaries", () => {
  const seen = new Set();
  for (let k = 5; k <= 20; k++) {
    const cases = new Map(
      roles.map((id) => [id, engineeringFinals(id, () => k)[4]]),
    );
    const check = (id, skill) => {
      const item = cases.get(id);
      const [name, prompt, value, working, errors] = item;
      assert.equal(name, skill);
      assert.match(prompt, /\?/);
      assert.ok(!seen.has(prompt));
      seen.add(prompt);
      assert.doesNotMatch(
        prompt + working,
        /NaN|undefined|Infinity|\d+\.\d{8}/,
      );
      const q = calc(randomFor(id, k), item);
      assert.deepEqual(q.choices, [value, ...errors].map(fmt));
      assert.equal(new Set(q.choices).size, 4);
      assert.ok(
        q.choices.every((choice) => Number.isFinite(+choice) && +choice >= 0),
      );
      cases.delete(id);
      return value;
    };
    const x = check("mechanical", "Spring stop with friction") / 100;
    close(5 * (0.8 + x) + 50 * x * x, 4 + (k * (k + 1)) / 2);
    const force = 1200 * check("automotive", "Traction envelope") + 10 * k;
    close(Math.max(force / 4000, (force * (k + 10)) / 80000), 1);
    const h = check("civil", "Trapezoidal channel") / 100;
    close(((2 + (2 + 2 * h)) / 2) * h, (2 * k * (20 + k)) / 200);
    const tension = check("structural", "Unequal cable slopes");
    close((tension * 4) / 5 + (((tension * 3) / 4) * 3) / 5, 25 * k);
    const lamps = check("electrical", "Parallel load limit");
    const voltage = (n) => (12 * (5 * k)) / (5 * k + n);
    assert.ok(voltage(lamps) >= 10 && voltage(lamps + 1) < 10);
    const tone = check("electronics", "Resolving a sampled tone");
    const alias = (f, rate) => Math.abs(f - rate * Math.round(f / rate));
    const possibles = Array.from(
      { length: 10 * k - 1 },
      (_, i) => i + 1 + 10 * k,
    );
    assert.deepEqual(
      possibles.filter(
        (f) => alias(f, 10 * k) === 3 * k && alias(f, 13 * k) === 4 * k,
      ),
      [tone],
    );
    let time = 8 * k - 1;
    while (time % 8) time++;
    time += 5;
    while (time % 6) time++;
    close(check("systems", "Clocked handoff"), time + 2);
    close(check("robotics", "Tool frame offset"), Math.hypot(4 * k, 3 * k + k));
    const remaining = check("chemical", "Sequential solvent extraction");
    const first = remaining + 2 * 2 * (remaining / 4);
    close(first + 4 * 2 * (first / 4), 6 * k);
    const bypass = check("environmental", "Filter bypass ceiling") / 100;
    close((100 * bypass + 20 * (1 - bypass)) / 2, 10 + k);
    const cost = Array.from(
      { length: 5 * k + 1 },
      (_, stored) => (stored / 3) * 12 + ((5 * k - 0.8 * stored) / 2) * 30,
    );
    close(check("energy", "Heat store tariff"), Math.min(...cost));
    close(
      (check("nuclear", "Detector live time") + 50) * (1 - 100 * k * 0.0002),
      100 * k,
    );
    const extension = check("materials", "Permanent gauge extension");
    close(((k / 10 - extension) / 200) * 100000 * 50, 10000);
    const parts = check("manufacturing", "Tool change boundary");
    const elapsed = (n) => 3 * n + 2 * Math.floor((n - 1) / 4);
    const limit = 14 * k + 3 * (1 + (k % 4)) + 1;
    assert.ok(elapsed(parts) <= limit && elapsed(parts + 1) > limit);
    close(
      (((check("aerospace", "Approach speed correction") + 4) / (5 * k)) ** 2 *
        9) /
        16,
      0.81,
    );
    const tide = (t) => 2 * (60 - Math.abs(t - 60));
    const times = Array.from({ length: 121 }, (_, i) => i);
    close(
      check("naval", "Tidal departure window"),
      times.filter(
        (t) => 160 + tide(t) >= 230 && 180 - 2 * k + tide(t + k) >= 230,
      ).length,
    );
    assert.equal(cases.size, 0);
  }
  assert.equal(seen.size, 256);
});
