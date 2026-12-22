import { right, type Session } from "./types.ts";
import { exerciseId } from "./bank.ts";
export function evidence(rows: { owner: string; payload: Session }[]) {
  type Group = {
    key: string;
    id: string;
    version: number;
    mode: string;
    assisted: boolean;
    attempts: number;
    skips: number;
    first: number;
    learners: Set<string>;
    wrong: Map<string, number>;
  };
  const by = new Map<string, Group>();
  for (const { owner, payload: s } of rows
    .slice()
    .sort((a, b) => a.payload.start - b.payload.start)) {
    if (!s.end || s.game) continue;
    s.questions.forEach((q, i) => {
      const id = exerciseId(q.id),
        version = q.edition ?? 0,
        assisted = !!s.assisted?.includes(i);
      const key = [id, version, s.mode, assisted].join("|");
      const group = by.get(key) ?? {
        id,
        key,
        version,
        assisted,
        mode: s.mode,
        attempts: 0,
        skips: 0,
        first: 0,
        learners: new Set<string>(),
        wrong: new Map<string, number>(),
      };
      by.set(key, group);
      const a = s.answers[i];
      if (!a) {
        group.skips++;
        return;
      }
      group.attempts++;
      const hit = right(q, a);
      if (hit && !group.learners.has(owner)) group.first++;
      group.learners.add(owner);
      if (!hit && q.choices?.includes(a))
        group.wrong.set(a, (group.wrong.get(a) ?? 0) + 1);
    });
  }
  return [...by.values()].map(({ wrong, learners, ...group }) => ({
    ...group,
    learners: learners.size,
    common: [...wrong.entries()].sort((a, b) => b[1] - a[1])[0],
  }));
}
