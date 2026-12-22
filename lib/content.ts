import { admin } from "./supabase/admin";
import { local, viewer, Issue } from "./store";
import { bank } from "./bank";
import { preview } from "./expansion";
import { concepts } from "./concepts";
export function studyCards() {
  return local ? concepts : [];
}
import type { Question } from "./types";
export type Content = {
  slug: string;
  revision: number;
  status: "draft" | "published" | "withdrawn";
  source: string;
  item: Question;
};
export async function editor() {
  const { user } = await viewer();
  return !local &&
    user &&
    process.env.INTERNITY_EDITOR_IDS?.split(",")
      .map((s) => s.trim())
      .includes(user.id)
    ? user.id
    : null;
}
export async function content(): Promise<Content[]> {
  if (local) return [];
  const { data, error } = await admin()
    .from("prep_content")
    .select("slug,revision,status,source,item")
    .order("revision", { ascending: false });
  if (error)
    throw new Issue("Content library unavailable. Check migration.", 503);
  return data;
}
export async function published() {
  if (local) return preview;
  const rows = await content();
  const active = new Map<string, Question>();
  const seen = new Set<string>();
  for (const row of rows) {
    if (row.status === "draft" || seen.has(row.slug)) continue;
    seen.add(row.slug);
    if (row.status === "published") active.set(row.slug, row.item);
  }
  return Array.from(active.values());
}
export async function library() {
  return [...bank, ...(await published())].map(
    ({ cat, skill, level, id, collection, exhibits }) => ({
      collection,
      exhibits,
      cat,
      skill,
      level,
      id,
    }),
  );
}
