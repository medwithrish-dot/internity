import { test } from "node:test";
import assert from "node:assert/strict";
import { bank, generate } from "../lib/bank.ts";
import { build } from "../lib/assessment.ts";
import {
  practiceProgress,
  resumable,
  bankSummary,
  resumeLinks,
} from "../lib/practice.ts";
import { dataCases } from "../lib/dataCases.ts";

test("bank progress counts checked or submitted exercises once per category, across variants and old sessions", () => {
  const q = generate(2)[0],
    variant = generate(3)[0],
    other = bank.find((item) => item.cat !== q.cat);
  const first = {
    id: "old",
    mode: "Learn",
    questions: [q],
    answers: [q.key],
    start: 1,
    end: 2,
    checked: [],
    saved: [],
  };
  const live = {
    ...first,
    id: "new",
    questions: [variant, other],
    answers: ["1", other.key],
    end: 0,
    start: 202,
    checked: [0],
  };
  const history = [
    live,
    ...Array.from({ length: 105 }, (_, i) => ({
      ...first,
      answers: [""],
      end: i + 3,
    })),
    first,
  ];
  const progress = practiceProgress(history);
  const summary = bankSummary(
    [q, variant, other].map((item) => ({ ...item, ...progress(item.id) })),
  );
  assert.equal(summary.completed, 1);
  assert.equal(summary.total, 2);
  assert.equal(summary.rows[q.cat].completed, 1);
  assert.equal(summary.rows[other.cat].completed, 0);
  assert.equal(resumeLinks(history)(q.id), "/session/new?question=0");
  assert.equal(practiceProgress(history.slice(1))(variant.id).result, true);
  assert.equal(
    practiceProgress([{ ...live, mode: "Exam" }])(q.id).result,
    undefined,
  );
  const all = bankSummary(bank.map((item) => ({ ...item, result: false })));
  assert.ok(
    all.rows.every((row) => row.completed === row.total && row.total > 0),
  );
  assert.equal(all.completed, bank.length);
});

test("retired items cannot reuse bookmarks and results reflect completion order", () => {
  const ids = new Set(bank.map((q) => q.id));
  for (const n of [26, 27, 28, 29, 30, 31, 32, 33, 41, 42, 43, 44, 45, 46])
    assert.ok(!ids.has("v1-fixed-" + n));
  assert.equal(bank.find((q) => q.id === "v1-fixed-34").skill, "Accounting");
  const q = generate(2)[0],
    v = generate(3)[0];
  const progress = practiceProgress([
    { end: 25, questions: [q], answers: ["1"], saved: [0] },
    { end: 50, questions: [v], answers: [v.key], saved: [] },
    { end: 0, questions: [q], answers: ["0"], saved: [] },
  ]);
  assert.deepEqual(progress(bank[0].id), { result: true, saved: true });
  const set = { id: "unfinished", deadline: 0, end: 0 };
  assert.equal(
    resumable([{ game: "g" }, { end: 1 }, { deadline: 100 }, set], 100),
    set,
  );
});

test("each reading has all verdicts at the same level and fresh passages come first", () => {
  const reading = bank.filter((q) => q.cat === 2);
  const passages = new Set(reading.map((q) => q.context));
  assert.equal(passages.size, 33);
  for (const passage of passages) {
    const items = reading.filter((q) => q.context === passage);
    assert.equal(new Set(items.map((q) => q.level)).size, 1);
    assert.equal(new Set(items.map((q) => q.key)).size, 3);
  }
  for (let seed = 0; seed < 12; seed++) {
    const session = build(
      {
        mode: "Learn",
        count: 40,
        cat: 2,
        role: 0,
        skill: "",
        seconds: 0,
        level: -1,
        calculator: false,
      },
      seed,
      "x",
      1,
    );
    assert.equal(
      new Set(session.questions.slice(0, 33).map((q) => q.context)).size,
      33,
    );
    assert.equal(session.questions.length, 40);
  }
});
test("business cases agree with independent numeric fixtures", () => {
  const fixtures = {
    funnel: [25, 23.64, 48, 3.33],
    support: [32, 35, 9.38, 23],
    event: [2840, 5, 2030, 24],
    project: [2850, 2880, 32.43, 80],
    stock: [51, 948, 8, 6],
    cohorts: [50, 188, 15, 18.75],
    travel: [432, 92, 156.8, 28.8],
    production: [324, 45, 15.56, 4],
  };
  for (const [name, values] of Object.entries(fixtures))
    values.forEach((expected, i) => {
      const id = "data-" + name + "-" + i;
      const q = dataCases.find((q) => q.id === id);
      assert.ok(q.table.every((row) => row.length === q.table[0].length));
      assert.equal(Number(q.key), expected, id);
    });
});
test("all matrix rules yield their keyed tile", () => {
  const matrices = bank.filter((q) => q.skill === "Shape matrices");
  assert.equal(matrices.length, 12);
  const rules = [
    (d) => d[3],
    (d) => d[4],
    (d) => d[0],
    (d) => 5 - d[6] - d[7],
    (d) => d[7],
    (d) => d[2],
    (d) => d[2],
    (d) => d[5],
    (d) => (d[5] + 1) % 4,
    (d) => d[0],
    (d) => 6 - d[2] - d[5] - d[7],
    (d) => (d[5] + 2) % 4,
  ];
  matrices.forEach((q, i) => {
    assert.equal(q.diagram.length, 8);
    assert.equal(
      q.key,
      ["Circle", "Triangle", "Square", "Diamond"][rules[i](q.diagram)],
      q.text,
    );
  });
});
test("enumerate schedules, assignments, panels and routes", () => {
  function permutations(chars) {
    return chars.length
      ? [...chars].flatMap((c) =>
          permutations(chars.replace(c, "")).map((t) => c + t),
        )
      : [""];
  }
  const talks = permutations("RSDF").filter(
    (x) =>
      x.includes("RS") && x.indexOf("D") < x.indexOf("F") && !x.endsWith("F"),
  );
  assert.deepEqual(talks, ["DFRS"]);
  const floors = permutations("ALDS").filter(
    (x) =>
      x.includes("AL") && x.indexOf("D") > x.indexOf("L") && !x.startsWith("S"),
  );
  assert.deepEqual(floors.sort(), ["ALDS", "ALSD"]);
  const panels = new Set(
    permutations("ABCDE")
      .map((x) => x.slice(0, 3).split("").sort().join(""))
      .filter(
        (x) =>
          x.includes("E") &&
          !x.includes("AB") &&
          (!x.includes("C") || x.includes("D")),
      ),
  );
  assert.deepEqual(panels, new Set(["ADE", "BDE", "CDE"]));
  const routes = permutations("BCDEF").filter(
    (x) => x[2] === "D" && x.includes("BC") && x.indexOf("F") < x.indexOf("E"),
  );
  assert.deepEqual(routes.sort(), ["BCDFE", "FEDBC"]);
  const expected = {
    talks: ["Design", "2", "Finance then Research", "11:15"],
    floors: ["Audit", "3", String(floors.length), "Sales"],
    panels: ["Cy and Dev", "Dev", String(panels.size), "Cy"],
    courier: ["Florist", "4 and 5", "Bank", "2"],
  };
  for (const [name, values] of Object.entries(expected))
    values.forEach((value, i) =>
      assert.equal(
        bank.find((q) => q.id === "reason-" + name + "-" + i).key,
        value,
      ),
    );
});
test("calculation variants vary answers and workplace choices avoid length giveaways", () => {
  const variants = Array.from({ length: 12 }, (_, i) => generate(i));
  variants[0].forEach((q, j) =>
    assert.ok(new Set(variants.map((v) => v[j].key)).size > 1, q.text),
  );
  for (const n of [3, 4, 7, 12, 14]) {
    const qs = variants[n - 3],
      num = (i) => Number(qs[i].key);
    assert.equal(num(0), 100 - 1.25 * (n + 9));
    assert.equal(num(5), (n + 37) / 5);
    assert.equal(num(7), 30 + 10 * ((n - 3) % 5));
    assert.ok(qs[7].why.includes("gives " + num(7) + "%"));
    assert.equal(num(18), Number(String((n * 11 + 4) * 63 * 49).slice(-1)));
  }
  for (const prefix of ["work-", "case-"]) {
    const items = bank.filter((q) => q.cat === 6 && q.id.startsWith(prefix));
    const ranks = items.map(
      (q) => q.choices.filter((c) => c.length < q.key.length).length,
    );
    for (const rank of [0, 1, 2])
      assert.ok(ranks.includes(rank), prefix + " missing rank " + rank);
  }
});
test("options vary across attempts without changing the catalogue or the answer", () => {
  const q = bank.find((q) => q.skill === "Shape matrices"),
    original = [...q.choices];
  const orders = new Set();
  for (let i = 1; i <= 15; i++) {
    const session = build(
      {
        mode: "Learn",
        cat: -1,
        role: 0,
        level: -1,
        count: 1,
        selection: [q.id],
        seconds: 0,
        skill: "",
        calculator: false,
      },
      i,
      "test",
      0,
    );
    const item = session.questions[0];
    assert.equal(item.key, q.key);
    orders.add(item.choices.indexOf(q.key));
  }
  assert.ok(orders.size >= 3);
  assert.deepEqual(q.choices, original);
});
