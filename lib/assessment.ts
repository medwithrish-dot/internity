import {
  categories,
  right,
  roles,
  levels,
  focus,
  shuffle,
  type Question,
  type Session,
  type View,
} from "./types.ts";
import { bank, exerciseId, sample, mergeBank } from "./bank.ts";
export function focusSkills(sessions: Session[]) {
  const tally = new Map<
    string,
    { cat: number; skill: string; total: number; misses: number }
  >();
  for (const session of sessions) {
    if (!session.end || session.game) continue;
    session.questions.forEach((q, i) => {
      if (!session.answers[i]) return;
      const key = q.cat + "|" + q.skill;
      const item = tally.get(key) ?? {
        cat: q.cat,
        skill: q.skill,
        total: 0,
        misses: 0,
      };
      item.total++;
      if (!right(q, session.answers[i])) item.misses++;
      tally.set(key, item);
    });
  }
  // Compare error rates with a small sample adjustment. Only use observed misses.
  return Array.from(tally.values())
    .filter((x) => x.misses > 0)
    .sort((a, b) => b.misses / (b.total + 2) - a.misses / (a.total + 2));
}
export function build(
  data: Record<string, unknown>,
  seed: number,
  id: string,
  now: number,
  extra: Question[] = [],
  recent: Session[] = [],
): Session | null {
  const { cat, role, level, count, seconds, mode, skill, calculator } = data;
  if (
    typeof cat !== "number" ||
    (cat !== -1 && !categories[cat]) ||
    typeof role !== "number" ||
    !focus[role] ||
    typeof level !== "number" ||
    (level !== -1 && !levels[level]) ||
    typeof count !== "number" ||
    !Number.isInteger(count) ||
    count < 1 ||
    count > 40 ||
    typeof seconds !== "number" ||
    ![0, 30, 60, 120, 90, 180, 240].includes(seconds) ||
    typeof calculator !== "boolean" ||
    (mode !== "Exam" && mode !== "Learn") ||
    typeof skill !== "string"
  )
    return null;
  const { collection, duration } = data;
  if (
    collection !== undefined &&
    (typeof collection !== "string" ||
      !collection ||
      data.selection ||
      data.targeted)
  )
    return null;
  if (
    duration !== undefined &&
    (typeof duration !== "number" ||
      !Number.isInteger(duration) ||
      duration < 30 ||
      duration > 14400 ||
      seconds !== 0)
  )
    return null;
  const manual = data.selection;
  if (
    manual !== undefined &&
    (mode !== "Learn" ||
      !Array.isArray(manual) ||
      manual.length !== count ||
      new Set(manual).size !== count ||
      manual.some((k) => typeof k !== "string"))
  )
    return null;
  const pool = shuffle(
    mergeBank(manual ? bank : sample(seed % 12), extra).filter(
      (q) =>
        (manual
          ? manual.includes(q.id)
          : cat < 0
            ? focus[role].includes(q.cat)
            : q.cat === cat) &&
        (!collection || q.collection === collection) &&
        (level < 0 || q.level === level) &&
        (!skill || q.skill === skill),
    ),
    seed,
  );
  // Treat a different set of figures as the same exercise. Within each
  // recency band, draw across skills before taking more of the same family.
  if (!manual) {
    const seen = new Map<string, number>();
    const contexts = new Set<string>();
    recent.forEach((s, i) =>
      s.questions.forEach((q) => {
        const k = exerciseId(q.id);
        if (!seen.has(k)) seen.set(k, recent.length - i);
        if (q.context) contexts.add(q.context);
      }),
    );
    const drawn = new Map<string, number>();
    const ranked = pool.map((q) => {
      const age = seen.get(exerciseId(q.id)) ?? 0;
      const familiar = Number(!!q.context && contexts.has(q.context));
      const group = q.id.match(/^field-[^-]+-/)?.[0] ?? q.skill;
      const key = [age, familiar, q.cat, group].join("|");
      const position = drawn.get(key) ?? 0;
      drawn.set(key, position + 1);
      return { q, age, familiar, position };
    });
    ranked.sort(
      (a, b) =>
        a.age - b.age || a.familiar - b.familiar || a.position - b.position,
    );
    ranked.forEach(({ q }, i) => {
      pool[i] = q;
    });
  }
  // Mix the selected subjects before filling the remaining places.
  const chosen = new Set<Question>();
  if (data.targeted === true) {
    if (mode !== "Exam" || manual || skill) return null;
    const weak = focusSkills(recent)
      .filter((row) =>
        pool.some((q) => q.cat === row.cat && q.skill === row.skill),
      )
      .slice(0, 3);
    if (!weak.length) return null;
    const groups = weak.map((row) =>
      pool.filter((q) => q.cat === row.cat && q.skill === row.skill),
    );
    for (let j = 0; j < count && chosen.size < Math.ceil(count / 2); j++) {
      for (const group of groups) {
        if (group[j]) chosen.add(group[j]);
        if (chosen.size === Math.ceil(count / 2)) break;
      }
    }
  }
  if (!manual && !collection && cat < 0)
    for (const c of shuffle(focus[role], seed)) {
      const candidate = pool.find((q) => q.cat === c);
      if (candidate) chosen.add(candidate);
    }
  // Avoid giving away a later inference by repeating a passage in one set.
  const ordered = [...new Set([...chosen, ...pool])];
  const passages = new Set<string>(),
    deferred: Question[] = [];
  const fresh = ordered.filter((q) => {
    if (manual || !q.context) return true;
    if (passages.has(q.context)) {
      deferred.push(q);
      return false;
    }
    passages.add(q.context);
    return true;
  });
  // Vary option positions on retries. The stored session keeps that order on resume.
  const questions = [...fresh, ...deferred].slice(0, count).map((q, i) =>
    q.choices
      ? {
          ...q,
          choices: shuffle(q.choices, Math.imul(seed + i, 2654435761) >>> 0),
        }
      : q,
  );
  if (questions.length !== count) return null;
  return {
    id,
    rev: 0,
    version: 1,
    seed,
    start: now,
    end: 0,
    deadline:
      mode === "Learn"
        ? 0
        : duration
          ? now + duration * 1000
          : seconds
            ? now + 1000 * seconds * count
            : 0,
    title:
      data.targeted === true
        ? "Focus mock · " + (categories[cat] || roles[role])
        : manual
          ? count === 1
            ? questions[0].skill
            : "Custom practice set"
          : collection || skill || categories[cat] || roles[role],
    role,
    calculator,
    mode,
    questions,
    answers: questions.map(() => ""),
    checked: [],
    saved: [],
    events: [],
  };
}
export function view(s: Session, now: number): View {
  return {
    ...s,
    now,
    questions: s.questions.map((q, i) => {
      if (s.end || (s.mode === "Learn" && !s.deadline && s.checked.includes(i)))
        return q;
      const {
        id,
        cat,
        skill,
        level,
        text,
        choices,
        unit,
        context,
        diagram,
        table,
        hint,
      } = q;
      return {
        id,
        cat,
        skill,
        level,
        text,
        choices,
        unit,
        context,
        diagram,
        table,
        collection: q.collection,
        exhibits: q.exhibits,
        grid: q.grid,
        concept: s.mode === "Learn" && !s.deadline ? q.concept : undefined,
        hint: s.mode === "Learn" && !s.deadline ? hint : undefined,
      };
    }),
  };
}
export function respond(
  s: Session,
  data: Record<string, unknown>,
  now: number,
) {
  if (s.end || s.mode === "Game") return false;
  if (s.deadline && now >= s.deadline) {
    s.end = s.deadline;
    return true;
  }
  const { i, action, answer } = data;
  if (action === "submit") {
    s.end = now;
    return true;
  }
  if (typeof i !== "number" || !Number.isInteger(i) || !s.questions[i])
    return false;
  if (action === "bookmark") {
    s.saved = s.saved.includes(i)
      ? s.saved.filter((j) => j !== i)
      : [...s.saved, i];
    return true;
  }
  if (
    action === "assist" &&
    s.mode === "Learn" &&
    !s.deadline &&
    !s.checked.includes(i)
  ) {
    s.assisted = Array.from(new Set([...(s.assisted ?? []), i]));
    return true;
  }
  if (
    s.checked.includes(i) ||
    typeof answer !== "string" ||
    answer.length > 100 ||
    !["answer", "check"].includes(String(action))
  )
    return false;
  const q = s.questions[i];
  if (
    answer &&
    (q.grid
      ? answer.length !== q.grid.groups.flat().length ||
        q.grid.groups.some(
          (group, j) =>
            group.some((_, i) => !group[+answer[j * group.length + i] - 1]) ||
            new Set(answer.slice(j * group.length, (j + 1) * group.length))
              .size !== group.length,
        )
      : q.choices
        ? !q.choices.includes(answer)
        : !/^-?(?:\d+\.?\d*|\.\d+)$/.test(answer))
  )
    return false;
  if (action === "check") {
    if (s.mode !== "Learn" || s.deadline || !answer) return false;
    s.checked.push(i);
  }
  s.answers[i] = answer;
  return true;
}
