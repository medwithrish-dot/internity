export const drills = {
  estimate: {
    title: "Product hunt",
    summary:
      "Multiply three two-digit numbers. Use size, rounding direction and the last digit to eliminate choices.",
    count: 10,
  },
  codes: {
    title: "Exact match",
    summary:
      "Find the only exact copy of the reference code. The countdown gets shorter after each round.",
    count: 12,
  },
  digits: {
    title: "Digit relay",
    summary:
      "Watch one digit at a time. Enter the stream forwards, backwards or in ascending order, including repeated digits.",
    count: 12,
  },
  shapes: {
    title: "Side step",
    summary:
      "Choose ring or diamond. The symbol can appear anywhere along the line. Ignore its position.",
    count: 16,
  },
  switch: {
    title: "Double check",
    summary:
      "Answer only the highlighted question. Is the sum correct, or do both symbol rows match?",
    count: 16,
  },
  windows: {
    title: "Signal windows",
    summary:
      "Watch four independent indicators. Stop each marker in its green band before it leaves the track.",
    count: 12,
  },
  batches: {
    title: "Dispatch desk",
    summary:
      "Orders arrive at different times. Collect each when it turns ready, before it expires. A premature tap loses that order.",
    count: 12,
  },
} as const;
export type Drill = keyof typeof drills;
type Draw = () => number;
const int = (n: number, draw: Draw) => Math.floor(draw() * n);
const choose = <T>(items: T[], draw: Draw) => items[int(items.length, draw)];
function mix<T>(values: T[], draw: Draw) {
  const items = [...values];
  for (let i = items.length - 1; i > 0; i--) {
    const j = int(i + 1, draw);
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}
const fmt = (v: number) => v.toLocaleString("en-GB");
export const examples = [
  [69, 72, 81],
  [59, 72, 51],
] as const;
const rounded = (n: number) => 10 * Math.round(n / 10);
const product = (factors: readonly number[]) =>
  factors.reduce((p, n) => p * n, 1);
const times = (factors: readonly number[]) => factors.join(" × ");

// Pick mixed rounding directions, but ensure one easy pair comparison
// proves which side of the rounded estimate contains the exact answer.
function factorSet(draw: Draw) {
  for (let attempt = 0; attempt < 100; attempt++) {
    const sign = int(2, draw) ? 1 : -1;
    const factors = [1, -1, -1].map(
      (s) => 10 * (4 + int(6, draw)) + s * sign * (1 + int(4, draw)),
    );
    const [a, b, c] = factors;
    if (
      Math.sign(a * b - rounded(a) * rounded(b)) === Math.sign(c - rounded(c))
    )
      return factors;
  }
  return [81, 59, 69];
}
export function makeProduct(
  factors: readonly number[],
  draw: Draw = Math.random,
) {
  const [a, b, c] = factors,
    tens = factors.map(rounded),
    [ra, rb, rc] = tens;
  const exact = product(factors),
    estimate = product(tens);
  const floors = factors.map((n) => Math.floor(n / 10) * 10),
    ceilings = floors.map((n) => n + 10);
  const lower = product(floors),
    upper = product(ceilings);
  const digits = factors.map((n) => n % 10),
    last = exact % 10;
  const higher = exact > estimate;
  const sign = higher ? 1 : -1;
  // Each trap survives two of the three checks. Magnitude removes the
  // outlier, direction removes the near mirror and the last digit breaks the tie.
  const span = higher ? estimate - lower : upper - estimate;
  const distance = Math.min(
    Math.abs(exact - estimate),
    Math.max(10, span - 20),
  );
  const opposite =
    estimate - sign * (10 * Math.max(1, Math.floor(distance / 10))) + last;
  const outlier =
    (higher ? upper : lower) + sign * 10 * (1 + int(9, draw)) + last;
  const wrongDigit = exact + sign * (11 + int(8, draw));
  const options = mix([exact, opposite, outlier, wrongDigit], draw);
  const pair = a * b,
    base = ra * rb,
    delta = a - ra;
  const reason = [
    times(floors) +
      " = " +
      fmt(lower) +
      " and " +
      times(ceilings) +
      " = " +
      fmt(upper) +
      ". The answer must be between these bounds.",
    times(tens) +
      " = " +
      fmt(estimate) +
      ". Check the first pair: " +
      ra +
      " × " +
      b +
      (delta > 0 ? " + " : " − ") +
      Math.abs(delta) +
      " × " +
      b +
      " = " +
      fmt(pair) +
      (higher ? " > " : " < ") +
      fmt(base) +
      ". Since " +
      c +
      (higher ? " > " : " < ") +
      rc +
      " too, " +
      fmt(estimate) +
      " is an " +
      (higher ? "underestimate." : "overestimate."),
    times(digits) +
      " = " +
      product(digits) +
      ". Only the last digit matters, so the product must end in " +
      last +
      ".",
  ];
  return { factors, exact, lower, upper, estimate, last, options, reason };
}

export type Card = {
  prompt: string;
  choices: string[];
  answer: string;
  notes: string[];
  ms: number;
  lead: number;
  sum?: string;
  pattern?: string[];
  offset?: number;
  code?: string;
  stream?: string;
};
export function makeCards(
  mode: Drill,
  timed: boolean,
  draw: Draw = Math.random,
): Card[] {
  const seen = new Set<string>();
  return Array.from({ length: drills[mode].count }, (_, i): Card => {
    if (mode === "estimate") {
      let factors: readonly number[] =
        (!timed && examples[i]) || factorSet(draw);
      for (let n = 0; n < 50 && seen.has(factors.join()); n++)
        factors = factorSet(draw);
      seen.add(factors.join());
      const q = makeProduct(factors, draw);
      return {
        prompt: times(factors),
        choices: q.options.map(fmt),
        answer: fmt(q.exact),
        notes: q.reason,
        ms: timed ? 20000 : 0,
        lead: 0,
      };
    }
    if (mode === "codes") {
      const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
      const chars = Array.from(
        { length: 7 },
        () => alphabet[int(alphabet.length, draw)],
      );
      const answer = chars.join("");
      const options = mix([0, 1, 2, 3, 4, 5, 6], draw)
        .slice(0, 3)
        .map((idx) => {
          const swap = [...chars];
          swap[idx] = choose(
            [...alphabet].filter((c) => c !== chars[idx]),
            draw,
          );
          return swap.join("");
        });
      return {
        prompt: "Find the exact copy",
        choices: mix([answer, ...options], draw),
        answer,
        code: answer,
        notes: [
          "Compare in blocks. Match " +
            answer.slice(0, 3) +
            " first, then " +
            answer.slice(3) +
            ".",
        ],
        ms: 5500 - i * 300,
        lead: 400,
      };
    }
    if (mode === "digits") {
      const kind = Math.floor(i / 4);
      const stream = Array.from({ length: 4 + (i % 4) }, () =>
        int(10, draw),
      ).join("");
      const answer =
        kind === 0
          ? stream
          : kind === 1
            ? [...stream].reverse().join("")
            : [...stream].sort().join("");
      return {
        prompt: ["Repeat in order", "Repeat in reverse", "Sort low to high"][
          kind
        ],
        choices: [],
        answer,
        stream,
        notes: [
          "Shown · " + [...stream].join("  "),
          "Answer · " + [...answer].join("  "),
        ],
        ms: 15000,
        lead: 600 + stream.length * 650,
      };
    }
    if (mode === "shapes") {
      const answer = choose(["Ring", "Diamond"], draw);
      return {
        prompt: "Identify the shape",
        choices: ["Ring", "Diamond"],
        answer,
        offset: int(3, draw),
        notes: [
          "The symbol was a " +
            answer.toLowerCase() +
            ". Its position is irrelevant.",
        ],
        ms: Math.max(820, 1700 - 60 * i),
        lead: 400 + int(600, draw),
      };
    }
    const add = int(2, draw) === 1,
      same = int(2, draw) === 1,
      valid = int(2, draw) === 1;
    const a = 12 + int(65, draw),
      b = 5 + int(29, draw);
    const sum =
      a +
      " + " +
      b +
      " = " +
      (a + b + (valid ? 0 : choose([-2, -1, 1, 2], draw)));
    const symbols = ["●", "◆", "▲", "■"];
    const first = Array.from({ length: 5 }, () => choose(symbols, draw));
    const other = first.slice(),
      j = int(first.length, draw);
    if (!same)
      other[j] = choose(
        symbols.filter((s) => s !== first[j]),
        draw,
      );
    const pattern = [first.join(" "), other.join(" ")];
    return {
      prompt: add ? "Is the sum correct?" : "Do the rows match?",
      sum,
      pattern,
      choices: ["Yes", "No"],
      answer: (add ? valid : same) ? "Yes" : "No",
      notes: [
        add
          ? sum + ". The correct total is " + (a + b) + "."
          : same
            ? "The two rows are identical."
            : "Position " +
              (j + 1) +
              " differs (" +
              first[j] +
              " and " +
              other[j] +
              ").",
      ],
      ms: Math.max(1750, 3400 - i * 110),
      lead: 450,
    };
  });
}

export type Signal = {
  lane: number;
  start: number;
  duration: number;
  lower: number;
  upper: number;
};
export function makeSignals(
  batch: boolean,
  draw: Draw = Math.random,
): Signal[] {
  const events: Signal[] = [];
  // One job per lane per cycle. Staggered deadlines avoid impossible clusters.
  for (let wave = 0; wave < 3; wave++) {
    const lanes = mix([0, 1, 2, 3], draw);
    for (let j = 0; j < 4; j++) {
      const centre = wave * 7100 + 3250 + j * 950 + int(140, draw);
      const duration = 3350 + int(1150, draw);
      const fraction = batch ? 0.82 : 0.42 + draw() * 0.34;
      const previous = events.findLast((event) => event.lane === lanes[j]);
      const start = Math.max(
        previous ? previous.start + previous.duration + 250 : 0,
        centre - Math.round(fraction * duration),
      );
      const width = (batch ? 1150 : 960) - 120 * wave;
      const lower = centre - width / 2;
      const upper = centre + width / 2;
      events.push({
        lane: lanes[j],
        start,
        duration: batch ? upper - start : duration,
        lower,
        upper,
      });
    }
  }
  return events;
}
export function signalMark(signal: Signal, t: number) {
  return t >= signal.lower && t <= signal.upper ? 100 : 0;
}
