export const drills = {
  stacks: {
    name: "Cargo Shift",
    brief:
      "Move the top crate from one bay to another. Match the target in the fewest moves.",
    rule: "Each bay holds three crates. Select a bay to lift its top crate, then select a destination. Undo and reset are free.",
    score:
      "A shortest route earns 20. Each extra move costs 2, with at least 4 for finishing.",
  },
  target: {
    name: "Number Forge",
    brief:
      "Build the target with all four numbers. Combine two tokens at a time.",
    rule: "Pick the first number, an operation and a second number, in that order. Reuse the result. Fractions and negative numbers are allowed.",
    score: "Earn 20 for any exact solution. Undo and reset are free.",
  },
  deduction: {
    name: "Signal Code",
    brief: "Identify a hidden shape, colour and pattern in up to six guesses.",
    rule: "Each guess reveals how many traits match, without saying which. Compare the clues across guesses to narrow down the 27 codes.",
    score:
      "Earn 20 for solving in up to three guesses. Each further guess costs 3. Missing all six earns zero.",
  },
};
export type Drill = keyof typeof drills;
export function shuffle<T>(list: T[]) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Each string lists the crates in one bay, bottom first.
export type Yard = string[];
export type Move = [number, number];
const scenes: Yard[][] = [
  [
    ["12", "3", ""],
    ["1", "", "32"],
  ],
  [
    ["12", "34", ""],
    ["13", "24", ""],
  ],
  [
    ["123", "4", "5"],
    ["15", "42", "3"],
  ],
  [
    ["123", "45", "6"],
    ["25", "164", "3"],
  ],
  [
    ["12", "34", "56"],
    ["23", "45", "61"],
  ],
];
export function transfer(yard: Yard, from: number, to: number) {
  if (
    from === to ||
    !yard[from] ||
    typeof yard[to] !== "string" ||
    yard[to].length >= 3
  )
    return null;
  const next = [...yard];
  next[to] += next[from].slice(-1);
  next[from] = next[from].slice(0, -1);
  return next;
}

export function shortest(start: Yard, goal: Yard): Move[] {
  // Breadth-first search visits layouts in increasing number of lifts.
  const queue: [Yard, Move[]][] = [[start, []]];
  const seen = new Set([start.join("|")]);
  for (let i = 0; i < queue.length; i++) {
    const [yard, path] = queue[i];
    if (yard.join("|") === goal.join("|")) return path;
    for (let from = 0; from < 3; from++)
      for (let to = 0; to < 3; to++) {
        const next = transfer(yard, from, to);
        if (!next || seen.has(next.join("|"))) continue;
        seen.add(next.join("|"));
        queue.push([next, [...path, [from, to]]]);
      }
  }
  throw Error("Unreachable target");
}
export function makeYard(i: number) {
  const names = shuffle(scenes[i][0].join("").split(""));
  const [start, goal] = scenes[i].map((yard) =>
    yard.map((row) => row.replace(/\d/g, (x) => names[+x - 1])),
  );
  return { start, goal, route: shortest(start, goal) };
}

export const operators = ["+", "−", "×", "÷"] as const;
export type Operator = (typeof operators)[number];
export type Token = { n: number; d: number; work: string };
export const token = (n: number): Token => ({ n, d: 1, work: String(n) });
export const show = (t: Token) => (t.d === 1 ? String(t.n) : t.n + "/" + t.d);

function gcd(a: number, b: number): number {
  return b ? gcd(b, a % b) : a;
}
// Exact fractions support solutions such as 8 ÷ (3 − 8 ÷ 3).
export function combine(a: Token, op: Operator, b: Token): Token | null {
  if (op === "÷" && b.n === 0) return null;
  const [n, d] = {
    "+": [a.n * b.d + b.n * a.d, a.d * b.d],
    "−": [a.n * b.d - b.n * a.d, a.d * b.d],
    "×": [a.n * b.n, a.d * b.d],
    "÷": [a.n * b.d, a.d * b.n],
  }[op];
  const factor = gcd(Math.abs(n), Math.abs(d)) * Math.sign(d);
  return {
    n: n === 0 ? 0 : n / factor,
    d: d / factor,
    work: "(" + a.work + " " + op + " " + b.work + ")",
  };
}

// Each recipe produces both a puzzle and a worked solution.
const recipes: (number | Operator)[][][] = [
  [
    [3, 5, "+", 4, "×", 2, "−"],
    [6, 2, "+", 5, "×", 3, "+"],
    [7, 3, "×", 5, "+", 2, "÷"],
  ],
  [
    [9, 3, "−", 4, 2, "+", "×"],
    [7, 5, "+", 8, 4, "−", "×"],
    [9, 5, "−", 8, 7, "+", "×"],
  ],
  [
    [8, 6, 3, "÷", "−", 7, "×"],
    [9, 4, 2, "÷", "−", 6, "×"],
    [8, 9, 3, "÷", "+", 4, "×"],
  ],
  [
    [3, 8, "−", 2, 9, "−", "×"],
    [9, 5, "×", 4, 7, "×", "−"],
    [9, 7, "×", 8, 6, "×", "−"],
  ],
  [
    [8, 3, 8, 3, "÷", "−", "÷"],
    [6, 1, 3, 4, "÷", "−", "÷"],
    [5, 5, 1, 5, "÷", "−", "×"],
  ],
];
export function makeTarget(i: number, variant = Math.floor(Math.random() * 3)) {
  const stack: Token[] = [];
  const list: number[] = [];
  for (const item of recipes[i][variant]) {
    if (typeof item === "number") {
      list.push(item);
      stack.push(token(item));
    } else {
      const b = stack.pop()!,
        a = stack.pop()!;
      stack.push(combine(a, item, b)!);
    }
  }
  return { numbers: shuffle(list), goal: stack[0].n, solution: stack[0] };
}

export const traits = [
  ["Circle", "Diamond", "Square"],
  ["Blue", "Teal", "Coral"],
  ["Solid", "Dots", "Stripes"],
];
export const codes = Array.from({ length: 27 }, (_, i) => [
  Math.floor(i / 9),
  Math.floor(i / 3) % 3,
  i % 3,
]);
export const describe = (code: number[]) =>
  code.map((n, i) => traits[i][n]).join(" · ");
export const matches = (a: number[], b: number[]) =>
  a.filter((x, i) => x === b[i]).length;
export const cargoPoints = (moves: number, min: number) =>
  Math.min(20, Math.max(4, 20 - 2 * (moves - min)));
export const codePoints = (tries: number) =>
  tries > 6 ? 0 : 20 - 3 * Math.max(0, tries - 3);
