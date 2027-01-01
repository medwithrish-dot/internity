import test from "node:test";
import assert from "node:assert/strict";
import { careers, findCareer } from "../lib/careerPaths.ts";
import { questionKey } from "../lib/questionRotation.ts";
import { planAssessment } from "../lib/planAssessment.ts";

test("engineering warm-ups require two steps and interpolate in both directions", () => {
  const skills = new Set(),
    slopes = new Set();
  for (let seed = 1; seed <= 80; seed++) {
    const paper = planAssessment(findCareer("mechanical"), "Dyson", seed);
    const opening = paper.slice(0, 4);
    assert.ok(
      opening.some((q) =>
        [
          "Battery endurance",
          "Indicator pulse",
          "Data packets",
          "Conveyor pitch",
          "Wheel slip",
          "Sampling interval",
          "Reading a gauge",
          "Gear train",
          "Return journey",
        ].includes(q.skill),
      ),
    );
    for (const q of opening) {
      skills.add(q.skill);
      if (q.skill === "Reading a gauge") {
        const g = q;
        const [[x, y], [u, v]] = g.table.slice(1).map((row) => row.map(Number));
        const target = Number(g.prompt.match(/\d+/)[0]);
        assert.equal(
          Number(g.choices[g.answer]),
          y + ((v - y) * (target - x)) / (u - x),
        );
        slopes.add(Math.sign(v - y));
        continue;
      }
      const [a, b, c, d, e, f] = q.prompt.match(/\d+/g).map(Number);
      const answer = {
        "Reference error": c - a,
        "Missing trial": a * b - d - e - f,
        "Inspection threshold": (b * (100 - a)) / 100 - c,
        "Calibration mass": (c - a) / b,
        "Conveyor pitch": (a * b) / 60,
        "Wheel slip": (a * b * c) / 10000,
        "Panel border": (a - 2 * c) * (b - 2 * c),
        "Drain gradient": c - (a * d * 100) / b,
        "Tank drawdown": a / 2 / (b - c),
        "Dilution target": (a * b) / c - a,
        "Indicator pulse": (a * b) / c,
        "Data packets": a * (b + c) * d,
        "Battery endurance": (a * (1 - b / 100) * 60) / c,
        "Sampling interval": (b * 1000 - c) / a,
        "Heat recovery": a * (1 - b / 100) * 500,
        "Scaled drawing": (b * b * c * d) / 10000,
        "Production target": (a / b) * (1 + c / 100) * d,
        "Process loss": c / ((1 - a / 100) * (1 - b / 100)),
        "Material yield": b / (1 - a / 100) / c,
        "Return journey": (2 * a) / (a / b + a / c + d),
        "Bracing length": Math.hypot(a, b) + 2 * c,
        "Gear train": (a * c * 1.5) / b,
        "Load distribution": ((c * (a + b)) / (b - a)) * 1.25,
      }[q.skill];
      assert.ok(
        Math.abs(Number(q.choices[q.answer]) - answer) < 0.0001,
        q.prompt,
      );
    }
  }
  assert.equal(skills.size, 24);
  assert.equal(slopes.size, 2);
});
test("law and engineering starters include four independently checked specialist calculations", () => {
  const specialist = {
    law: {
      "Service credits": ([price, hours]) => price * (hours - 2),
      "Licence royalties": ([free, rate, sales]) =>
        ((sales - free) * rate) / 100,
      "Renewal notice": ([day, notice]) => day - notice - 3,
      "Purchase commitment": ([target, bought, fee]) => (target - bought) * fee,
    },
    disputes: {
      "Disclosure workload": ([total, duplicates]) =>
        total - (total * duplicates) / 100,
      "Settlement instalments": ([total, deposit]) => (total - deposit) / 5,
      "Hearing timetable": ([witnesses, evidence, questions, pause]) =>
        witnesses * (evidence + questions) + pause,
      "Shared expert fees": ([total, , share, , paid]) =>
        (total * share) / 6 - paid,
    },
    "corporate-law": {
      "Written approvals": ([pct, total, held]) => (total * pct) / 100 - held,
      "Escrow release": ([price, pct, claims]) => (price * pct) / 100 - claims,
      "Share subscription": ([held, total, issued]) =>
        (100 * held) / (total + issued),
      "Completion documents": ([documents, extra]) =>
        2 * documents + extra - 11,
    },
    "public-law": {
      "Consultation responses": ([all, duplicates]) => (all - duplicates) / 5,
      "Records release": ([all, withheld, edited]) => all - withheld - edited,
      "Committee attendance": ([members, present]) =>
        (members * 2) / 3 - present,
      "Review timetable": ([, duration, pause]) => duration + pause + 2,
    },
    civil: {
      "Paving area": ([width, height, bed]) =>
        Math.round((width * height - bed) * 105) / 100,
      "Excavation volume": ([length, width, depth]) =>
        (length * width * depth) / 100,
      "Survey gradient": ([rise, run]) => run / rise,
      "Material order": ([tiles, extra, stock]) =>
        tiles + (tiles * extra) / 100 - stock,
    },
    mechanical: {
      "Lever torque": ([force, , cm]) => (force * cm) / 200,
      "Gear speed": ([driver, rpm, driven]) => (rpm * driver) / driven,
      "Useful power": ([watts, loss]) => (watts * (100 - loss)) / 100,
      "Cycle time": ([seconds, minutes]) => (60 * minutes) / seconds,
    },
    electrical: {
      "Series resistance": ([a, b, v]) => a * (v / (a + b)) ** 2,
      "Constant load": ([watts, hours]) => (watts * hours) / 1000,
      "Pulse duty": ([high, period]) => (high * 100) / period,
      "Sample storage": ([samples, time]) => (2 * samples * time) / 1000,
    },
    chemical: {
      "Blend composition": ([mass, pct]) => (mass * pct) / 100,
      "Tank inventory": ([start, add, out]) => start + (add - out) * 5,
      "Dry solids": ([mass, water, solids]) =>
        Math.round((mass * (100 - water) * 100) / solids) / 100,
      "Recovery yield": ([mass, target, recovered]) =>
        (mass * target * recovered) / 10000,
    },
    aerospace: {
      "Wind tunnel sampling": ([length, rate]) => (length - 4) * rate,
      "Model scale": ([, scale, span]) => (span * 100) / scale,
      "Telemetry delay": ([send, process, n]) => n * (send + process),
      "Test mass": ([start, n, before, after]) => start - n * (before - after),
    },
    systems: {
      "Requirement traceability": ([total, owner]) => total - owner - 5,
      "Integration interfaces": ([n]) => (n * (n - 1)) / 2,
      "Parallel integration": ([a, b]) => Math.max(a, b) + 4,
      "Buffer occupancy": ([add, out, time]) => (add - out) * time,
    },
  };
  for (const [id, answers] of Object.entries(specialist)) {
    const role = ["law", "corporate-law", "public-law", "disputes"].includes(id)
      ? "law"
      : "engineering";
    for (let seed = 0; seed < 8; seed++) {
      const paper = planAssessment({ id, role }, "Example " + seed);
      const bank = Array.from({ length: 60 }, (_, i) =>
        planAssessment({ id, role }, "Example " + seed, i + 1),
      ).flat();
      assert.equal(paper.length, 20);
      assert.equal(paper.filter((q) => q.technical).length, 6);
      if (role === "law") assert.equal(paper[0].skill, Object.keys(answers)[0]);
      for (const [skill, calc] of Object.entries(answers)) {
        const q = bank.find((item) => item.skill === skill);
        assert.ok(q?.technical, skill);
        const values = q.prompt.match(/\d+/g).map(Number);
        assert.equal(Number(q.choices[q.answer]), calc(values), q.prompt);
      }
    }
  }
});

test("each career and company gives a reproducible 20-question paper with worked answers", () => {
  for (const career of careers) {
    for (const company of ["", ...career.firms]) {
      const paper = planAssessment(career, company);
      assert.deepEqual(paper, planAssessment(career, company));
      assert.equal(paper.length, 20);
      assert.equal(new Set(paper.map((q) => q.prompt)).size, 20);
      assert.equal(paper.filter((q) => q.technical).length, 6);
      assert.equal(paper[0].technical, career.role !== "engineering");
      assert.equal(
        paper[0].difficulty,
        career.role === "engineering" ? "Easy" : "Very easy",
      );
      if (career.role === "engineering") {
        assert.deepEqual(
          paper.map((q) => q.difficulty),
          ["Easy", "Medium", "Hard", "Very hard"].flatMap((d, i) =>
            Array([4, 10, 4, 2][i]).fill(d),
          ),
        );
        assert.equal(new Set(paper.slice(0, 4).map((q) => q.skill)).size, 4);
      } else
        assert.ok(
          paper
            .slice(-3)
            .every((q) => q.technical && q.difficulty === "Stretch"),
        );
      if (company) {
        assert.equal(
          paper.filter((q) =>
            q.prompt.startsWith(`Imagine you are on placement at ${company}.`),
          ).length,
          2,
        );
      }
      for (const q of paper) {
        assert.equal(q.choices.length, 4);
        assert.equal(new Set(q.choices).size, 4);
        assert.ok(q.choices[q.answer]);
        assert.ok(q.explanation.length > 20);
        assert.doesNotMatch(
          q.prompt + q.explanation,
          /undefined|NaN|Infinity|\d+\.\d{8,}/,
        );
      }
    }
  }
});

test("specialist cases distinguish paths with a shared library and key the shuffled choices correctly", () => {
  for (const [id, skill, calculate] of [
    ["audit", "Sample projection", ([, error]) => error * 20],
    [
      "accounting",
      "Bank reconciliation",
      ([balance, deposits, payments]) => balance + deposits - payments,
    ],
    ["insurance", "Policy limit", ([, cap, loss]) => loss - cap],
    [
      "actuarial",
      "Survival probability",
      ([first, second]) => (first * second) / 100,
    ],
    [
      "consulting",
      "Market sizing",
      ([homes, share, count, price]) =>
        (homes * share * count * price) / 100000,
    ],
    [
      "tech-consulting",
      "Migration cost",
      ([months, old, current, setup]) => months * (old + current) + setup,
    ],
    [
      "corporate-banking",
      "Facility headroom",
      ([limit, drawn, guarantees]) => limit - drawn - guarantees,
    ],
    [
      "deals",
      "Normalised earnings",
      ([ebitda, cost, gain]) => ebitda + cost - gain,
    ],
    [
      "fintech",
      "Payment acceptance",
      ([accepted]) => accepted + (100 - accepted) / 2,
    ],
    [
      "tax",
      "Taxable profit",
      ([profit, costs, allowance]) => profit + costs - allowance,
    ],
  ]) {
    const career = findCareer(id);
    for (const company of career.firms) {
      const q = planAssessment(career, company)[0];
      assert.equal(q.skill, skill);
      const values = q.prompt.match(/\d+/g).map(Number);
      assert.equal(Number(q.choices[q.answer]), calculate(values), q.prompt);
    }
  }
});

test("Engineering retakes rotate methods and data over twelve consecutive papers per discipline", () => {
  for (const path of careers.filter((c) => c.role === "engineering")) {
    const history = [];
    let last = new Set();
    for (let n = 1; n <= 12; n++) {
      const paper = planAssessment(path, path.firms[0], 97 * n, history);
      const technical = paper.filter((q) => q.technical);
      assert.equal(technical.length, 6);
      for (const q of [...technical, ...paper.slice(0, 4)]) {
        assert.ok(
          !history.includes(questionKey(q)),
          path.id + " repeated data for " + q.skill,
        );
        assert.ok(!last.has(q.skill), path.id + " consecutive " + q.skill);
        assert.equal(new Set(q.choices).size, 4, q.skill);
      }
      last = new Set([...technical, ...paper.slice(0, 4)].map((q) => q.skill));
      history.push(...paper.map(questionKey));
    }
  }
});
