import { catalog, timedIds } from "./catalog.js";

// Old profiles contain only {score} per game. Keep these marks as baselines.
export const storageKey = "internity.practice.v1";
export const isScore = (n) => Number.isFinite(n) && n >= 0 && n <= 100;
let unsaved;

function read() {
  if (unsaved) return unsaved;
  try {
    return JSON.parse(localStorage.getItem(storageKey)) || {};
  } catch {
    return {};
  }
}

// Use local calendar dates rather than 24-hour intervals at clock changes.
function dayNumber(now) {
  return Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000;
}

export function practice(now = new Date()) {
  const source = read();
  /** @type {Record<string,{score:number, best:number, prior:number|null, rounds:number|null}>} */
  const results = {};
  for (const { id } of catalog) {
    const row = source[id];
    if (!isScore(row?.score)) continue;
    const score = Math.round(row.score);
    const best = isScore(row.best)
      ? Math.max(score, Math.round(row.best))
      : score;
    const rounds =
      timedIds.includes(id) && [6, 12, 40].includes(row.rounds)
        ? row.rounds
        : null;
    const prior = isScore(row.prior) ? Math.round(row.prior) : null;
    results[id] = { score, best, rounds, prior };
  }
  const day = dayNumber(now);
  const { last, days, game } = source.activity || {};
  const active =
    Number.isSafeInteger(days) &&
    days > 0 &&
    (last === day || last === day - 1);
  const recent = catalog.find((g) => g.id === game && results[g.id]);
  return {
    results,
    day,
    streak: active ? days : 0,
    today: active && last === day,
    recent,
  };
}

// Suggest a small step within reach, stopping at a score band or a recent best.
export function retryGoal(id, { score, best }) {
  if (id === "poker") return Math.min(100, 10 * (Math.floor(score / 10) + 1));
  const step = score < 55 ? 10 : score < 90 ? 5 : 2;
  const milestone = [55, 75, 90, 100].find((n) => n > score) ?? 100;
  return Math.min(milestone, score + step, best > score ? best : 100);
}

// Smooth a single poor run and rotate close matches across local days.
/** @param {ReturnType<typeof practice>} snapshot */
export function practiceIdea({ results, day, recent }) {
  const options = catalog
    .flatMap((game) => {
      const row = results[game.id];
      if (!row || row.score === 100) return [];
      const level = (row.score + (row.prior ?? row.score)) / 2;
      return [{ game, row, level }];
    })
    .sort((a, b) => a.level - b.level);
  if (!options.length) return null;
  const close = options.filter(
    (option) => option.level <= options[0].level + 10,
  );
  const pool =
    close.length > 1
      ? close.filter(({ game }) => game.id !== recent?.id)
      : close;
  const { game, row } = pool[Math.abs(day) % pool.length];
  return { game, score: row.score, goal: retryGoal(game.id, row) };
}

export function remember(id, score, rounds, now = new Date()) {
  if (!catalog.some((g) => g.id === id) || !isScore(score))
    throw new RangeError("Invalid circuit result");
  const { results, day, streak, today } = practice(now);
  const previous = results[id];
  const mark = Math.round(score);
  const row = {
    score: mark,
    best: Math.max(mark, previous?.best ?? 0),
    rounds: timedIds.includes(id) ? rounds : null,
    prior: previous?.score ?? null,
  };
  const days = today ? streak : streak + 1;
  const snapshot = {
    ...results,
    [id]: row,
    activity: { last: day, days, game: id },
  };
  try {
    localStorage.setItem(storageKey, JSON.stringify(snapshot));
    unsaved = undefined;
  } catch {
    unsaved = snapshot;
  }
  return { previous, row, streak: days, saved: !unsaved };
}
