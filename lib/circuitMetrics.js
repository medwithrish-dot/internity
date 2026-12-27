import { deadlines, focusScore, speedMark } from "../components/arcade/focus.js";
import { dialTravel, pinsPerSet } from "../components/arcade/learning.js";
import { decisionMath } from "../components/arcade/decisions.js";

// Replay the choices rather than trusting a score or a claimed correct answer.
// The ticket bounds the run on the server. These checks establish consistency
// of the reported events, not proof that a particular person made the choices.
const games = {
  signal: focus, filter: focus, switch: focus,
  trail: memory, positions: memory, rotation: memory,
  forecast, safe, balloon, poker,
};

export function isCircuitGame(game) {
  return typeof game === "string" && Object.hasOwn(games, game);
}

// Omit the review DOM, labels, points, answers and summary from the request.
export function roundData(game, result) {
  if (!isCircuitGame(game) || !Array.isArray(result?.rounds)) return null;
  return result.rounds.map(row => row?.replay);
}

export function circuitMetrics(game, rounds) {
  if (!isCircuitGame(game) || !Array.isArray(rounds) || !rounds.length || rounds.length > 1000) return null;
  return games[game](rounds, game);
}

const tuple = (row, n) => Array.isArray(row) && row.length === n;
const int = (v, lo, hi) => Number.isInteger(v) && v >= lo && v <= hi;
const bit = v => v === 0 || v === 1;
const bool = v => typeof v === "boolean";
const distinct = (cells, n, count) => tuple(cells, n) && new Set(cells).size === n &&
  Array.from(cells).every(cell => int(cell, 0, count - 1));
const marks = (score, correct, n, ms = null) => ({score, accuracy: 100 * correct / n, ms});

function focusAnswer(game, cue) {
  if (game === "signal") {
    if (!tuple(cue, 5) || !bit(cue[2])) return null;
    const outer = [cue[0], cue[1], cue[3], cue[4]];
    if (outer.every(x => x === 2)) return -1;
    return outer.every(bit) ? cue[2] : null;
  }
  if (game === "filter") {
    if (!tuple(cue, 2) || !["triangle", "disc"].includes(cue[0]) ||
        !["stripe", "plain", "bubble"].includes(cue[1])) return null;
    return cue[0] === "triangle" && cue[1] === "stripe" ? 0 : 1;
  }
  if (!tuple(cue, 3)) return null;
  const [top, sides, irregular] = cue;
  if (!bool(top) || !int(sides, 3, 8) || !bool(irregular) || (top && irregular)) return null;
  return top ? Number(sides % 2 === 0) : Number(!irregular);
}

function focus(rows, game) {
  if (![6, 12, 40].includes(rows.length)) return null;
  const limit = deadlines[game], scored = [];
  let correct = 0, presses = 0, sum = 0;
  for (const row of rows) {
    if (!tuple(row, 3)) return null;
    const [cue, choice, ms] = row;
    const expected = focusAnswer(game, cue);
    if (expected === null || !int(choice, -1, 1) || !Number.isFinite(ms) ||
        ms < 0 || ms > limit || (choice === -1) !== (ms === limit)) return null;
    const ok = choice === expected && ms >= 100;
    scored.push({points: ok ? (choice === -1 ? 100 : speedMark(ms, limit)) : 0});
    if (ok) {
      correct++;
      if (choice !== -1) { presses++; sum += ms; }
    }
  }
  return marks(focusScore(scored).score, correct, rows.length, presses ? sum / presses : null);
}

function memory(rows, game) {
  const trail = game === "trail", rotation = game === "rotation", cap = trail ? 16 : 25;
  let size = trail ? 5 : 4, lives = 2, wins = 0, best = 0;
  for (const row of rows) {
    if (!lives || best === cap || !tuple(row, rotation ? 3 : 2)) return null;
    const [targets, selection] = row;
    const cells = trail ? 16 : rotation || size <= 12 ? 25 : size <= 18 ? 36 : 49;
    if (!distinct(targets, size, cells)) return null;
    let pass;
    if (rotation) {
      const changed = selection, clicked = row[2];
      if (!targets.includes(changed) || !targets.includes(clicked)) return null;
      pass = clicked === changed;
    } else {
      if (!Array.isArray(selection) || !int(selection.length, 1, size) ||
          !distinct(selection, selection.length, cells)) return null;
      // A wrong click immediately ends the round. Correct partials cannot finish it.
      const firstMiss = selection.findIndex((v, i) => trail ? v !== targets[i] : !targets.includes(v));
      pass = firstMiss === -1;
      if (pass ? selection.length !== size : firstMiss !== selection.length - 1) return null;
    }
    if (pass) { wins++; best = Math.max(best, size); size++; }
    else { lives--; size = Math.max(2, size - 1); }
  }
  if (lives && best !== cap) return null;
  const score = best === cap ? 100 : Math.round(90 * Math.sqrt(best / cap) + 10 * wins / rows.length);
  return marks(score, wins, rows.length);
}

function forecast(rows) {
  if (rows.length !== 77) return null;
  const odds = [95, 90, 70, 50, 40, 30, 15, 10];
  const block = new Set();
  let possible = 0, earned = 0, scored = 0, correct = 0;
  for (const [i, row] of rows.entries()) {
    if (!tuple(row, 2)) return null;
    const [day, choice] = row;
    if (i % 8 === 0) block.clear();
    if (!odds.includes(day) || block.has(day) || rows[i - 1]?.[0] === day ||
        !(choice === null || bool(choice))) return null;
    block.add(day);
    if (i < 16 || day === 50) continue;
    const gap = Math.abs(2 * day - 100);
    possible += gap;
    scored++;
    if (choice === (day > 50)) { earned += gap; correct++; }
  }
  // The last five contain two day favourites, two night favourites and one tie.
  if (!block.has(50) || [...block].filter(day => day > 50).length !== 2) return null;
  return marks(Math.round(100 * earned / possible), correct, scored);
}

function safe(rows) {
  let current = [], previous = [], hits = 0, pin = 0, points = 0, best = 0;
  for (const row of rows) {
    if (!tuple(row, 3)) return null;
    const [target, initial, elapsed] = row;
    const level = Math.floor(pin / 2) + 1, direction = pin % 2 ? -1 : 1;
    if (!int(target, 0, 345) || target % 15 || !Number.isFinite(initial) ||
        !Number.isFinite(elapsed) || elapsed < 0 || elapsed > 6 * 3600 * 1000) return null;
    const distance = direction * (target - initial);
    if (distance < 125 || distance > 235 || previous[pin]?.[0] === target) return null;
    if (current[pin] && (current[pin][0] !== target || current[pin][1] !== initial)) return null;
    current[pin] = row;
    const turn = 2200 - 70 * (level - 1), width = 84 - 4 * (level - 1);
    const angle = initial + direction * dialTravel(level, (elapsed % turn) / turn);
    const offset = ((angle - target + 180) % 360 + 360) % 360 - 180;
    const quality = 1 - Math.abs(offset) / (width / 2);
    if (quality >= 0) {
      hits++;
      points += Math.round(70 + 30 * quality);
      best = Math.max(best, points);
      if (++pin < pinsPerSet) continue;
      previous = current;
      current = [];
    }
    pin = points = 0;
  }
  return marks(Math.round(best / pinsPerSet), hits, rows.length);
}

function balloon(rows) {
  if (rows.length !== 10) return null;
  const seen = Array(7).fill(0);
  let sum = 0, perfect = 0;
  for (const row of rows) {
    if (!tuple(row, 3)) return null;
    const [step, count, burst] = row;
    if (!int(step, 2, 6) || ++seen[step] > 2 || !bit(burst) ||
        !int(count, burst ? 2 : 1, 1 + Math.ceil(100 / step))) return null;
    const {values, pump} = decisionMath.balloonValues(step);
    // All actions prior to this count were successful pumps. Bursts count
    // as one more pump decision but do not penalise an optimal choice.
    let regret = 0;
    for (let i = 0; i <= count; i++) {
      const value = i === count && !burst ? i * 10 : pump[i];
      regret += Math.max(0, values[i] - value);
    }
    const points = Math.max(0, 100 - Math.ceil(100 * regret / values[0] - 1e-8));
    sum += points;
    if (points === 100) perfect++;
  }
  return marks(Math.round(sum / rows.length), perfect, rows.length);
}

function poker(rows) {
  if (rows.length !== 10) return null;
  // Validate the whole payload before enumerating any opponent hands.
  for (const row of rows) {
    if (!tuple(row, 4)) return null;
    const [cards, pot, cost, action] = row;
    if (!distinct(cards, 6, 52) || !int(pot, 20, 100) || pot % 10 ||
        !int(cost, 10, pot * .8) || cost % 5 || !bit(action)) return null;
  }
  let calls = 0, correct = 0;
  for (const [i, [cards, pot, cost, action]] of rows.entries()) {
    const {equity} = decisionMath.hiddenOdds(cards.slice(0, 2), cards.slice(2));
    const call = (pot + cost) * equity > cost;
    const valid = decisionMath.pokerPrices(equity, call, i);
    if (!valid.some(price => price.pot === pot && price.cost === cost)) return null;
    if (call) calls++;
    if (Boolean(action) === call) correct++;
  }
  return calls === 5 ? marks(correct * 10, correct, rows.length) : null;
}
