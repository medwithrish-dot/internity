import { sprintPoints } from "./sprint.ts";
import {
  games,
  stimulus,
  freeGames,
  memoryStepMs,
  type Stim,
} from "./games.ts";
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
    version: game === "Code Echo" || game === "Effort Sprint" ? 3 : 2,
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
export function solution(game: string, item: Stim) {
  const { label, preview, options, condition } = item;
  const numbers = label.match(/\d+/g)?.map(Number) ?? [];
  const [a, b, c, d] = numbers;
  const result = (index: number, why: string) => ({ index, why });
  switch (game) {
    case "Signal Dock":
      return result(
        options.indexOf(label),
        "The signal pointed " +
          (label === "←" ? "left" : "right") +
          ". Wait for the arrow, then match its direction.",
      );
    case "Dispatch Filter":
      return condition === "Go"
        ? result(0, "The triangle has stripes, so accept it.")
        : result(
            -1,
            (label.startsWith("○")
              ? "A circle never qualifies."
              : "This triangle is plain.") + " Only striped triangles qualify.",
          );
    case "Harbour Dispatcher": {
      const even = a % 2 === 0,
        triangle = label.includes("▲");
      return label.startsWith("Loading")
        ? result(
            Number(even),
            "Loading uses the number. " +
              a +
              " is " +
              (even ? "even" : "odd") +
              ", so ignore the shape.",
          )
        : result(
            Number(triangle),
            "Inspection uses the shape. The parcel is a " +
              (triangle ? "triangle" : "circle") +
              ", so ignore the number.",
          );
    }
    case "Route Composer": {
      const letters = label.match(/[A-D]/g)!;
      const path = numbers.map((n) => letters[n - 1]);
      return result(
        options.indexOf(path.join("")),
        "Count from the left. " +
          numbers
            .map((n, j) => "Position " + n + " gives " + path[j])
            .join(". ") +
          ".",
      );
    }
    case "Beacon Trail":
      return result(
        options.indexOf(preview!.join(" ")),
        "The squares lit up in this order " +
          preview!.join(" → ") +
          ". Start with the first flash.",
      );
    case "Cargo Equilibrium":
      return result(
        options.indexOf(String(b - a / 2)),
        "A circle weighs " +
          a +
          " ÷ 2 = " +
          a / 2 +
          ". Subtract it from the second total. " +
          b +
          " - " +
          a / 2 +
          " = " +
          (b - a / 2) +
          ".",
      );
    case "Priority Grid": {
      const total = a + c,
        ab = a <= b && total <= d,
        ba = c <= d && total <= b;
      return result(
        ab ? (ba ? 2 : 0) : ba ? 1 : 3,
        "Both jobs take " +
          total +
          " hours in total. A first finishes at hour " +
          a +
          " and leaves B finishing at " +
          total +
          " (" +
          (ab ? "on time" : "late") +
          "). B first finishes at hour " +
          c +
          " and leaves A finishing at " +
          total +
          " (" +
          (ba ? "on time" : "late") +
          ").",
      );
    }
    case "Detail Scanner": {
      const [first, second] = label.split("\n");
      const pos = Array.from(first).findIndex(
        (digit, j) => digit !== second[j],
      );
      return pos < 0
        ? result(0, "All six digits match in the same positions.")
        : result(
            1,
            "Digit " +
              (pos + 1) +
              " changes from " +
              first[pos] +
              " to " +
              second[pos] +
              ". The other five match.",
          );
    }
    case "Orbit Control": {
      const arrow = label.split(" ")[1];
      return result(
        options.indexOf(arrow),
        "The centre arrow points " +
          (arrow === "←" ? "left" : "right") +
          ". The two outer arrows are distractions.",
      );
    }
    case "Phase Relay": {
      const reverse = label.startsWith("Reverse");
      return result(
        Number(label.includes("→")) ^ Number(reverse),
        (reverse
          ? "Reverse means choose the opposite of "
          : "Direct means match ") +
          label.slice(-1) +
          ".",
      );
    }
    case "Code Echo":
      return result(
        options.indexOf(preview!.slice().reverse().join(" ")),
        "The sequence was " +
          preview!.join(" → ") +
          ". Read it from the last digit back to the first.",
      );
    case "Update Queue":
      return result(
        options.indexOf(preview![4]),
        "The last two digits were " +
          preview!.slice(-2).join(" then ") +
          ". Keep the one just before the final digit.",
      );
    case "Effort Sprint":
      if (item.maths) return result(item.maths.answer, item.maths.why);
      return result(
        Number(a * b !== c),
        a +
          " × " +
          b +
          " = " +
          a * b +
          ". " +
          (a * b === c
            ? "The equation is correct."
            : "The displayed answer was " + c + "."),
      );
    default:
      throw Error("Unknown game");
  }
}

export function answer(
  game: string,
  seed: number,
  i: number,
  version = 2,
  wins = 0,
) {
  return solution(game, stimulus(game, seed, i, version, wins)).index;
}
export function review(
  game: string,
  seed: number,
  event: Trial,
  version = 2,
  timed = true,
  wins = 0,
) {
  const item = stimulus(game, seed, event.index, version, wins);
  const { index, why } = solution(game, item);
  const early =
    !event.blur &&
    (event.action === -2 || (timed && event.action >= 0 && event.ms < 100));
  const missed = timed && event.action === -1 && index !== -1;
  const correct = !event.blur && !early && event.action === index;
  const title = event.blur
    ? "Interrupted"
    : early
      ? "False start"
      : missed
        ? "Time’s up"
        : correct
          ? "Correct"
          : "Incorrect";
  const expected =
    item.options[index] ?? (timed ? "Wait without pressing" : "Pass");
  const given = event.blur
    ? "Interrupted"
    : early
      ? "Too early"
      : missed
        ? "No response"
        : (item.options[event.action] ?? (timed ? "Waited" : "Pass"));
  const points =
    item.maths && timed
      ? correct
        ? sprintPoints(event.ms, item.maths.difficulty)
        : 0
      : null;
  return {
    points,
    wins,
    title,
    correct,
    expected,
    given,
    why,
    early,
    missed,
    item,
  };
}
export function reviewRun(
  game: string,
  seed: number,
  events: Trial[],
  version: number,
  timed = true,
  levels?: number[],
) {
  let wins = 0;
  return events.map((event, i) => {
    const entry = review(
      game,
      seed,
      event,
      version,
      timed,
      levels?.[i] ?? wins,
    );
    if (entry.correct) wins++;
    return entry;
  });
}
export function gameMistakes(s: Session) {
  if (!s.game || !s.end) return [];
  const game = s.game;
  const results = reviewRun(game, s.seed, s.events, s.version);
  return s.events.flatMap((event, i) => {
    if (event.blur) return [];
    const result = results[i];
    return result.correct ? [] : [{ ...result, index: event.index }];
  });
}
export function finishGame(s: Session, events: Trial[], now: number) {
  const config = games.find((g) => g[0] === s.game);
  if (!config || s.end || !Array.isArray(events) || events.length !== config[3])
    return false;
  let duration = 0,
    wins = 0;
  const clean: Trial[] = [];
  for (const [i, e] of events.entries()) {
    const stim = stimulus(config[0], s.seed, i, s.version, wins);
    if (
      !e ||
      e.index !== i ||
      !Number.isInteger(e.action) ||
      e.action < -2 ||
      e.action >= stim.options.length ||
      !Number.isFinite(e.ms) ||
      e.ms < 0 ||
      e.ms > config[4] ||
      (s.version >= 2 && e.action >= 0 && e.ms >= config[4]) ||
      (e.blur && e.action !== -2) ||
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
          : e.ms + stim.delay + (stim.preview?.length ?? 0) * memoryStepMs;
    if (
      config[0] === "Code Echo" &&
      !e.blur &&
      e.ms >= 100 &&
      solution(config[0], stim).index === e.action
    )
      wins++;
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
  const results = reviewRun(s.game!, s.seed, s.events, s.version);
  const trials = s.events.map((e, i) => {
    const item = results[i].item;
    const expected = solution(s.game!, item).index;
    return {
      ...e,
      condition: item.condition,
      expected,
      early: e.action === -2 || (e.action >= 0 && e.ms < 100),
      correct: !e.blur && e.action === expected && e.ms >= 100,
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
    points:
      results[0]?.points != null
        ? Math.round(
            results.reduce((n, r) => n + (r.points ?? 0), 0) / results.length,
          )
        : null,
    groups,
    excluded: trials.length - valid.length,
    device: [...new Set(valid.map((t) => t.device).filter((d) => d !== "none"))]
      .sort()
      .join(" + "),
  };
}
