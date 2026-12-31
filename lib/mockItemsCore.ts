export type MockQuestion = {
  skill: string;
  grid?: string[];
  lattice?: [number, number, number, number];
  beamLoads?: number[];
  technical?: boolean;
  difficulty?: string;
  pattern?: { frames: string[]; candidates: string[] };
  prompt: string;
  choices: string[];
  answer: number;
  explanation: string;
  table?: string[][];
};

export type Calculation = [
  skill: string,
  prompt: string,
  value: number,
  working: string,
  commonErrors?: number[],
  exhibit?: string[][],
];

export type Random = (min: number, max: number) => number;

export function randomFor(role: string, set: number): Random {
  // Stable, small integer generator for reproducible questions. No shared state.
  let seed = 12345;
  for (const c of "practice-v1/" + role + "/" + set)
    seed = Math.imul(seed ^ c.charCodeAt(0), 16777619);
  return (min, max) => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return min + Math.floor((seed / 4294967296) * (max - min + 1));
  };
}

export function shuffle<T>(items: T[], r: Random): T[] {
  const out = items.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = r(0, i);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function option(
  skill: string,
  prompt: string,
  correct: string,
  others: string[],
  explanation: string,
  table?: string[][],
): MockQuestion {
  return {
    skill,
    prompt,
    choices: [correct, ...others],
    answer: 0,
    explanation,
    ...(table ? { table } : {}),
  };
}

export const fmt = (value: number) => Number(value.toFixed(4)).toString();

export function calc(
  r: Random,
  [skill, prompt, value, working, errors = [], exhibit]: Calculation,
  table: string[][] | undefined = exhibit,
): MockQuestion {
  const answer = fmt(value);
  const increment =
    Math.abs(value) >= 10
      ? 10 ** Math.max(0, Math.floor(Math.log10(Math.abs(value))) - 1)
      : Number.isInteger(value)
        ? 1
        : Math.max(
            0.01,
            10 ** Math.floor(Math.log10(Math.max(Math.abs(value), 0.01)) - 1),
          );
  const nearby = shuffle([-1, 1, -2, 2, -3, 3, -5, 5, -10, 10], r).map(
    (k) => value + k * increment,
  );
  const bounded = [
    "Rollover",
    "Balanced accuracy",
    "False positive rate",
    "First success",
    "Sampling without replacement",
    "Rate comparison",
    "Completion rates",
    "Test coverage",
    "Funnel conversion",
    "Retention",
  ].includes(skill);
  const pool = [
    ...new Set([...errors, ...nearby].filter(Number.isFinite).map(fmt)),
  ].filter(
    (x) =>
      x !== answer &&
      (value < 0 || Number(x) >= 0) &&
      (!bounded || Number(x) <= 100),
  );
  return option(
    skill,
    prompt,
    answer,
    pool.slice(0, 3),
    working + " = " + answer + ".",
    table,
  );
}
