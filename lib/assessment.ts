import {
  categories,
  roles,
  levels,
  focus,
  shuffle,
  type Question,
  type Session,
  type View,
} from "./types.ts";
import { sample } from "./bank.ts";
export function build(
  data: Record<string, unknown>,
  seed: number,
  id: string,
  now: number,
  extra: Question[] = [],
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
  const pool = shuffle(
    [...sample(seed % 12), ...extra].filter(
      (q) =>
        (cat < 0 ? focus[role].includes(q.cat) : q.cat === cat) &&
        (level < 0 || q.level === level) &&
        (!skill || q.skill === skill),
    ),
    seed,
  );
  // Mix the selected subjects before filling the remaining places.
  const chosen = new Set<Question>();
  if (cat < 0)
    for (const c of shuffle(focus[role], seed)) {
      const candidate = pool.find((q) => q.cat === c);
      if (candidate) chosen.add(candidate);
    }
  const questions = [...new Set([...chosen, ...pool])].slice(0, count);
  if (questions.length !== count) return null;
  return {
    id,
    rev: 0,
    version: 1,
    seed,
    start: now,
    end: 0,
    deadline: seconds ? now + 1000 * seconds * count : 0,
    title: skill || categories[cat] || roles[role],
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
      if (s.end || s.checked.includes(i)) return q;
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
        hint: s.mode === "Learn" ? hint : undefined,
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
    s.checked.includes(i) ||
    typeof answer !== "string" ||
    answer.length > 100 ||
    !["answer", "check"].includes(String(action))
  )
    return false;
  const q = s.questions[i];
  if (
    answer &&
    (q.choices
      ? !q.choices.includes(answer)
      : !/^-?(?:\d+\.?\d*|\.\d+)$/.test(answer))
  )
    return false;
  if (action === "check") {
    if (s.mode !== "Learn" || !answer) return false;
    s.checked.push(i);
  }
  s.answers[i] = answer;
  return true;
}
