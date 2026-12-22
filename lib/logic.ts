import { shuffle, type Grid, type Question } from "./types.ts";
export type Rule = [
  number,
  number,
  (
    | "different"
    | "at"
    | "exclude"
    | "same"
    | "before"
    | "gap"
    | "next"
    | "apart"
    | "if"
    | "xor"
  ),
  number,
  number,
];
export function matches([, , op, x, y]: Rule, a: number, b: number) {
  switch (op) {
    case "different":
      return a !== b;
    case "at":
      return a === x;
    case "exclude":
      return a !== x;
    case "same":
      return a === b;
    case "before":
      return a < b;
    case "gap":
      return a + x === b;
    case "next":
      return Math.abs(a - b) === 1;
    case "apart":
      return Math.abs(a - b) > 1;
    case "if":
      return a !== x || b === y;
    case "xor":
      return (a === x) !== (b === y);
  }
}
function sentence([a, b, op, x, y]: Rule, labels: string[], slots: string[]) {
  const left = labels[a],
    right = labels[b];
  switch (op) {
    case "different":
      return left + " cannot be paired with " + right + ".";
    case "at":
      return left + " is scheduled for " + slots[x] + ".";
    case "exclude":
      return left + " is unavailable on " + slots[x] + ".";
    case "same":
      return left + " and " + right + " share a day.";
    case "before":
      return left + " comes before " + right + ".";
    case "gap":
      return (
        right +
        " comes " +
        (x === 1 ? "immediately" : x + " days") +
        " after " +
        left +
        "."
      );
    case "next":
      return (
        left + " and " + right + " are on consecutive days, in either order."
      );
    case "apart":
      return "At least one full day separates " + left + " and " + right + ".";
    case "if":
      return (
        "If " +
        left +
        " is on " +
        slots[x] +
        ", " +
        right +
        " is on " +
        slots[y] +
        "."
      );
    case "xor":
      return (
        "Exactly one is true — " +
        left +
        " on " +
        slots[x] +
        ", or " +
        right +
        " on " +
        slots[y] +
        "."
      );
  }
}
function domains(grid: Grid) {
  return grid.groups.flat().map(() => grid.slots.map((_, i) => i));
}
// Only remove a day when there is no supporting choice for a linked label.
function deduce(grid: Grid, rules: Rule[], trace?: string[]) {
  const labels = grid.groups.flat(),
    n = grid.slots.length,
    d = domains(grid);
  let changed = true;
  function narrow(i: number, next: number[], why: string) {
    if (next.length === d[i].length) return;
    if (trace)
      trace.push(
        why +
          " leaves " +
          labels[i] +
          " with " +
          next.map((v) => grid.slots[v]).join(" or ") +
          ".",
      );
    d[i] = next;
    changed = true;
  }
  while (changed) {
    changed = false;
    for (let i = 0; i < d.length; i++) {
      const start = Math.floor(i / n) * n;
      const rest = d.slice(start, start + n).filter((_, j) => j !== i % n);
      narrow(
        i,
        d[i].filter(
          (x) => !rest.some((row) => row.length === 1 && row[0] === x),
        ),
        "Using each day once",
      );
      const alone = d[i].filter((x) => rest.every((row) => !row.includes(x)));
      if (alone.length === 1)
        narrow(
          i,
          alone,
          "Filling the last available place for " + grid.slots[alone[0]],
        );
    }
    rules.forEach((r, k) => {
      const [a, b] = r;
      const ok = (v: number, w: number) =>
        (a === b
          ? v === w
          : Math.floor(a / n) !== Math.floor(b / n) || v !== w) &&
        matches(r, v, w);
      narrow(
        a,
        d[a].filter((v) => d[b].some((w) => ok(v, w))),
        "Clue " + (k + 1),
      );
      narrow(
        b,
        d[b].filter((w) => d[a].some((v) => ok(v, w))),
        "Clue " + (k + 1),
      );
    });
  }
  return d;
}
export function encode(grid: Grid, positions: number[]) {
  const n = grid.slots.length;
  return grid.groups
    .map((_, g) =>
      grid.slots
        .map((_, i) => positions.slice(g * n, g * n + n).indexOf(i) + 1)
        .join(""),
    )
    .join("");
}
// Independent bounded backtracking for authoring checks. Stop at the second solution.
export function solutions(grid: Grid, rules: Rule[]) {
  const found: string[] = [],
    n = grid.slots.length,
    values = grid.groups.flat().map(() => -1);
  let budget = 100000;
  function visit(filled: number) {
    if (--budget < 0) throw Error("Grid exceeds verification budget");
    if (filled === values.length) {
      found.push(encode(grid, values));
      return;
    }
    let pick = -1,
      possible: number[] = [];
    for (let i = 0; i < values.length; i++)
      if (values[i] < 0) {
        const offset = Math.floor(i / n) * n;
        const options = grid.slots
          .map((_, v) => v)
          .filter((v) => {
            if (values.slice(offset, offset + n).includes(v)) return false;
            values[i] = v;
            const valid = rules.every(
              (r) =>
                values[r[0]] < 0 ||
                values[r[1]] < 0 ||
                matches(r, values[r[0]], values[r[1]]),
            );
            values[i] = -1;
            return valid;
          });
        if (!options.length) return;
        if (pick < 0 || possible.length > options.length) {
          pick = i;
          possible = options;
        }
      }
    for (const v of possible) {
      values[pick] = v;
      visit(filled + 1);
      values[pick] = -1;
      if (found.length === 2) return;
    }
  }
  visit(0);
  return found;
}
const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
function puzzle(
  grid: Grid,
  rules: Rule[],
  title: string,
  id: number,
  why?: string,
) {
  const labels = grid.groups.flat();
  grid.clues = rules.map((r) => sentence(r, labels, grid.slots));
  const steps: string[] = [];
  const d = deduce(grid, rules, steps);
  if (!why && d.some((row) => row.length !== 1)) return;
  const key = why ? solutions(grid, rules)[0] : encode(grid, d.flat());
  const q: Question = {
    id: "roster-" + id,
    cat: 5,
    skill: "Logic grids",
    level: grid.slots.length - 3,
    ratingReason:
      grid.groups.length > 2
        ? "Link three assignments through shared dates"
        : "Combine ordering with unique assignments across " +
          grid.slots.length +
          " days",
    text:
      title +
      " · Complete the timetable. Each day takes one entry from each group. Use every entry once.",
    hint: "Start with fixed dates and exact gaps. Cross out days that leave too little room.",
    key,
    grid,
    why: why || steps.join(" "),
  };
  return { q, rules };
}
export const fixture = puzzle(
  {
    slots: days.slice(0, 3),
    groups: [
      ["Asha", "Ben", "Cleo"],
      ["Oak", "Pine", "Elm"],
    ],
    clues: [],
  },
  [
    [0, 1, "gap", 1, 0],
    [2, 3, "same", 0, 0],
    [4, 4, "at", 2, 0],
    [0, 4, "different", 0, 0],
  ],
  "Student talks",
  0,
  "If Asha spoke on Monday and Ben on Tuesday, Cleo would need both Oak and Pine on Wednesday. So Cleo takes Monday in Oak, Asha takes Tuesday in Elm and Ben takes Wednesday in Pine.",
)!;
const themes = [
  [
    "Analyst presentations",
    "Cedar Lime Fern Maple Hazel",
    "Credit Energy Telecoms Healthcare Retail",
  ],
  [
    "Documentary shoots",
    "Pier Farm Theatre Studio Harbour",
    "Sound Lighting Stunts Costumes Camera",
  ],
  [
    "Research visits",
    "Leeds Truro Cardiff Derby Dundee",
    "Air Water Soil Plants Wildlife",
  ],
  [
    "Gallery openings",
    "Loft Garden Vault Atrium Hall",
    "Portraits Landscapes Sculpture Prints Ceramics",
  ],
  [
    "Client deliveries",
    "York Kent Devon Dorset Surrey",
    "Books Fabrics Posters Tools Lamps",
  ],
  [
    "Capital markets meetings",
    "North South East West Central",
    "Pensions Insurance Banks Charities Endowments",
  ],
];
function create(seed: number) {
  const n = seed <= 24 ? 3 : seed <= 100 ? 4 : 5;
  const [theme, second, third] = themes[seed % themes.length];
  const grid: Grid = {
    slots: days.slice(0, n),
    groups: ["Zara Arun Kit Piper Sam", second, third]
      .slice(0, n === 5 ? 3 : 2)
      .map((s, j) =>
        shuffle(s.split(" "), Math.imul(seed + j, 2654435761)).slice(0, n),
      ),
    clues: [],
  };
  let state = seed;
  function rand(size: number) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return Math.floor((state / 4294967296) * size);
  }
  const target = grid.groups.flatMap(() =>
    shuffle(
      grid.slots.map((_, i) => i),
      rand(2 ** 31),
    ),
  );
  const rules: Rule[] = [];
  for (let k = 0; k < 350; k++) {
    const a = rand(target.length),
      b = rand(target.length),
      x = target[a],
      y = target[b];
    if (a === b) continue;
    const choices: Rule[] = [
      [a, a, "exclude", (x + 1 + rand(n - 1)) % n, 0],
      [a, b, "xor", x, (y + 1 + rand(n - 1)) % n],
      [a, b, "if", (x + 1 + rand(n - 1)) % n, rand(n)],
    ];
    if (x === y) choices.push([a, b, "same", 0, 0]);
    if (x < y) choices.push([a, b, "before", 0, 0], [a, b, "gap", y - x, 0]);
    if (x !== y)
      choices.push([a, b, Math.abs(x - y) === 1 ? "next" : "apart", 0, 0]);
    if (k > 25) choices.push([a, a, "at", x, 0]);
    const rule = choices[rand(choices.length)];
    if (
      rules.some(
        (r) => r[0] === rule[0] && r[1] === rule[1] && r[2] === rule[2],
      )
    )
      continue;
    rules.push(rule);
    if (rules.length < 4 || deduce(grid, rules).some((row) => row.length !== 1))
      continue;
    for (let i = rules.length - 1; i >= 0; i--) {
      const trial = rules.filter((_, j) => j !== i);
      if (deduce(grid, trial).every((row) => row.length === 1))
        rules.splice(i, 1);
    }
    const out = puzzle(grid, rules, theme + " · Week " + seed, seed)!;
    if (out.q.key !== encode(grid, target))
      throw Error("Inconsistent assignment");
    return out;
  }
  throw Error("No bounded grid for " + seed);
}
export const grids = [
  fixture,
  ...Array.from({ length: 149 }, (_, i) => create(i + 1)),
];
