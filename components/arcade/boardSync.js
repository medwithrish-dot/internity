import { roundData, circuitMetrics } from "../../lib/circuitMetrics.js";
import { keepResult, recentResults } from "./standings.js";
async function send(game, data) {
  try {
    const res = await fetch(
      "/api/leaderboard?game=" + encodeURIComponent(game),
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        keepalive: true,
        signal: AbortSignal.timeout(10000),
      },
    );
    return await res.json();
  } catch {
    return null;
  }
}
export function beginRanked(game, enabled) {
  return enabled ? send(game, { action: "start" }) : null;
}
export async function finishRanked(game, result, started, target) {
  if (!target) return;
  try {
    const rounds = roundData(game, result);
    const marks = circuitMetrics(game, rounds);
    if (!marks || marks.score !== result.score) {
      target.textContent = "This run didn’t qualify for the leaderboard.";
      return;
    }
    const saved = keepResult(game, marks);
    const view = recentResults(game);
    const count = view.counts[game];
    const note =
      "Last " +
      count +
      " · " +
      view.score.toFixed(1) +
      "/100" +
      (saved ? "" : " · This tab only");
    target.textContent = note;
    if (!started) return;
    const start = await started;
    if (start?.state === "opted_out") return;
    const response = start?.ticket
      ? await send(game, { action: "submit", ticket: start.ticket, rounds })
      : null;
    target.textContent =
      note +
      (response?.state === "ok"
        ? " · Ranked runs " + response.count + "/3"
        : " · Unranked run");
  } catch {
    target.textContent = "Leaderboard unavailable for this run.";
  }
}
