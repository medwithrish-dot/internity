import { exerciseId } from "./bank.ts";
import { right, type Session } from "./types.ts";

// A student may resume an older set after submitting a newer one.
export function practiceProgress(sessions: Session[]) {
  const results = new Map<string, boolean>(),
    saved = new Set<string>();
  for (const session of [...sessions].sort((a, b) => b.end - a.end)) {
    if (!session.end || session.game) continue;
    session.questions.forEach((q, i) => {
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
export function resumable(sessions: Session[], now = Date.now()) {
  return sessions.find(
    (s) => !s.game && !s.end && (!s.deadline || s.deadline > now),
  );
}
