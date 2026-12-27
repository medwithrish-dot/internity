import { catalog, timedIds } from "./catalog.js";
const key = "internity.recent.circuit.v1";
let transient;
const mark = (n) => Number.isFinite(n) && n >= 0 && n <= 100;
const valid = (run) =>
  mark(run?.score) &&
  mark(run.accuracy) &&
  (run.ms === null ||
    (Number.isFinite(run.ms) && run.ms >= 100 && run.ms <= 3000));
function load() {
  try {
    return transient ?? JSON.parse(localStorage.getItem(key) || "{}") ?? {};
  } catch {
    return {};
  }
}
export function keepResult(id, result) {
  if (!catalog.some((g) => g.id === id) || !valid(result)) return false;
  const old = load();
  const runs = Array.isArray(old[id]?.runs)
    ? old[id].runs.filter(valid).slice(0, 2)
    : [];
  const best = Math.max(
    mark(old[id]?.best) ? old[id].best : 0,
    ...runs.map((r) => r.score),
    result.score,
  );
  const data = { ...old, [id]: { runs: [result, ...runs], best } };
  try {
    localStorage.setItem(key, JSON.stringify(data));
    transient = undefined;
    return true;
  } catch {
    transient = data;
    return false;
  }
}
const average = (a) =>
  a.length ? a.reduce((n, v) => n + v, 0) / a.length : null;
export function recentResults(game = "overall") {
  const stored = load();
  const counts = {},
    modes = {},
    scores = [],
    acc = [],
    ms = [],
    best = [];
  for (const { id } of catalog) {
    const row = stored[id];
    const runs = Array.isArray(row?.runs)
      ? row.runs.filter(valid).slice(0, 3)
      : [];
    counts[id] = runs.length;
    if (!runs.length || (game !== "overall" && game !== id)) continue;
    const values = runs.map((r) => r.score);
    const score = average(values);
    modes[id] = score;
    scores.push(score);
    acc.push(average(runs.map((r) => r.accuracy)));
    best.push(Math.max(mark(row.best) ? row.best : 0, ...values));
    if (timedIds.includes(id) && runs.every((r) => r.ms !== null))
      ms.push(average(runs.map((r) => r.ms)));
  }
  return {
    counts,
    modes,
    score: average(scores),
    accuracy: average(acc),
    best: average(best),
    ms:
      ms.length === (game === "overall" ? timedIds.length : 1)
        ? average(ms)
        : null,
  };
}
