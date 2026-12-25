import { shuffle, type Question } from "../types.ts";

type Answer =
  [value: number, unit: string] | [key: string, ...alternatives: string[]];
export type Exercise = [
  level: number,
  question: string,
  answer: Answer,
  explanation: string,
  hint?: string,
];

// Slugs and within-case offsets are permanent references for progress and saved items.
export function series(
  cat: number,
  slug: string,
  skill: string,
  hint: string,
  items: Exercise[],
  context?: string,
  table?: string[][],
): Question[] {
  return items.map(([level, text, answer, why, tip], index) => {
    const id = "field-" + slug + "-" + index;
    const seed = Array.from(id).reduce(
      (n, c) => Math.imul(n + c.charCodeAt(0), 2654435761) >>> 0,
      197,
    );
    const base = {
      id,
      cat,
      skill,
      level,
      text,
      why,
      hint: tip ?? hint,
      ...(context ? { context } : {}),
      ...(table ? { table } : {}),
    };
    if (typeof answer[0] === "number")
      return {
        ...base,
        key: String(Math.round((answer[0] + Number.EPSILON) * 100) / 100),
        unit: answer[1],
      };
    return {
      ...base,
      key: answer[0],
      choices: shuffle(answer as string[], seed),
    };
  });
}
