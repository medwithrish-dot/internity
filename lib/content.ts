import { admin } from "./supabase/admin";
import { local, viewer, Issue } from "./store";
import { bank, mergeBank } from "./bank";
import { cache } from "react";
import { approved, type Revision } from "./revisions";
import { preview } from "./expansion";
import { concepts } from "./concepts";
export async function studyCards() {
  return local ? concepts : approved(await content()).cards;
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
export const content = cache(async (): Promise<Revision[]> => {
  if (local) return [];
  const rows: Revision[] = [];
  for (;;) {
    const { data, error } = await admin()
      .from("prep_content")
      .select("slug,revision,status,source,item")
      .order("revision", { ascending: false })
      .order("slug")
      .range(rows.length, rows.length + 499);
    if (error)
      throw new Issue("Content library unavailable. Check migration.", 503);
    rows.push(...data);
    if (data.length < 500) return rows;
  }
});
export async function published() {
  if (local) return preview;
  return approved(await content()).questions;
}

// Only pages can fall back to the built-in banks. Staff tools, assessment
// starts and coaching must still use content(), published() or studyCards().
const publicExtras = cache(async () => {
  if (local) return { questions: preview, cards: concepts, available: true };
  try {
    return { ...approved(await content()), available: true };
  } catch {
    // Later pages can contain withdrawals. Never serve a partial history
    // or substitute the unpublished local preview.
    console.warn("Published content unavailable. Showing built-in material.");
    return { questions: [], cards: [], available: false };
  }
});
export async function catalogueAvailable() {
  return (await publicExtras()).available;
}
export async function publicQuestions() {
  return (await publicExtras()).questions;
}
export async function publicStudyCards() {
  return (await publicExtras()).cards;
}
export async function library() {
  return mergeBank(bank, await publicQuestions()).map(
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
