import assert from "node:assert/strict";
import { test } from "node:test";
import { bank, exerciseId } from "../lib/bank.ts";
import { categories, levels, right } from "../lib/types.ts";

const added = bank.filter((q) => q.id.startsWith("field-"));
const entries = (slug) =>
  added.filter((q) => q.id.startsWith("field-" + slug + "-"));
const values = (slug) =>
  entries(slug).map((q) => (q.choices ? q.key : Number(q.key)));

test("Every subject supplies the easy, medium, hard and expert preview mix", () => {
  const required = [2, 2, 2, 1];
  assert.equal(required.length, levels.length);
  for (const [cat, name] of categories.entries()) {
    for (const [level, min] of required.entries()) {
      const rows = bank.filter((q) => q.cat === cat && q.level === level);
      assert.ok(
        new Set(rows.map((q) => exerciseId(q.id))).size >= min,
        name + " " + levels[level],
      );
    }
  }
});

test("New cases have distinct stems, stable references, graded answers and usable tables", () => {
  assert.equal(added.length, 320);
  assert.deepEqual(
    categories.map((_, cat) => added.filter((q) => q.cat === cat).length),
    [48, 40, 42, 36, 40, 40, 32, 42],
  );
  assert.equal(
    new Set(added.map((q) => q.text.replace(/\d+/g, "#"))).size,
    320,
  );
  for (const q of added) {
    assert.match(q.id, /^field-[a-z]+-\d+$/);
    assert.ok(right(q, q.key) && q.hint && q.why);
    if (q.choices) {
      assert.ok(q.choices.every((x) => x.trim() && x.length <= 100));
      assert.equal(
        new Set(q.choices.map((x) => x.toLowerCase().trim())).size,
        q.choices.length,
      );
    } else assert.ok(Number.isFinite(Number(q.key)) && q.unit);
    if (q.table)
      assert.ok(
        q.table.every(
          (row) =>
            row.length === q.table[0].length && row.every((s) => s.trim()),
        ),
      );
  }
});

test("Reconcile operational scenarios with independent totals", () => {
  assert.deepEqual(values("rail"), [
    30,
    108,
    100,
    (6 * 90 + 4 * 162 + 5 * 80) * 1.5 * 5,
  ]);
  assert.deepEqual(values("orchard"), [
    27,
    28,
    Math.floor(761 / 8) - 47 - 28 - 19,
    10.47,
  ]);
  assert.deepEqual(values("festival"), [
    240,
    55.56,
    400 * 27 + 280 * 15 + 40 * 3,
    18.58,
  ]);
  assert.deepEqual(values("recycling"), [
    10,
    240,
    24,
    12 * 90 - 15 * 50 - (9 * 90 - 15 * 45),
  ]);
  assert.deepEqual(values("turbine"), [90, 36, 8.1, 10]);
  assert.deepEqual(values("rates"), [10, 20, 101.67, 44]);
  assert.deepEqual(values("print"), [25, 32, 64.8, 60]);
  assert.deepEqual(values("allocations"), [10000, 4000, 17400, 23000]);
  assert.deepEqual(values("production"), [0, 32, 4, 11]);
  assert.deepEqual(values("queues"), ["A and B", 15, 9, 90]);
  assert.deepEqual(values("warehouse"), [
    65,
    15,
    "5 from Ash and 10 from Fir to Elm",
    3,
  ]);
  const options = Array.from({ length: 16 }, (_, mask) =>
    [900, 1600, 1300, 600].reduce(
      ([cost, saving], price, i) =>
        (mask >> i) & 1
          ? [cost + price, saving + [9000, 16000, 14000, 3000][i]]
          : [cost, saving],
      [0, 0],
    ),
  );
  assert.deepEqual(values("water"), [
    5,
    "Pipes",
    Math.min(...options.filter((x) => x[1] >= 24000).map((x) => x[0])),
    Math.max(...options.filter((x) => x[0] <= 2300).map((x) => x[1])),
  ]);
});

test("Exhaustive route and capacity searches agree with the quantitative cases", () => {
  const paths = Array.from({ length: 128 }, (_, i) =>
    i.toString(2).padStart(7, "0"),
  ).filter((p) => p.split("1").length === 4);
  const fountain = (p) => p.slice(0, 3).split("1").length === 2;
  assert.deepEqual(values("paths"), [
    paths.length,
    paths.filter((p) => p.startsWith("1") && p.endsWith("1")).length,
    paths.filter(fountain).length,
    paths.filter((p) => !fountain(p) || p[2] === "1").length,
  ]);
  const feasible = [];
  for (let a = 0; a <= 24; a++)
    for (let b = 0; b <= 18; b++)
      if (2 * a + b <= 24 && a + 2 * b <= 18) feasible.push([a, b]);
  assert.deepEqual(values("loading"), [
    12,
    8,
    Math.max(...feasible.map(([a, b]) => a + b)),
    Math.max(...feasible.map(([a, b]) => 4 * a + 5 * b)),
  ]);
  assert.deepEqual(values("draws"), [30, 33.33, 26, 71.43]);
  assert.deepEqual(values("dice"), [25, 40, 26.67, 7.75]);
  assert.deepEqual(values("rewards"), [5, 25, 48.8, 7.5]);
  assert.deepEqual(values("alerts"), [10, 51.28, 95.2, 83.33]);
  assert.deepEqual(values("badges"), [56, 30, 35, 5 * (21 - 6)]);
  assert.deepEqual(values("timing"), [6, 24, 6, 0]);
  assert.deepEqual(values("mixture"), [12, 20, 47.5, 16.88]);
  assert.deepEqual(values("statistics"), [8, 0.5, 1, 19]);
});

test("Check feasible orders and conditional placements against independent schedules", () => {
  const reference = {
    ferry: "ABCD ADBC BCAD BCDA",
    gallery: "ABCD ADCB BADC DABC",
    heats: "ABDC ADBC ACDB ADCB",
    shelves: "BACD BADC BCDA BDCA",
    signals: "ABDC DBAC BDCA DBCA",
    sections: "BADC DABC",
    films: "ABCD ADCB DABC",
    keys: "ABCD BACD DBAC DBCA",
    pitches: "BACD BADC BDAC",
    delivery: "ABDC ADBC DABC DCBA",
  };
  const ordinal = ["first", "second", "third", "fourth"];
  for (const [id, orders] of Object.entries(reference)) {
    const [possible, count, positions, conditional] = entries(id);
    const names = possible.text.split("for ")[1].slice(0, -1).split(", ");
    const schedules = orders
      .split(" ")
      .map((line) => [...line].map((c) => names["ABCD".indexOf(c)]));
    assert.equal(+count.key, schedules.length, id);
    assert.deepEqual(
      possible.choices.filter((choice) =>
        schedules.some((row) => row.join(" → ") === choice),
      ),
      [possible.key],
      id,
    );
    const target = positions.text.split("for ")[1].slice(0, -1);
    assert.equal(
      positions.key,
      ordinal
        .filter((_, j) => schedules.some((row) => row[j] === target))
        .join(" or "),
      id,
    );
    const [, name, position, desired] = conditional.text.match(
      /^If (\w+) is (\w+), which is (\w+)/,
    );
    assert.deepEqual(
      schedules
        .filter((row) => row[ordinal.indexOf(position)] === name)
        .map((row) => row[ordinal.indexOf(desired)]),
      [conditional.key],
      id,
    );
  }
});

test("Check technical examples and spatial transitions", () => {
  assert.deepEqual(values("depth"), [
    100,
    (100 * 201 + 150 * 203) / 250,
    (150 * 2 + 50 * 5) / 100,
  ]);
  assert.deepEqual(values("fundunits"), [500000, 8, 16.2]);
  assert.deepEqual(values("interest"), [6, 1.5, 3]);
  assert.deepEqual(values("splitdata"), [131, 68.57, 138]);
  assert.deepEqual(values("demand"), [1320, 1800, 20]);
  assert.deepEqual(values("throughput"), [60, 120, 180]);
  assert.deepEqual(values("excess"), [0, 900, 600]);
  assert.deepEqual(values("dilution"), [3, 10, 5.45]);
  const arrows = entries("arrows")[0].table.slice(1);
  let current = "A",
    steps = 0;
  do {
    current = arrows.find((r) => r[0] === current)[steps % 2 ? 1 : 2];
    steps++;
  } while (current !== "A" && steps < 20);
  assert.equal(steps, values("arrows")[4]);
  assert.deepEqual(values("beads"), ["□", 7, 4, 4, 60]);
});
