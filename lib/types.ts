export const categories = [
  "Numerical reasoning",
  "Quantitative problem solving",
  "Verbal reasoning",
  "Critical reasoning",
  "Abstract & diagrammatic reasoning",
  "Deductive reasoning",
  "Situational judgement",
  "Technical knowledge",
];
export const roles = [
  "General early careers",
  "Investment banking",
  "Quant & trading",
  "Actuarial & insurance",
  "Consulting",
  "Law",
  "Technology & data",
  "Accounting",
  "Engineering",
];
export const focus = [
  [0, 2, 4, 6],
  [0, 7, 3],
  [1, 0, 5],
  [1, 7, 0],
  [0, 3, 6],
  [2, 3, 6],
  [5, 4, 1],
  [0, 6, 7],
  [7, 0, 4, 5],
];
export const levels = ["Easy", "Medium", "Hard", "Expert"];
export const practiceLevels = ["Easy", "Medium", "Medium–hard", "Hard"];
export type Exhibit = { title: string; rows: string[][] };
export type Grid = { slots: string[]; groups: string[][]; clues: string[] };
export function describeGrid(grid: Grid, answer: string) {
  return !answer
    ? "—"
    : grid.slots
        .map(
          (day, i) =>
            day +
            " · " +
            grid.groups
              .map(
                (group, j) =>
                  group[+answer[j * grid.slots.length + i] - 1] ?? "—",
              )
              .join(", "),
        )
        .join(" / ");
}
export type Prompt = {
  edition?: number;
  grid?: Grid;
  id: string;
  cat: number;
  skill: string;
  level: number;
  text: string;
  choices?: string[];
  unit?: string;
  context?: string;
  table?: string[][];
  diagram?: number[];
  hint?: string;
  exhibits?: Exhibit[];
  collection?: string;
  concept?: string;
  ratingReason?: string;
};
export type Question = Prompt & { key: string; why: string; cells?: string[] };
export type Trial = {
  index: number;
  action: number;
  ms: number;
  device: string;
  blur: boolean;
};
export type Session = {
  id: string;
  rev: number;
  version: 1 | 2 | 3;
  start: number;
  end: number;
  deadline: number;
  title: string;
  mode: "Exam" | "Learn" | "Game";
  role: number;
  calculator: boolean;
  questions: Question[];
  answers: string[];
  saved: number[];
  checked: number[];
  assisted?: number[];
  game?: string;
  seed: number;
  events: Trial[];
};
export type View = Omit<Session, "questions"> & {
  questions: (Prompt & Partial<Pick<Question, "key" | "why" | "cells">>)[];
  now: number;
};
export const format = (sec: number) =>
  Math.floor(sec / 60) + ":" + String(sec % 60).padStart(2, "0");
export const right = (q: Question, a: string) =>
  !!a &&
  (q.choices || q.grid
    ? a === q.key
    : /^-?(?:\d+\.?\d*|\.\d+)$/.test(a) && Number(a) === Number(q.key));
export function shuffle<T>(items: T[], seed: number) {
  const a = items.slice();
  for (let i = a.length - 1; i > 0; i--) {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    const j = Math.floor((seed / 4294967296) * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
