import type { Question } from "./types.ts";
import type { Concept } from "./concepts.ts";
export type Revision = {
  slug: string;
  revision: number;
  status: "draft" | "published" | "withdrawn";
  source: string;
  item: Question | Concept;
};
export const reviewSlug = (item: Question | Concept) =>
  ("prompt" in item ? "study-v1-" : "exercise-v1-") + item.id;
export function current(rows: Revision[]) {
  const latest = new Map<string, Revision>();
  for (const row of rows)
    if (
      row.status !== "draft" &&
      (latest.get(row.slug)?.revision ?? 0) < row.revision
    )
      latest.set(row.slug, row);
  return latest;
}
export function approved(rows: Revision[]) {
  const questions: Question[] = [],
    cards: Concept[] = [];
  for (const row of current(rows).values()) {
    if (row.status !== "published") continue;
    if ("prompt" in row.item) cards.push(row.item);
    else questions.push({ ...row.item, edition: row.revision });
  }
  return { questions, cards };
}
export function planChanges(
  catalogue: (Question | Concept)[],
  rows: Revision[],
  requests: { slug: string; revision: number; restore?: number }[],
  level: number,
  source: string,
  status: Revision["status"],
) {
  if (
    !Array.isArray(requests) ||
    !requests.length ||
    requests.length > 100 ||
    typeof source !== "string" ||
    !source.trim() ||
    source.length > 400 ||
    !["published", "withdrawn", "draft"].includes(status) ||
    !Number.isInteger(level) ||
    level < -1 ||
    level > 3
  )
    return null;
  const result: Revision[] = [];
  const active = current(rows);
  for (const req of requests) {
    if (
      !req ||
      typeof req.slug !== "string" ||
      result.some((r) => r.slug === req.slug)
    )
      return null;
    const { slug, revision, restore } = req;
    const base = catalogue.find((q) => reviewSlug(q) === slug);
    const history = rows.filter((r) => r.slug === slug);
    if (
      !base ||
      history.some((r) => reviewSlug(r.item) !== slug) ||
      revision !== Math.max(0, ...history.map((r) => r.revision)) + 1
    )
      return null;
    const previous = restore
      ? history.find((r) => r.revision === restore)
      : active.get(slug);
    if (restore && !previous) return null;
    const original = previous?.item ?? base;
    const item =
      level === -1 || restore
        ? original
        : {
            ...original,
            level,
            ...("text" in original ? { ratingReason: source } : {}),
          };
    if (item.level > 2 && "prompt" in item) return null;
    result.push({ slug, revision, source, status, item });
  }
  return result;
}
