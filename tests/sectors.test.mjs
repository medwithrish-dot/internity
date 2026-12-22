import { test } from "node:test";
import assert from "node:assert/strict";
import { sectors } from "../lib/sectors.ts";
import { preview } from "../lib/expansion.ts";
test("case evidence, answer precision, dates and denominators", () => {
  const cases = Object.groupBy(sectors, (q) => q.collection);
  for (const [name, items] of Object.entries(cases)) {
    const exhibits = items[0].exhibits;
    assert.ok(exhibits.length >= 6 && exhibits.length <= 12, name);
    for (const q of items) {
      assert.ok(q.cells.length, q.text);
      assert.equal(q.exhibits, exhibits);
      for (const cell of q.cells) {
        const rows = exhibits[cell.charCodeAt(0) - 65].rows;
        assert.ok(rows[+cell[1] || 0][+cell[3] || 0], cell);
      }
      if (!q.choices) assert.match(q.key, /^-?\d+(\.\d{1,2})?$/);
    }
  }
  const check = (slug, n, key) =>
    assert.equal(
      sectors.find((q) => q.id === "brief-" + slug + "-" + n).key,
      String(key),
    );
  check("larch", 2, 8400);
  check("larch", 3, 259.2);
  check("larch", 4, 67.5);
  check("moorlight", 6, 50 + 9 + 75);
  check("ivory-dock", 7, 700);
  check("baytree", 1, 300);
  check("baytree", 3, 39);
  check("firth-freight", 1, 432 * 3);
  check("silver-may", 3, 148);
  check("copper-film", 2, 179);
  check("quarry", 2, 9 * 4.5 + 13.8 * 5);
  check("bramble", 3, 3);
  check("prism-field", 3, 9.84);
  check("arc-light", 2, 1.55);
  check("reed-road", 2, 125);
  check("oakstead", 3, 11.5);
  check("rockpool", 2, 18 * 20);
  check("oriel", 3, 96 * 23 - 720 - 320);
  check("central-loom", 5, 240 * 855 * 0.04);
  check("ash-row", 5, 880 - 660 - 13.2);
  check("holme-cross", 7, 110 * 0.0075 * 500);
  check("fox-path", 6, 10);
  check("red-acre", 3, 7.36);
  check("marsh-house", 5, 200 * 44 * 128 - 190 * 44 * 138);
  check("otter-pool", 1, 44);
  check("north-fern", 3, 23520 + 24000);
  check("hill-circuit", 4, 162 * 110);
  check("stave-hill", 2, 54.65);
  check("pale-water", 3, 18440 * 0.75);
  check("blue-stone", 2, 115.5 - 114);
  check("phoenix-vale", 6, 10 + 36 - 25 - 12);
  check("russet-grove", 4, 26.32);
  check("green-barn", 3, 2 + 3);
  check("whitby-row", 3, 50 + 0.4 * 1755);
  check("bracken-quay", 4, 15);
  check("indigo-span", 4, -5.6);
  check("pollen-gate", 6, 156 * 2.5);
  check("rowan-bench", 4, 26.7);
  const data = preview.filter((q) => q.exhibits);
  assert.equal(data.length, 335);
  assert.equal(
    data.filter((q) => new Set(q.cells.map((c) => c[0])).size >= 2).length,
    300,
  );
  assert.deepEqual(
    Object.values(cases).map((group) => group.at(-1).key),
    [
      126,
      444,
      254,
      282.6,
      5.44,
      70.45,
      180,
      1.5,
      1.88,
      1.1,
      15.31,
      6.25,
      2600,
      24.55,
      -9350,
      8.7,
      6.9,
      "Lead",
      1.35,
      26.29,
      232.49,
      15.49,
      1990,
      21280,
      19.26,
      8.1,
      "Both have a shortfall, Q1 is closer",
      1.6,
      12500,
      2.08,
      31.5,
      116.5,
      "People",
      8.79,
      0.75,
    ].map(String),
  );
  assert.equal(new Set(data.map((q) => q.collection)).size, 40);
  assert.deepEqual(
    [0, 1, 2].map((level) => data.filter((q) => q.level === level).length),
    [2, 120, 213],
  );
  const normalised = data.map((q) =>
    q.text.toLowerCase().replace(/[0-9.,]+/g, "#"),
  );
  assert.equal(new Set(normalised).size, data.length);
});
