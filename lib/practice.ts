import { exerciseId } from "./bank.ts";
import { categories, right, type Session } from "./types.ts";

// A student may resume an older set after submitting a newer one.
export function practiceProgress(sessions: Session[]) {
  const results = new Map<string, boolean>(),
    saved = new Set<string>();
  for (const session of [...sessions].sort(
    (a, b) => (b.end || b.start) - (a.end || a.start),
  )) {
    if (session.game) continue;
    session.questions.forEach((q, i) => {
      if (
        !session.end &&
        !(session.mode === "Learn" && session.checked.includes(i))
      )
        return;
      const key = exerciseId(q.id);
      if (session.saved.includes(i)) saved.add(key);
      if (session.answers[i] && !results.has(key))
        results.set(key, right(q, session.answers[i]));
    });
  }
  return (id: string) => ({
    result: results.get(exerciseId(id)),
    saved: saved.has(exerciseId(id)),
  });
}

export function bankSummary(
  questions: { id: string; cat: number; result?: boolean }[],
) {
  const rows = categories.map((name, cat) => ({
    name,
    cat,
    completed: 0,
    total: 0,
  }));
  const seen = new Set<string>();
  let completed = 0;
  for (const q of questions) {
    const id = exerciseId(q.id);
    if (seen.has(id) || !rows[q.cat]) continue;
    seen.add(id);
    rows[q.cat].total++;
    if (q.result !== undefined) {
      rows[q.cat].completed++;
      completed++;
    }
  }
  return { rows, completed, total: seen.size };
}

export function resumeLinks(sessions: Session[], now = Date.now()) {
  const links = new Map<string, string>();
  for (const s of sessions) {
    if (s.mode !== "Learn" || !resumable([s], now)) continue;
    s.questions.forEach((q, i) => {
      const id = exerciseId(q.id);
      if (!links.has(id)) links.set(id, "/session/" + s.id + "?question=" + i);
    });
  }
  return (id: string) => links.get(exerciseId(id));
}
export function resumable(sessions: Session[], now = Date.now()) {
  return sessions.find(
    (s) => !s.game && !s.end && (!s.deadline || s.deadline > now),
  );
}
