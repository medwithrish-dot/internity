import assert from "node:assert/strict";
import test from "node:test";
import { financeFinals } from "../lib/financeFinals.ts";
import { calc, fmt, randomFor } from "../lib/mockItemsCore.ts";

test("Financing, execution and allocation cases hold across all scenario inputs", () => {
  const seen = new Set();
  for (let x = 4; x <= 9; x++) {
    const rows = new Map(
      ["banking", "markets"]
        .flatMap((id) => financeFinals(id, () => x))
        .map((row) => [row[0], row]),
    );
    const verify = (name, expected) => {
      const row = rows.get(name);
      const q = calc(randomFor(name, x), row);
      assert.ok(Math.abs(row[2] - expected) < 1e-8, name);
      assert.equal(q.choices[q.answer], fmt(expected), name);
      assert.equal(new Set(q.choices).size, 4, name);
      assert.ok(row[4].length >= 3, name);
      assert.ok(!seen.has(q.prompt), name);
      seen.add(q.prompt);
    };
    let debt = 0;
    while (51 + debt - 5 <= 3 * (20 + x) && (51 + debt) * 10 <= 800) debt++;
    verify("Competing debt limits", debt);
    const stockPrice = 7 + x;
    verify(
      "Share exchange collar",
      (x + 5) *
        (2 + Math.min(1.5 * stockPrice, Math.max(18, 1.25 * stockPrice))),
    );
    const oldEPS = (30 + x) / 20,
      newEPS = (30 + x - 40 * 0.05 * 0.75) / (20 - 40 / 8);
    verify("Buyback and lost interest", (100 * (newEPS - oldEPS)) / oldEPS);
    verify("Escrow release", 50 + Math.max(2, 15 - 2 * x) / 1.05);
    verify("Crossing two spreads", 10000 * (1.1 / 1.25 - 0.86 - x / 1000) - 20);
    verify(
      "Partial beta hedge",
      ((1.15 - 0.75) * (44 + x) * 1e6) / (5000 * 10),
    );
    verify("Forward carry", 100 + x + (100 + x) * 0.06 - 4 - 4 * 0.04 * 0.5);
    let payout = 0;
    const outcomes = [
      [10, x / 10],
      [-10, 1 - x / 10],
    ];
    for (const [d1, p1] of outcomes)
      for (const [d2, p2] of outcomes) {
        const end = 100 + d1 + d2;
        if (Math.max(100 + d1, end) < 110)
          payout += Math.max(0, end - 85) * p1 * p2;
      }
    verify("Barrier path dependence", payout);
    verify("Performance fee hurdle", 112 + 0.8 * (x - 4));
    verify("Redemption cash buffer", ((8 - (10 - x)) * 100) / 99);
    const benchmark = 0.6 * (x + 3) + 0.4 * 3,
      allocated = 0.4 * (x + 3) + 0.6 * 3;
    verify("Allocation versus selection", 100 * (allocated - benchmark));
    verify("Fund distribution priority", (92 + 0.8 * (2 * x - 2)) / 80);
  }
  assert.equal(seen.size, 72);
});

test("Financial exhibits stay narrow and match their seeded cases", () => {
  for (let x = 4; x <= 9; x++) {
    const qs = ["banking", "markets"]
      .flatMap((id) => financeFinals(id, () => x))
      .filter((row) => row[5])
      .map((row) => calc(randomFor(row[0], x), row));
    const exhibits = new Map(qs.map((q) => [q.skill, q.table]));
    for (const table of exhibits.values()) {
      assert.ok(table[0].length <= 3);
      for (const row of table) {
        assert.equal(row.length, table[0].length);
        assert.ok(row.every((t) => t.length > 0 && t.length <= 20));
      }
    }
    assert.deepEqual(exhibits.get("Allocation versus selection")[3], [
      "Benchmark return",
      String(x + 3) + "%",
      "3%",
    ]);
    assert.deepEqual(exhibits.get("Crossing two spreads")[2], [
      "£1",
      "$1.24",
      "$1.25",
    ]);
    assert.deepEqual(exhibits.get("Competing debt limits")[1], [
      "Debt",
      "£50m",
    ]);
    assert.equal(exhibits.get("Share exchange collar")[3][1], "1.25 shares");
  }
});
