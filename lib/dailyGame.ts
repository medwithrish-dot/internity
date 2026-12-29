import { randomFor } from "./mockItemsCore.ts";
import {
  makeSignal,
  makeFilter,
  makeSwitch,
  speedMark,
  focusScore,
  deadlines,
} from "../components/arcade/focus.js";
import {
  pinSet,
  dialTravel,
  pinsPerSet,
} from "../components/arcade/learning.js";
import { decisionMath } from "../components/arcade/decisions.js";
export const duration = 120000;
export const gap = 180;
export const dailyModes = [
  {
    id: "balloon",
    title: "Air Reserve",
    rule: "Pump for 10 points at a time. Bank before the balloon bursts or time runs out.",
    buttons: ["Pump", "Bank"],
    limit: 0,
  },
  {
    id: "relay",
    title: "Phase Relay",
    rule: "Follow the arrow on Match. Choose the opposite direction on Reverse.",
    buttons: ["Left", "Right"],
    limit: 2500,
  },
  {
    id: "filter",
    title: "Dispatch Filter",
    rule: "Accept striped triangles only. Pass on every other shape.",
    buttons: ["Accept", "Pass"],
    limit: deadlines.filter,
  },
  {
    id: "safe",
    title: "Pin Point",
    rule: "Stop the marker inside the mint arc twice to clear each level. Watch for changes of speed and direction.",
    buttons: ["Stop marker"],
    limit: 0,
  },
  {
    id: "detail",
    title: "Detail Scanner",
    rule: "Compare the two codes. One changed digit makes them different.",
    buttons: ["Same", "Different"],
    limit: 3400,
  },
  {
    id: "switch",
    title: "Harbour Dispatcher",
    rule: "At the top, count sides for odd or even. At the bottom, choose irregular or regular.",
    buttons: ["Odd", "Even"],
    limit: deadlines.switch,
  },
  {
    id: "sprint",
    title: "Effort Sprint",
    rule: "Decide whether the multiplication is correct.",
    buttons: ["True", "False"],
    limit: 3900,
  },
  {
    id: "orbit",
    title: "Orbit Control",
    rule: "Follow the middle arrow and ignore the other four.",
    buttons: ["Left", "Right"],
    limit: 2200,
  },
  {
    id: "signal",
    title: "Signal Dock",
    rule: "Follow the middle arrow. If it’s alone, wait for the full second without pressing.",
    buttons: ["Left", "Right"],
    limit: deadlines.signal,
  },
] as const;
export type Mode = (typeof dailyModes)[number];

const dateFormat = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Europe/London",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});
export function londonDay(ms = Date.now()) {
  const parts = dateFormat.formatToParts(ms);
  return ["year", "month", "day"]
    .map((k) => parts.find((p) => p.type === k)?.value)
    .join("-");
}
export function modeFor(day: string) {
  return dailyModes[
    (Date.parse(day + "T00:00:00Z") / 86400000) % dailyModes.length
  ];
}

function stream(day: string, lane: string, index: number) {
  const r = randomFor("daily/v2/" + day + "/" + lane, index);
  return () => r(0, 0xffffff) / 0x1000000;
}
export function cue(day: string, index: number) {
  const random = stream(day, "prompt", index);
  const mode = modeFor(day);
  const r = randomFor("daily/v2/" + day, index);
  const answer = r(0, 1);
  const arrow = (n: number) => (n === 2 ? "·" : n ? "→" : "←");
  switch (mode.id) {
    case "signal": {
      const { cells, answer } = makeSignal(random);
      return {
        tag: "Middle arrow",
        face: cells.map(arrow).join(" "),
        cells,
        answer,
      };
    }
    case "filter": {
      const { shape, fill, answer } = makeFilter(random);
      return {
        tag: "Inspect the shape",
        face: fill + " " + shape,
        shape,
        fill,
        answer,
      };
    }
    case "switch": {
      const { top, sides, irregular, answer } = makeSwitch(random);
      return {
        tag: top ? "Top · Odd or even?" : "Bottom · Irregular or regular?",
        face: sides + " sides",
        top,
        sides,
        irregular,
        answer,
      };
    }
    case "relay": {
      const reverse = r(0, 1);
      return {
        tag: reverse ? "Reverse" : "Match",
        face: arrow(answer ^ reverse),
        answer,
      };
    }
    case "detail": {
      const code = String(r(100000, 999999)),
        i = r(0, 5);
      const other =
        code.slice(0, i) +
        ((Number(code[i]) + r(1, 9)) % 10) +
        code.slice(i + 1);
      return {
        tag: "Compare",
        face: code + "\n" + (answer ? other : code),
        answer,
      };
    }
    case "sprint": {
      const a = r(3, 17),
        b = r(3, 12);
      return {
        tag: "Check the product",
        face:
          a +
          " × " +
          b +
          " = " +
          (a * b + (answer ? (r(0, 1) ? 1 : -1) * r(1, 5) : 0)),
        answer,
      };
    }
    default:
      return {
        tag: "Middle arrow",
        face: Array.from({ length: 5 }, (_, i) =>
          arrow(i === 2 ? answer : r(0, 1)),
        ).join(" "),
        answer,
      };
  }
}
export type Move = [number, number];
export function freshRun(day: string) {
  const mode = modeFor(day);
  return {
    day,
    mode,
    hits: 0,
    misses: 0,
    score: 0,
    until: duration,
    at: mode.limit ? delay(day, 0) : 0,
    note: "",
    ok: null as boolean | null,
    marks: [] as { points: number }[],
    pumps: 0,
    balloons: 0,
    sets: 0,
    pins: 0,
    patterns: pinSet([], stream(day, "pins", 0)),
  };
}
export type Run = ReturnType<typeof freshRun>;
const delay = (day: string, n: number) =>
  350 + Math.floor(stream(day, "wait", n)() * 450);
export function pinAngle(run: Run, elapsed: number) {
  const { level, dir, initial, turn } = run.patterns[run.pins];
  return (
    initial +
    dir * dialTravel(level, (Math.max(0, elapsed - run.at) % turn) / turn)
  );
}
export function pumpRisk(run: Run) {
  const step = randomFor("daily/v2/" + run.day + "/risk", run.balloons)(2, 6);
  return decisionMath.risk(run.pumps, step);
}
function markFocus(run: Run, now: number, side: number) {
  const ms = now - run.at,
    limit = run.mode.limit;
  const q = cue(run.day, run.marks.length);
  const points =
    side !== q.answer || ms < 100
      ? 0
      : side === -1
        ? 100
        : speedMark(ms, limit);
  run.ok = points > 0;
  if (points) run.hits++;
  else run.misses++;
  run.marks.push({ points });
  run.score = focusScore(run.marks).score;
  run.note =
    ms < 100
      ? "Too early"
      : side === -1
        ? points
          ? "Good hold · 100"
          : "Time’s up"
        : points
          ? points + "/100 · " + ms + " ms"
          : q.answer === -1
            ? "Wait when alone"
            : "Miss · 0";
  run.at = now + delay(run.day, run.marks.length);
}
// Account for every expired cue, including when the tab was in the background.
export function expire(run: Run, now: number) {
  const limit = run.mode.limit;
  while (limit && run.at + limit <= Math.min(now, run.until))
    markFocus(run, run.at + limit, -1);
}
export function play(run: Run, ms: number, side: number) {
  expire(run, ms);
  if (ms >= run.until || ms < run.at || !(side === 0 || side === 1))
    return false;
  if (run.mode.id === "balloon") {
    if (side === 1) {
      if (!run.pumps) return false;
      run.score += 10 * run.pumps;
      run.note = "Banked +" + 10 * run.pumps;
      run.hits++;
      run.ok = true;
    } else {
      const risk = pumpRisk(run);
      const roll = randomFor(
        "daily/v2/" + run.day + "/burst/" + run.balloons,
        run.pumps,
      )(1, 100);
      if (roll > risk) {
        run.pumps++;
        run.note = "+10 to bank";
        run.ok = true;
        run.at = ms + gap;
        return true;
      }
      run.note = "Burst · −10 seconds";
      run.misses++;
      run.ok = false;
      run.until = Math.max(ms, run.until - 10000);
    }
    run.balloons++;
    run.pumps = 0;
    run.at = ms + 800;
  } else if (run.mode.id === "safe") {
    if (side !== 0) return false;
    const { width, target } = run.patterns[run.pins];
    const distance = Math.abs(
      ((((pinAngle(run, ms) - target + 180) % 360) + 360) % 360) - 180,
    );
    run.ok = distance <= width / 2;
    if (run.ok) {
      run.hits++;
      run.pins++;
      run.note = run.pins % 2 ? "Pin set · reverse" : "Level cleared";
      if (run.pins === pinsPerSet) {
        run.sets++;
        run.pins = 0;
        run.patterns = pinSet(run.patterns, stream(run.day, "pins", run.sets));
        run.note = "Set cleared · new patterns";
      }
    } else {
      run.misses++;
      run.pins = 0;
      run.note = "Miss · back to level 1";
    }
    run.score = Math.max(
      run.score,
      run.sets * 15 + Math.floor(run.pins / 2) + 1,
    );
    run.at = ms + 500;
  } else markFocus(run, ms, side);
  return true;
}
export function summary(run: Run) {
  const { score, hits, misses, until, pumps } = run;
  return { score, hits, misses, until, pumps };
}
export function scoreRun(day: string, moves: Move[]) {
  if (
    !Array.isArray(moves) ||
    !moves.length ||
    moves.length > Math.ceil(duration / gap)
  )
    return null;
  const run = freshRun(day);
  let last = -gap;
  for (const m of moves) {
    if (
      !Array.isArray(m) ||
      m.length !== 2 ||
      !Number.isInteger(m[0]) ||
      m[0] - last < gap ||
      !play(run, m[0], m[1])
    )
      return null;
    last = m[0];
  }
  expire(run, duration);
  return summary(run);
}
export type Entry = { player: string; score: number };
export function recordOnce(rows: Entry[], entry: Entry) {
  const old = rows.find((row) => row.player === entry.player);
  if (old) return rows;
  return [...rows, entry];
}
export function standings(rows: Entry[], player: string) {
  const sorted = [...rows].sort(
    (a, b) => b.score - a.score || a.player.localeCompare(b.player),
  );
  let rank = 0;
  const table = sorted.map((row, i) => {
    if (row.score !== sorted[i - 1]?.score) rank = i + 1;
    return {
      rank,
      name: "Player " + row.player.slice(0, 8).toUpperCase(),
      mine: row.player === player,
      score: row.score,
    };
  });
  const me = table.find((p) => p.mine);
  const below = me ? table.filter((p) => p.score < me.score).length : 0;
  const ties = me
    ? table.filter((p) => !p.mine && p.score === me.score).length
    : 0;
  const percentile =
    me && table.length > 1
      ? Math.round((1000 * (below + ties / 2)) / (table.length - 1)) / 10
      : null;
  return { table, me, percentile };
}
export type DailyBoard = ReturnType<typeof standings>;
