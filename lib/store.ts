import "server-only";
import { grantKey } from "./complimentary";
import { cookies } from "next/headers";
import { cache } from "react";
import { createHash, randomUUID } from "node:crypto";
import { readFileSync, writeFileSync, renameSync, mkdirSync } from "node:fs";
import { createClient } from "./supabase/server";
import { admin, hasServerKey } from "./supabase/admin";
import type { Session } from "./types";
export class Issue extends Error {
  status: number;
  constructor(message: string, status = 400) {
    super(message);
    this.status = status;
  }
}
export const local =
  process.env.INTERNITY_LOCAL === "1" ||
  (process.env.NODE_ENV === "development" &&
    process.env.INTERNITY_DB !== "supabase");
export const enabled = !!(
  process.env.NEXT_PUBLIC_SUPABASE_URL &&
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
  process.env.INTERNITY_LOCAL !== "1"
);
export const storageReady = local || (enabled && hasServerKey);
const db = () => {
  if (!hasServerKey || !enabled)
    throw new Issue("Online storage is not configured.", 503);
  return admin();
};
export const viewer = cache(async () => {
  const jar = await cookies();
  const user =
    enabled && jar.getAll().some((c) => c.name.startsWith("sb-"))
      ? (await (await createClient()).auth.getUser()).data.user
      : null;
  const token = jar.get("internity_guest")?.value;
  const owner =
    user?.id ??
    (token ? "g:" + createHash("sha256").update(token).digest("hex") : "");
  let premium = false, max = false, complimentary = false;
  if (user && !local && storageReady) {
    const { data, error } = await db()
      .from("profiles")
      .select("plan")
      .eq("id", user.id)
      .maybeSingle();
    if (error) throw new Issue("Unable to verify your plan.", 503);
    max = data?.plan === "max";
    premium = max || data?.plan === "premium";
    if (!premium) {
      const grant = await db().from("prep_notebooks").select("owner")
        .eq("owner", grantKey(user.id)).maybeSingle();
      complimentary = !!grant.data;
      premium = complimentary;
    }
  }
  return { owner, user, premium, max, complimentary };
});
export async function identity() {
  const v = await viewer();
  if (v.owner) return v;
  const token = randomUUID();
  (await cookies()).set("internity_guest", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: !local,
    path: "/",
    maxAge: 86400 * 30,
  });
  return {
    ...v,
    owner: "g:" + createHash("sha256").update(token).digest("hex"),
  };
}
export type Viewer = Awaited<ReturnType<typeof viewer>>;
export const allowance = (v: Viewer) => (v.premium ? Infinity : v.user ? 7 : 5);
import type { Notebook } from "./notebook";
type Journal = {
  notebook?: Notebook;
  entries: Session[];
  usage: Record<string, number>;
};
function file(owner: string) {
  return (
    ".internity/" + createHash("sha256").update(owner).digest("hex") + ".json"
  );
}
function journal(owner: string): Journal {
  try {
    return JSON.parse(readFileSync(file(owner), "utf8"));
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code !== "ENOENT") throw e;
    return { entries: [], usage: {} };
  }
}
function save(owner: string, data: Journal) {
  mkdirSync(".internity", { recursive: true });
  const path = file(owner);
  writeFileSync(path + ".tmp", JSON.stringify(data));
  renameSync(path + ".tmp", path);
}
const unavailable = () =>
  new Issue("Could not save progress. Check storage setup and retry.", 503);
export async function history(owner: string, all = false): Promise<Session[]> {
  if (!owner) return [];
  if (local) return journal(owner).entries.slice(0, all ? undefined : 100);
  const sessions: Session[] = [];
  for (let offset = 0; ; offset += 100) {
    const { data, error } = await db()
      .from("prep_sessions")
      .select("payload")
      .eq("owner", owner)
      .order("created_at", { ascending: false })
      .order("id")
      .range(offset, offset + 99);
    if (error) throw unavailable();
    sessions.push(...data.map((r) => r.payload));
    if (!all || data.length < 100) return sessions;
  }
}
export async function read(owner: string, id: string): Promise<Session | null> {
  if (!owner || !id || !/^[a-f0-9-]{36}$/.test(id)) return null;
  if (local) return journal(owner).entries.find((e) => e.id === id) ?? null;
  const { data, error } = await db()
    .from("prep_sessions")
    .select("payload")
    .eq("owner", owner)
    .eq("id", id)
    .maybeSingle();
  if (error) throw unavailable();
  return data?.payload ?? null;
}
export async function change(
  v: Viewer,
  s: Session,
  op: "create" | "save" | "delete",
  cost = 0,
) {
  const { owner } = v,
    limit = allowance(v);
  const conflict = new Issue(
    "Session changed. Refresh to load the latest version.",
    409,
  );
  const full = new Issue(
    "Daily allowance reached. Resume an existing session or try again tomorrow (UTC).",
    429,
  );
  if (!owner) throw new Issue("Session expired", 401);
  if (local) {
    const data = journal(owner),
      idx = data.entries.findIndex((x) => x.id === s.id);
    if (op === "create") {
      if (idx !== -1) throw conflict;
      const day = new Date().toISOString().slice(0, 10),
        used = data.usage[day] || 0;
      if (
        used + cost > limit ||
        data.entries.filter((x) => x.start > Date.now() - 60000).length >= 20
      )
        throw full;
      data.usage[day] = used + cost;
      data.entries.unshift(s);
    } else {
      if (data.entries[idx]?.rev !== s.rev) throw conflict;
      if (op === "delete") data.entries.splice(idx, 1);
      else {
        s.rev++;
        data.entries[idx] = s;
      }
    }
    save(owner, data);
    return;
  }
  const client = db();
  if (op === "create") {
    const { error } = await client.rpc("start_prep", {
      who: owner,
      sid: s.id,
      body: s,
      units: cost,
      cap: v.max ? -2 : v.premium ? -1 : limit,
    });
    if (error?.message === "daily_limit") throw full;
    if (error?.code === "23505") throw conflict;
    if (error) throw unavailable();
    return;
  }
  const rev = s.rev;
  const q =
    op === "delete"
      ? client.from("prep_sessions").delete()
      : client
          .from("prep_sessions")
          .update({ payload: { ...s, rev: rev + 1 }, revision: rev + 1 });
  const { data, error } = await q
    .eq("id", s.id)
    .eq("owner", owner)
    .eq("revision", rev)
    .select("id");
  if (error) throw unavailable();
  if (!data.length) throw conflict;
  s.rev++;
}
export async function used(v: Viewer) {
  if (!v.owner) return 0;
  const day = new Date().toISOString().slice(0, 10);
  if (local) return journal(v.owner).usage[day] || 0;
  const { data, error } = await db()
    .from("prep_usage")
    .select("units")
    .eq("owner", v.owner)
    .eq("day", day)
    .maybeSingle();
  if (error) throw unavailable();
  return data?.units ?? 0;
}
export async function body(req: Request) {
  const origin = req.headers.get("origin");
  if (origin && new URL(origin).host !== req.headers.get("host"))
    throw new Issue("Invalid origin", 403);
  const size = Number(req.headers.get("content-length") ?? Infinity);
  if (
    size > 64000 ||
    !req.headers.get("content-type")?.startsWith("application/json")
  )
    throw new Issue("Send a smaller JSON request.", 413);
  const b = await req.json().catch(() => null);
  if (!b || typeof b !== "object" || Array.isArray(b))
    throw new Issue("Invalid request.");
  return b;
}
export function failure(e: unknown) {
  return Response.json(
    {
      error:
        e instanceof Issue ? e.message : "Service unavailable. Please retry.",
    },
    { status: e instanceof Issue ? e.status : 503 },
  );
}
const emptyBook: Notebook = { rev: 0, items: [] };
export async function notebook(owner: string): Promise<Notebook> {
  if (!owner) return emptyBook;
  if (local) return journal(owner).notebook ?? emptyBook;
  const { data, error } = await db()
    .from("prep_notebooks")
    .select("payload")
    .eq("owner", owner)
    .maybeSingle();
  if (error) throw unavailable();
  return data?.payload ?? emptyBook;
}
export async function putBook(owner: string, book: Notebook) {
  if (!owner) throw new Issue("Session expired", 401);
  const conflict = new Issue("Workspace changed. Reload to continue.", 409);
  if (local) {
    const j = journal(owner);
    if ((j.notebook?.rev ?? 0) !== book.rev - 1) throw conflict;
    save(owner, { ...j, notebook: book });
    return;
  }
  const t = db().from("prep_notebooks");
  const patch = {
    payload: book,
    revision: book.rev,
    updated_at: new Date().toISOString(),
  };
  const q =
    book.rev === 1
      ? t.insert({ ...patch, owner })
      : t
          .update(patch)
          .eq("owner", owner)
          .eq("revision", book.rev - 1);
  const { error, data } = await q.select("revision");
  if (error?.code === "23505" || (!error && !data?.length)) throw conflict;
  if (error) throw unavailable();
}
