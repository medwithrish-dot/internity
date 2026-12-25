import { shuffle } from "./types.ts";

type Candidate = { id: string; level: number; cat: number; skill: string };

// A stable rotation for the UTC day. Revisit a discipline only after giving
// other subjects a turn. In narrow topics fill missing levels with nearby ones.
export function dailyPreview<T extends Candidate>(items: T[], day: number) {
  const pool = shuffle(items, Math.imul(day, 2654435761));
  const picked = new Set<T>();
  const subjects = new Set<number>();
  const topics = new Set<string>();
  const choose = (q: T) => {
    picked.add(q);
    subjects.add(q.cat);
    topics.add(q.skill);
  };
  for (const level of [0, 0, 1, 1, 2, 2, 3]) {
    const options = pool.filter((q) => q.level === level && !picked.has(q));
    const item =
      options.find((q) => !subjects.has(q.cat)) ??
      options.find((q) => !topics.has(q.skill)) ??
      options[0];
    if (item) choose(item);
  }
  for (const item of pool) {
    if (picked.size === 7) break;
    if (!picked.has(item)) choose(item);
  }
  return [...picked].sort((a, b) => a.level - b.level);
}
