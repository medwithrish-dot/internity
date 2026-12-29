import "server-only";
import { createClient } from "@supabase/supabase-js";
import { Issue, local, notebook, putBook } from "./store";
import { admin, hasServerKey } from "./supabase/admin";

// Select a single backend. A failed read must never open a second attempt
// by retrying in a different store.
const url = process.env.INTERNITY_DAILY_SUPABASE_URL;
const secret = process.env.INTERNITY_DAILY_SUPABASE_SECRET_KEY;
const dedicated = url !== undefined || secret !== undefined;
const files =
  local && !process.env.VERCEL && process.env.NODE_ENV !== "production";
const table = dedicated ? "internity_daily_v1" : "prep_notebooks";
export const dailyReady =
  files ||
  (dedicated
    ? !!(url && secret)
    : !!(!local && process.env.NEXT_PUBLIC_SUPABASE_URL && hasServerKey));

const unavailable = () => new Issue("Daily rankings are unavailable.", 503);
function check(key: string) {
  if (!dailyReady) throw unavailable();
  if (!/^daily-(board-v1:\d{4}-\d{2}-\d{2}|ticket-v1:[a-f0-9]{24})$/.test(key))
    throw new Issue("Invalid daily document.");
}
function documents() {
  // A public auth key is unnecessary for the server-only notebook fallback.
  const db = dedicated
    ? createClient(url!, secret!, {
        auth: { persistSession: false, autoRefreshToken: false },
      })
    : admin();
  return db.from(table);
}
export async function readDaily(
  key: string,
): Promise<{ rev: number; data?: unknown }> {
  check(key);
  if (files) {
    const doc = await notebook(key);
    return { rev: doc.rev, data: "data" in doc ? doc.data : undefined };
  }
  const { data, error } = await documents()
    .select("revision,payload")
    .eq("owner", key)
    .maybeSingle();
  if (error) throw unavailable();
  if (!data) return { rev: 0 };
  if (data.payload?.rev !== data.revision || !data.payload.data)
    throw unavailable();
  return { rev: data.revision, data: data.payload.data };
}
export async function saveDaily(
  key: string,
  rev: number,
  data: unknown,
): Promise<void> {
  check(key);
  const payload = { rev: rev + 1, items: [], data };
  if (files) return putBook(key, payload);
  const row = {
    revision: payload.rev,
    payload,
    updated_at: new Date().toISOString(),
  };
  const docs = documents();
  const query =
    rev === 0
      ? docs.insert({ ...row, owner: key })
      : docs.update(row).eq("owner", key).eq("revision", rev);
  const { error, data: saved } = await query.select("revision");
  if (error?.code === "23505" || (!error && !saved?.length))
    throw new Issue("Daily record changed.", 409);
  if (error) throw unavailable();
}
