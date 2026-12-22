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
  if (q.exhibits !== undefined) {
    if (
      !ok(q.collection) ||
      !Array.isArray(q.exhibits) ||
      q.exhibits.length < 2 ||
      q.exhibits.length > 12 ||
      q.exhibits.some(
        (t, i) =>
          !ok(t?.title) ||
          t.title[0] !== String.fromCharCode(65 + i) ||
          !Array.isArray(t.rows) ||
          t.rows.length < 2 ||
          t.rows.length > 50 ||
          t.rows.some(
            (r) =>
              !Array.isArray(r) ||
              r.length < 2 ||
              r.length > 12 ||
              r.length !== t.rows[0].length ||
              !r.every(ok),
          ),
      ) ||
      !Array.isArray(q.cells) ||
      q.cells.some(
        (c) =>
          typeof c !== "string" ||
          !/^[A-L](?:[1-9](?:\.[1-9])?)?$/.test(c) ||
          !q.exhibits?.[c.charCodeAt(0) - 65]?.rows[+c[1] || 0]?.[+c[3] || 0],
      )
    )
      return null;
  }
  if (q.grid || q.diagram || q.table) return null;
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
    ...(q.exhibits
      ? {
          exhibits: q.exhibits.map(({ title, rows }) => ({ title, rows })),
          collection: q.collection,
          cells: q.cells,
        }
      : {}),
    ...(ok(q.context) ? { context: q.context } : {}),
    ...(ok(q.concept) ? { concept: q.concept } : {}),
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
