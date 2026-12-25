export const modes = {
  odds: {
    name: "Probability desk",
    intro:
      "Solve chance questions about independent events, drawing without replacement and conditional probability.",
    count: 30,
    seconds: 90,
    perItem: true,
  },
  likelihood: {
    name: "Rank the odds",
    intro:
      "Read each table and select the three events from most to least likely. Compare rates rather than counts.",
    count: 15,
    seconds: 90,
    perItem: true,
  },
  arithmetic: {
    name: "Arithmetic sprint",
    intro:
      "Calculate percentages, decimal products, fractions and mixed operations against a single clock.",
    count: 80,
    seconds: 480,
    perItem: false,
  },
  sequences: {
    name: "Sequence finder",
    intro:
      "Complete number patterns using differences, alternating operations and interleaved sequences.",
    count: 15,
    seconds: 1500,
    perItem: false,
  },
};
export type Mode = keyof typeof modes;
export const isMode = (key: unknown): key is Mode =>
  typeof key === "string" && Object.hasOwn(modes, key);
export type Item = {
  question: string;
  answer: string;
  work: string;
  choices: string[];
  rows?: number[][];
  columns?: string[];
  series?: number[];
};
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
function fraction(n: number, d: number) {
  const g = gcd(n, d);
  return g === d ? String(n / d) : n / g + " / " + d / g;
}
const text = (n: number) => String(Math.round(n * 1e4) / 1e4);

export function generate(
  mode: Mode,
  short: boolean,
  rng = Math.random,
): Item[] {
  const r = (min: number, max: number) =>
    min + Math.floor(rng() * (max - min + 1));
  function mix<T>(a: T[]): T[] {
    for (let i = a.length - 1; i > 0; i--) {
      const j = r(0, i);
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  const item = (
    question: string,
    answer: string,
    work: string,
    others: string[],
  ): Item => {
    const pool = mix([...new Set(others)].filter((x) => x !== answer));
    return {
      question,
      answer,
      work,
      choices: mix([answer, ...pool.slice(0, 3)]),
    };
  };
  function chance(q: string, n: number, d: number, work: string) {
    const candidates = [
      d - n,
      n + 1,
      n - 1,
      n + 2,
      n - 2,
      Math.floor(n / 2),
      Math.floor((d + n) / 2),
    ];
    return item(q, fraction(n, d), work, [
      ...candidates.filter((x) => x > 0 && x < d).map((x) => fraction(x, d)),
      fraction(1, 3),
      fraction(2, 3),
      fraction(1, 4),
      fraction(3, 4),
    ]);
  }
  function odds(i: number) {
    const a = r(3, 10),
      b = r(3, 12),
      s = a + b;
    switch (i) {
      case 0: {
        const first = r(2, 7),
          second = r(first + 1, 10);
        let total = 0;
        for (let x = 1; x <= 6; x++)
          for (let y = 1; y <= 6; y++)
            if (x + y >= first && x + y <= second) total++;
        return chance(
          `Two fair six-sided dice roll independently. What is the probability their sum is between ${first} and ${second}, inclusive?`,
          total,
          36,
          `There are 36 ordered pairs. For each sum t, the count is 6 − |7 − t|. The counts ${Array.from({ length: second - first + 1 }, (_, k) => 6 - Math.abs(7 - first - k)).join(" + ")} add to ${total}.`,
        );
      }
      case 1:
        return chance(
          `A bag contains ${a} red and ${b} blue discs. Pick two at random without replacement. What is the chance both are blue?`,
          b * (b - 1),
          s * (s - 1),
          `Blue first has probability ${b}/${s}. After that, ${b - 1} of ${s - 1} are blue. Multiply those two fractions.`,
        );
      case 2:
        return chance(
          `A queue holds ${a} limit orders and ${b} market orders. Two are selected at random without replacement. What is the chance of one of each?`,
          2 * a * b,
          s * (s - 1),
          `Either order works, giving 2 × ${a} × ${b} favourable ordered pairs out of ${s} × ${s - 1}.`,
        );
      case 3: {
        const p = r(1, 9),
          q = r(1, 9);
        return chance(
          `Two independent alerts trigger with chances ${p * 10}% and ${q * 10}%. What is the probability exactly one triggers?`,
          p * (10 - q) + q * (10 - p),
          100,
          `Add the two exclusive cases. ${p * 10}% × ${100 - q * 10}% + ${100 - p * 10}% × ${q * 10}% = ${p * (10 - q) + q * (10 - p)}%.`,
        );
      }
      case 4: {
        const p = r(2, 8),
          n = r(2, 4);
        return chance(
          `Each of ${n} independent orders has a ${p * 10}% chance of filling. How likely is at least one fill?`,
          10 ** n - (10 - p) ** n,
          10 ** n,
          `None fill with probability (${10 - p}/10)^${n}. Subtract ${(10 - p) ** n}/${10 ** n} from 1.`,
        );
      }
      case 5: {
        const p = r(1, 9),
          q = r(1, 9);
        return chance(
          `An order goes to desk A or B with equal probability. A fills ${p * 10}% of orders and B fills ${q * 10}%. Given a fill, how likely is it that A handled it?`,
          p,
          p + q,
          `For every 10 orders at each desk, expect ${p} fills at A and ${q} at B. Take A’s share of the ${p + q} fills.`,
        );
      }
      case 6: {
        const cap = r(7, 15),
          divisor = r(2, 5),
          low = r(1, cap - 4),
          hi = low + cap - 1;
        const hits = Math.floor(hi / divisor) - Math.floor((low - 1) / divisor);
        return chance(
          `A ticket is chosen uniformly from the integers ${low} to ${hi}, inclusive. How likely is a multiple of ${divisor}?`,
          hits,
          cap,
          `There are ${cap} tickets. Count multiples up to ${hi} and subtract the count below ${low}. That leaves ${hits}.`,
        );
      }
      case 7: {
        const n = r(4, 9),
          k = r(1, n - 1);
        let hits = 1;
        for (let j = 1; j <= k; j++) hits = (hits * (n - j + 1)) / j;
        return chance(
          `A fair coin is tossed ${n} times independently. What is the chance of exactly ${k} heads?`,
          hits,
          2 ** n,
          `Choose ${k} places from ${n} for the heads. That gives ${hits} sequences out of 2^${n} = ${2 ** n}.`,
        );
      }
      case 8: {
        const p = r(2, 8),
          n = r(2, 5);
        return chance(
          `On each independent trial a sensor detects a signal with probability ${p * 10}%. What is the chance its first detection is on trial ${n}?`,
          p * (10 - p) ** (n - 1),
          10 ** n,
          `Miss ${n - 1} times, then detect once. Multiply (${10 - p}/10)^${n - 1} by ${p}/10.`,
        );
      }
      default: {
        const n = r(4, 8),
          k = r(2, n - 1);
        return chance(
          `Each of two independent spinners is uniform on 1 to ${n}. What is the probability that both show at most ${k}?`,
          k * k,
          n * n,
          `Each spinner has ${k} qualifying sectors out of ${n}. Square ${k}/${n} because both must qualify.`,
        );
      }
    }
  }
  function rank(i: number): Item {
    const styles = [
      ["wins on one draw", "Wins", "Trials"],
      ["avoids a delay", "Delayed", "Trips"],
      ["wins both independent draws", "Wins", "Trials"],
      ["gets at least one hit in two independent tries", "Hits", "Tries"],
      ["wins exactly once in two independent draws", "Wins", "Trials"],
    ];
    const [event, yes, total] = styles[i];
    const score = (p: number) =>
      [p, 1 - p, p * p, 1 - (1 - p) ** 2, 2 * p * (1 - p)][i];
    const pool = mix(Array.from({ length: 19 }, (_, n) => n + 1));
    const rows: number[][] = [];
    for (const p of pool) {
      if (rows.some(([a, b]) => Math.abs(score(a / b) - score(p / 20)) < 0.011))
        continue;
      const k = r(1, 6);
      rows.push([k * p, k * 20]);
      if (rows.length === 3) break;
    }
    const values = rows.map(([a, b]) => score(a / b));
    const answer = [0, 1, 2]
      .sort((a, b) => values[b] - values[a])
      .map((j) => "ABC"[j])
      .join(" → ");
    const rule = ["p", "1 − p", "p²", "1 − (1 − p)²", "2 × p × (1 − p)"][i];
    return {
      question: `Rank the chance each option ${event}. Use the observed rates as exact probabilities.`,
      columns: [yes, total],
      rows,
      choices: ["A", "B", "C"],
      answer,
      work: `Divide ${yes.toLowerCase()} by ${total.toLowerCase()} to find p, then use ${rule}. ${values.map((v, j) => "ABC"[j] + " = " + text(100 * v) + "%").join(", ")}.`,
    };
  }
  function numeric(question: string, n: number, work: string, unit = 1) {
    return item(
      question,
      text(n),
      work,
      [-2, -1, 1, 2, -5, 5, 10, -10]
        .map((d) => text(n + d * unit))
        .filter((v) => Number(v) >= 0),
    );
  }
  function arithmetic(i: number) {
    const a = r(11, 95),
      b = r(2, 14),
      c = r(2, 9);
    switch (i) {
      case 0:
        return numeric(
          `${a} + ${b * c} − ${c}`,
          a + b * c - c,
          `Subtract first. ${b * c} − ${c} gives ${b * c - c}, then add ${a}.`,
        );
      case 1:
        return numeric(
          `${a} × ${b}`,
          a * b,
          `Split ${a} into tens and units. The products are ${(a - (a % 10)) * b} and ${(a % 10) * b}.`,
        );
      case 2:
        return numeric(
          `${a * b} ÷ ${b}`,
          a,
          `Check by multiplying. ${a} × ${b} = ${a * b}.`,
        );
      case 3:
        return numeric(
          `${c * 5}% of ${a * 10}`,
          (a * c) / 2,
          `5% is ${a / 2}. Multiply by ${c}.`,
          0.5,
        );
      case 4:
        return numeric(
          `${a / 10} × ${c / 10}`,
          (a * c) / 100,
          `Multiply ${a} by ${c} and divide ${a * c} by 100.`,
          0.1,
        );
      case 5:
        return numeric(
          `${b}/4 + ${c}/8`,
          (2 * b + c) / 8,
          `Convert to eighths. ${2 * b} + ${c} = ${2 * b + c} eighths.`,
          0.125,
        );
      case 6:
        return numeric(
          `√${(b + c) ** 2} + ${a}`,
          b + c + a,
          `The square root is ${b + c}. Add ${a}.`,
        );
      case 7:
        return numeric(
          `${a} − ${b} + ${c * 10}`,
          a - b + c * 10,
          `Start with ${a - b}, then add ${c * 10}.`,
        );
      case 8:
        return numeric(
          `${c}/${c + 1} of ${(c + 1) * b}`,
          b * c,
          `Divide by ${c + 1} to get ${b}, then multiply by ${c}.`,
        );
      default:
        return numeric(
          `${(a * c) / 10} ÷ ${c / 10}`,
          a,
          `Multiply both numbers by 10. Now divide ${a * c} by ${c}.`,
        );
    }
  }
  function sequence(i: number) {
    const a = r(2, 8),
      b = r(2, 7),
      c = r(1, 5);
    const terms = [a];
    let rule = "";
    const next = (f: (x: number, j: number) => number) => {
      while (terms.length < 7)
        terms.push(f(terms[terms.length - 1], terms.length));
    };
    switch (i) {
      case 0:
        next((x) => x + b);
        rule = "Add " + b;
        break;
      case 1:
        next((x) => 2 * x);
        rule = "Double each term";
        break;
      case 2:
        next((x, j) => x + b + j * c);
        rule = "Increase each gap by " + c;
        break;
      case 3:
        next((x, j) => x + (j % 2 ? b : b + c));
        rule = `Alternate adding ${b} and ${b + c}`;
        break;
      case 4:
        terms.push(b);
        next((x, j) => x + terms[j - 2]);
        rule = "Sum the two preceding terms";
        break;
      case 5:
        next((x) => x * 2 + c);
        rule = "Double, then add " + c;
        break;
      case 6:
        terms.push(a + 40);
        next((_, j) => terms[j - 2] + (j % 2 ? b + c : b));
        rule = `Odd positions increase by ${b}, even positions by ${b + c}`;
        break;
      case 7:
        next((x, j) => x + 2 ** j);
        rule = "Add successive powers of two";
        break;
      case 8:
        next((x, j) => x + (j % 2 ? b + c : -c));
        rule = `Add ${b + c}, then subtract ${c}. Repeat`;
        break;
      case 9:
        next((x, j) => (j % 2 ? x * 2 : x + b));
        rule = `Alternate doubling and adding ${b}`;
        break;
      case 10:
        next((x, j) => x + j * j);
        rule = "Add consecutive squares starting at 1";
        break;
      case 11:
        next((x, j) => x * j + c);
        rule = `Multiply by 1, 2, 3 and so on, adding ${c} each time`;
        break;
      case 12:
        terms.push(b);
        next((x, j) => x + terms[j - 2] + c);
        rule = `Sum the previous two terms and add ${c}`;
        break;
      case 13:
        terms.push(a + 20);
        next((_, j) => terms[j - 2] * (j % 2 ? 1 : 2) + (j % 2 ? b : 0));
        rule = `Double the odd-position terms and add ${b} to the even-position terms`;
        break;
      case 14: {
        const start = 2 + (a % 3);
        terms[0] = 2 ** start - 2 * start;
        next((_, j) => 2 ** (start + j) - 2 * (start + j));
        rule = `Use 2ⁿ − 2n with n starting at ${start}. For the next term n = ${start + 6}`;
        break;
      }
      case 15:
        terms[0] = 4 * a + 1.5;
        next((x, j) => [x / 4, x - 1, x * 2, x + 3][j % 4]);
        rule = "Repeat −1, ×2, +3 and ÷4. The next operation is ×2";
        break;
      default:
        next((x, j) => x + (j % 2 ? j * b : j * c + b));
        rule = `Apply two alternating series of gaps. The odd gaps are ${b}, ${3 * b}, ${5 * b}. Even gaps start at ${2 * c + b} and increase by ${2 * c}`;
    }
    const value = terms.pop()!;
    return {
      ...numeric(
        terms.join(", ") + ", ?",
        value,
        rule + ". The next term is " + value + ".",
        Math.max(1, Math.floor(value / 40)),
      ),
      series: terms,
    };
  }
  const factory = { odds, likelihood: rank, arithmetic, sequences: sequence }[
    mode
  ];
  const size = { odds: 10, likelihood: 5, arithmetic: 10, sequences: 17 }[mode];
  const seen = new Set<string>(),
    bag: number[] = [];
  return Array.from({ length: short ? 5 : modes[mode].count }, () => {
    if (!bag.length)
      bag.push(...mix(Array.from({ length: size }, (_, i) => i)));
    const style = bag.pop()!;
    let q = factory(style);
    const key = (v: Item) => v.question + JSON.stringify(v.rows);
    for (let i = 0; i < 64 && seen.has(key(q)); i++) q = factory(style);
    seen.add(key(q));
    return q;
  });
}
