import { roles } from "./types.ts";
export const stages = [
  "Spring week",
  "Summer internship",
  "Placement year",
  "Graduate scheme",
];
export const phases = [
  "Shortlist",
  "Applied",
  "Assessment",
  "Interview",
  "Offer",
  "Closed",
];
export type Goal = {
  name: string;
  role: number;
  stage: string;
  minutes: number;
};
export type Application = {
  company: string;
  position: string;
  date: string;
  phase: string;
  url: string;
  next: string;
};
export type Recap = {
  topic: string;
  answered: string[];
  skipped: number;
  words: number;
  seconds: number;
  reviewed: number;
  checks: number;
};
export type Project = { tasks: number[]; pitch: string };
// Steps reached: notes, practice, mock test, passed.
export type CourseProgress = { step: number; best: number | null };
export type RecordTypes = {
  course: CourseProgress;
  goal: Goal;
  application: Application;
  interview: Recap;
  favourite: boolean;
  code: boolean;
  project: Project;
  guide: boolean;
};
export type Kind = keyof RecordTypes;
export type Item<K extends Kind = Kind> = {
  kind: K;
  id: string;
  value: RecordTypes[K];
  updated: string;
};
export type Notebook = { rev: number; items: Item[] };
export function rows<K extends Kind>(book: Notebook, kind: K) {
  return book.items.filter((i) => i.kind === kind) as Item<K>[];
}
export function goalOf(book: Notebook) {
  return (
    rows(book, "goal")[0]?.value ?? {
      name: "",
      role: 0,
      stage: stages[1],
      minutes: 15,
    }
  );
}
export function validLink(s: string) {
  if (!s) return true;
  try {
    const u = new URL(s);
    return (
      ["https:", "http:"].includes(u.protocol) && !u.username && !u.password
    );
  } catch {
    return false;
  }
}
const line = (s: unknown, max: number, required = false) =>
  typeof s === "string" && s.length <= max && (!required || !!s.trim());
const count = (v: number, max: number) =>
  Number.isInteger(v) && v >= 0 && v <= max;
export function validItem(kind: Kind, id: string, v: RecordTypes[Kind]) {
  if (typeof id !== "string" || !/^[a-z0-9-]{1,72}$/.test(id)) return false;
  if (kind === "code" || kind === "guide" || kind === "favourite")
    return v === true;
  if (!v || typeof v !== "object" || Array.isArray(v)) return false;
  const keys = (...names: string[]) =>
    Object.keys(v).length === names.length &&
    names.every((n) => Object.hasOwn(v, n));
  switch (kind) {
    case "course": {
      const p = v as CourseProgress;
      return (
        keys("step", "best") &&
        count(p.step, 3) &&
        (p.best === null
          ? p.step < 3
          : p.step >= 2 && count(p.best, 4) && (p.step < 3 || p.best >= 3))
      );
    }
    case "goal": {
      const g = v as Goal;
      return (
        id === "me" &&
        keys("name", "role", "stage", "minutes") &&
        line(g.name, 40) &&
        count(g.role, roles.length - 1) &&
        stages.includes(g.stage) &&
        [10, 15, 30, 45].includes(g.minutes)
      );
    }
    case "application": {
      const a = v as Application;
      return (
        keys("company", "position", "date", "phase", "url", "next") &&
        line(a.company, 80, true) &&
        line(a.position, 100, true) &&
        line(a.next, 240) &&
        line(a.url, 450) &&
        validLink(a.url) &&
        phases.includes(a.phase) &&
        line(a.date, 10) &&
        (!a.date ||
          (/^\d{4}-\d\d-\d\d$/.test(a.date) &&
            Number.isFinite(Date.parse(a.date)) &&
            new Date(a.date).toISOString().startsWith(a.date)))
      );
    }
    case "interview": {
      const a = v as Recap;
      return (
        keys(
          "topic",
          "answered",
          "skipped",
          "words",
          "seconds",
          "reviewed",
          "checks",
        ) &&
        line(a.topic, 45, true) &&
        Array.isArray(a.answered) &&
        a.answered.length <= 10 &&
        a.answered.length > 0 &&
        a.answered.every((s) => line(s, 50, true) && /^[a-z0-9-]+$/.test(s)) &&
        new Set(a.answered).size === a.answered.length &&
        count(a.skipped, 10) &&
        count(a.words, 40000) &&
        count(a.seconds, 86400) &&
        count(a.reviewed, a.answered.length) &&
        count(a.checks, a.answered.length * 4)
      );
    }
    case "project": {
      const p = v as Project;
      return (
        keys("tasks", "pitch") &&
        line(p.pitch, 1500) &&
        Array.isArray(p.tasks) &&
        p.tasks.length <= 20 &&
        p.tasks.every((t) => count(t, 20))
      );
    }
    default:
      return false;
  }
}
export function revise(
  book: Notebook,
  kind: Kind,
  id: string,
  value: RecordTypes[Kind] | null,
  updated: string,
): Notebook | null {
  const items = book.items.filter((x) => x.id !== id || x.kind !== kind);
  if (value !== null) {
    if (!validItem(kind, id, value)) return null;
    if (kind === "interview" && items.length !== book.items.length) return null;
    items.unshift({ kind, id, value, updated });
  } else if (items.length === book.items.length) return null;
  return { rev: book.rev + 1, items };
}
