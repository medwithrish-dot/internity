"use server";
import { cookies } from "next/headers";
import { createHash, randomUUID } from "node:crypto";
import { viewer, identity, Issue } from "@/lib/store";
import { dailyReady, readDaily, saveDaily as save } from "@/lib/dailyStore";
import {
  londonDay,
  standings,
  recordOnce,
  scoreRun,
  type Move,
  type Entry,
} from "@/lib/dailyGame";

// Separate service-only document keys use the same revision check as notebooks.
// No account, guest token or run history is published.
type Ticket = { id: string; day: string; started: number };
type Sheet = { rows: Entry[] };
async function load<T extends Ticket | Sheet>(key: string) {
  const doc = await readDaily(key);
  return { rev: doc.rev, data: doc.data as T | undefined };
}
const playerId = (owner: string, day: string) =>
  createHash("sha256")
    .update("daily/v1/" + day + "/" + owner)
    .digest("hex")
    .slice(0, 24);
const boardKey = (day: string) => "daily-board-v1:" + day;
const ticketKey = (owner: string, day: string) =>
  "daily-ticket-v1:" + playerId(owner, day);
export async function dailyBoard() {
  const day = londonDay();
  const played = (await cookies()).get("internity_daily")?.value === day;
  if (dailyReady) {
    try {
      const { owner } = await viewer();
      const [doc, ticket] = await Promise.all([
        load<Sheet>(boardKey(day)),
        owner ? load<Ticket>(ticketKey(owner, day)) : null,
      ]);
      return {
        day,
        board: standings(doc.data?.rows ?? [], playerId(owner, day)),
        played: !!ticket?.data,
      };
    } catch {
      return { day, board: null, played, offline: true };
    }
  }
  return { day, board: null, played };
}
export async function startDaily(expected: string) {
  const day = londonDay(),
    jar = await cookies();
  if (day !== expected)
    return {
      error: "The day has changed. Reload for today’s challenge.",
    } as const;
  if (!dailyReady) {
    if (jar.get("internity_daily")?.value === day)
      return { error: "You already started today’s challenge." } as const;
    jar.set("internity_daily", day, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 93600,
    });
    return { day, ticket: null };
  }
  try {
    const { owner } = await identity();
    const key = ticketKey(owner, day),
      prev = await load<Ticket>(key);
    if (prev.data)
      return { error: "You already started today’s challenge." } as const;
    const ticket = { id: randomUUID(), day, started: Date.now() };
    await save(key, prev.rev, ticket);
    return { day, ticket: ticket.id };
  } catch {
    return {
      error: "Couldn’t confirm your attempt. Refresh to check your status.",
    } as const;
  }
}
export async function finishDaily(day: string, ticket: string, moves: Move[]) {
  if (day !== londonDay() && day !== londonDay(Date.now() - 3 * 60000))
    return null;

  if (!dailyReady || typeof ticket !== "string" || ticket.length !== 36)
    return null;
  try {
    const { owner } = await viewer();
    if (!owner) return null;
    const key = ticketKey(owner, day),
      run = await load<Ticket>(key);
    if (!run.data || ticket !== run.data.id) return null;
    const { started } = run.data,
      elapsed = Date.now() - started;
    const mark = scoreRun(day, moves);
    if (!mark || elapsed < mark.until || elapsed > mark.until + 60000)
      return null;

    const player = playerId(owner, day),
      target = boardKey(day);
    for (let retry = 0; retry < 6; retry++) {
      const doc = await load<Sheet>(target),
        old = doc.data?.rows ?? [];
      const rows = recordOnce(old, { player, score: mark.score });
      try {
        if (rows !== old) await save(target, doc.rev, { rows });
        return standings(rows, player);
      } catch (e) {
        if (!(e instanceof Issue && e.status === 409)) throw e;
      }
    }
  } catch {}
  return null;
}
