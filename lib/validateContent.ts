import { categories, levels, type Question } from "./types.ts";
export function validateItem(q: Question, id: string): Question | null {
  const ok = (s: unknown) =>
    typeof s === "string" && s.trim() && s.length < 1500;
  if (
    !q ||
    !Number.isInteger(q.cat) ||
    !categories[q.cat] ||
    !Number.isInteger(q.level) ||
    !levels[q.level] ||
    ![q.skill, q.text, q.key, q.why, q.hint].every(ok)
  )
    return null;
  if (
    !Array.isArray(q.choices) ||
    q.choices.length < 2 ||
    q.choices.length > 5 ||
    !q.choices.every((option) => ok(option) && option.length <= 100) ||
    new Set(q.choices.map((s) => s.toLowerCase().trim())).size !==
      q.choices.length ||
    !q.choices.includes(q.key)
  )
    return null;
  return {
    id,
    cat: q.cat,
    skill: q.skill,
    level: q.level,
    text: q.text,
    choices: q.choices,
    key: q.key,
    why: q.why,
    hint: q.hint,
  };
}
