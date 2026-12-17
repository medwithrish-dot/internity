import { games, stimulus, freeGames } from "./games.ts";
import type { Session, Trial } from "./types.ts";
export function createGame(
  game: string,
  id: string,
  seed: number,
  now: number,
  premium: boolean,
): Session | null {
  const k = games.findIndex((g) => g[0] === game);
  if (k < 0 || (!premium && k >= freeGames)) return null;
  return {
    id,
    rev: 0,
    version: 1,
    start: now,
    end: 0,
    deadline: 0,
    title: game,
    role: 0,
    calculator: false,
    questions: [],
    answers: [],
    saved: [],
    checked: [],
    game,
    seed,
    events: [],
    mode: "Game",
  };
}
export function answer(game: string, seed: number, i: number) {
  const { label, preview, options, condition } = stimulus(game, seed, i);
  const digits = label.match(/\d+/g)?.map(Number) ?? [];
  switch (game) {
    case "Signal Dock":
      return options.indexOf(label);
    case "Dispatch Filter":
      return condition === "Go" ? 0 : -1;
    case "Harbour Dispatcher":
      return label.startsWith("Loading")
        ? Number(digits[0] % 2 === 0)
        : Number(label.includes("▲"));
    case "Route Composer": {
      const l = label.match(/[A-D]/g)!;
      return options.indexOf(digits.map((d) => l[d - 1]).join(""));
    }
    case "Beacon Trail":
      return options.indexOf(preview!.join(" "));
    case "Cargo Equilibrium":
      return options.indexOf(String(digits[1] - digits[0] / 2));
    case "Priority Grid":
      return Number(digits[1] > digits[3]);
    case "Detail Scanner":
      return Number(digits[0] !== digits[1]);
    case "Orbit Control":
      return options.indexOf(label.split(" ")[1]);
    case "Phase Relay":
      return Number(label.includes("→")) ^ Number(label.startsWith("Reverse"));
    case "Code Echo":
      return options.indexOf(preview!.slice().reverse().join(" "));
    case "Update Queue":
      return options.indexOf(preview![4]);
    case "Effort Sprint":
      return Number(digits[0] * digits[1] !== digits[2]);
    default:
      throw Error("Unknown game");
  }
}
export function finishGame(s: Session, events: Trial[], now: number) {
  const config = games.find((g) => g[0] === s.game);
  if (!config || s.end || !Array.isArray(events) || events.length !== config[3])
    return false;
  let duration = 0;
  const clean: Trial[] = [];
  for (const [i, e] of events.entries()) {
    const stim = stimulus(config[0], s.seed, i);
    if (
      !e ||
      e.index !== i ||
      !Number.isInteger(e.action) ||
      e.action < -2 ||
      e.action >= stim.options.length ||
      !Number.isFinite(e.ms) ||
      e.ms < 0 ||
      e.ms > config[4] ||
      typeof e.blur !== "boolean" ||
      !["keyboard", "pointer", "touch", "none"].includes(e.device) ||
      (e.action === -1 && e.ms !== config[4]) ||
      (e.action === -2 && e.ms !== 0)
    )
      return false;
    if (!e.blur)
      duration +=
        e.action === -2
          ? 0
          : e.ms + stim.delay + (stim.preview?.length ?? 0) * 650;
    clean.push({
      index: i,
      action: e.action,
      blur: e.blur,
      ms: e.ms,
      device: e.device,
    });
  }
  if (now - s.start + 200 < duration) return false;
  s.events = clean;
  s.end = now;
  return true;
}
export function score(s: Session) {
  const trials = s.events.map((e) => {
    const expected = answer(s.game!, s.seed, e.index);
    return {
      ...e,
      condition: stimulus(s.game!, s.seed, e.index).condition,
      expected,
      early: e.action === -2 || (e.action >= 0 && e.ms < 100),
      correct: e.action === expected && e.ms >= 100,
    };
  });
  const valid = trials.filter((t) => !t.blur);
  const groups = ["Overall", ...new Set(valid.map((t) => t.condition))].map(
    (label) => {
      const items = valid.filter(
        (t) => label === "Overall" || t.condition === label,
      );
      const times = items
        .filter((t) => t.correct && t.action >= 0)
        .map((t) => t.ms)
        .sort((a, b) => a - b);
      const quantile = (p: number) => {
        const j = p * (times.length - 1);
        return Math.round((times[Math.floor(j)] + times[Math.ceil(j)]) / 2);
      };
      return {
        label,
        n: items.length,
        correct: items.filter((t) => t.correct).length,
        early: items.filter((t) => t.early).length,
        missed: items.filter((t) => t.action === -1 && t.expected !== -1)
          .length,
        errors: items.filter((t) => t.action >= 0 && t.expected === -1).length,
        rt: times.length >= 12 ? quantile(0.5) : null,
        spread: times.length >= 12 ? quantile(0.75) - quantile(0.25) : null,
        samples: times.length,
      };
    },
  );
  return {
    groups,
    excluded: trials.length - valid.length,
    device: [...new Set(valid.map((t) => t.device).filter((d) => d !== "none"))]
      .sort()
      .join(" + "),
  };
}
