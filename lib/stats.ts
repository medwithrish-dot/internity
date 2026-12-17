import { right, type Session } from "./types.ts";
export function stats(sessions: Session[]) {
  const rows = sessions.flatMap((s) =>
    s.questions.map((q, i) => ({
      q,
      a: s.answers[i],
      correct: right(q, s.answers[i]),
    })),
  );
  const answered = rows.filter((r) => r.a);
  const skills = Array.from(new Set(answered.map((r) => r.q.skill)))
    .map((skill) => {
      const items = answered.filter((r) => r.q.skill === skill);
      const hits = items.filter((r) => r.correct).length;
      return {
        skill,
        total: items.length,
        hits,
        accuracy: Math.round((hits / items.length) * 100),
        href:
          "/practice?cat=" +
          items[0].q.cat +
          "&skill=" +
          encodeURIComponent(skill),
      };
    })
    .sort((a, b) => a.accuracy - b.accuracy || b.total - a.total);
  const correct = answered.filter((r) => r.correct).length;
  return {
    total: rows.length,
    attempted: answered.length,
    correct,
    accuracy: answered.length
      ? Math.round((100 * correct) / answered.length) + "%"
      : "—",
    skills,
  };
}
