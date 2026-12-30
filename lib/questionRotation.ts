import type { MockQuestion } from "./mockItemsCore.ts";

// Keep only opaque exercise keys on the device. Neither a firm's name nor
// the student's answers are needed to draw another paper.
const limit = 600;
const memory = new Map<string, string[]>();
function fingerprint(text: string) {
  let hash = 2166136261;
  for (let i = 0; i < text.length; i++)
    hash = Math.imul(hash ^ text.charCodeAt(i), 16777619);
  return (hash >>> 0).toString(36);
}

export function questionKey(q: MockQuestion) {
  const body = q.prompt
    .replace(/^Imagine you are on placement at .*?\. /, "")
    .replace(
      /\b(?:Amber|Cedar|Slate|Aster|Orchid|Iris|Lime|Teal|Moss|Ruby) /g,
      "",
    )
    .replace(
      /\b(?:Leeds|Cardiff|Manchester|Bristol|Belfast|York|Bath|London|Edinburgh|Glasgow)\b/g,
      "_",
    );
  const skill = q.technical ? q.skill.split(" · ").at(-1)! : q.skill;
  // Several different judgement scenarios share the same display label.
  const family = ["Communication", "Workplace judgement"].includes(skill)
    ? body.replace(/\d+/g, "#")
    : skill;
  return (
    fingerprint(family) +
    "." +
    fingerprint(
      JSON.stringify([body, q.table, q.grid, q.beamLoads, q.pattern?.frames]),
    )
  );
}

export function sanitiseHistory(input: unknown): string[] {
  return Array.isArray(input)
    ? input
        .slice(-limit)
        .filter(
          (s) =>
            typeof s === "string" && /^[a-z0-9]{1,7}\.[a-z0-9]{1,7}$/.test(s),
        )
    : [];
}

export function recentQuestions(id: string) {
  const key = "internity.papers.v2." + id;
  try {
    if (memory.has(key)) return memory.get(key)!;
    const raw = localStorage.getItem(key);
    if (raw) return sanitiseHistory(JSON.parse(raw));
  } catch {
    // Session memory still lets a student retake a paper in private mode.
  }
  return memory.get(key) ?? [];
}

export function rememberQuestions(id: string, paper: MockQuestion[]) {
  const key = "internity.papers.v2." + id;
  const next = [...recentQuestions(id), ...paper.map(questionKey)].slice(
    -limit,
  );
  try {
    localStorage.setItem(key, JSON.stringify(next));
    memory.delete(key);
  } catch {
    memory.set(key, next);
  }
}

export function rotation(history: readonly string[]) {
  const last = new Map<string, number>();
  history.forEach((key, i) => {
    last.set(key.split(".")[0], i + 1);
    last.set(key, i + 1);
  });
  // Exhaust the available problem types before recycling them, oldest
  // first. For two versions of a problem, prefer an unseen set of data.
  function rank(q: MockQuestion) {
    const key = questionKey(q);
    return (
      (last.get(key.split(".")[0]) ?? 0) * (history.length + 1) +
      (last.get(key) ?? 0)
    );
  }
  function order(items: MockQuestion[]) {
    if (!history.length) return items.slice();
    return items
      .map((q) => ({ q, n: rank(q) }))
      .sort((a, b) => a.n - b.n)
      .map(({ q }) => q);
  }
  function freshMix(papers: MockQuestion[][]) {
    // Preserve the section balance and the exhibits of the source paper.
    let best = papers[0],
      cost = Infinity;
    for (const paper of papers) {
      let penalty = 0;
      for (const q of paper) {
        const key = questionKey(q);
        const seen = last.get(key.split(".")[0]);
        if (seen) penalty += 1 + Math.max(0, 65 - (history.length - seen));
        if (last.has(key)) penalty += 1000;
      }
      if (penalty < cost) {
        best = paper;
        cost = penalty;
      }
      if (!cost) break;
    }
    return best;
  }
  return { order, freshMix };
}
