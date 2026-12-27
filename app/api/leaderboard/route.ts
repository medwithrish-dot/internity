import { viewer, storageReady, local } from "@/lib/store";
import { admin } from "@/lib/supabase/admin";
import { circuitMetrics } from "@/lib/circuitMetrics";
import { catalog } from "@/components/arcade/catalog";
import { uuidPattern } from "@/lib/sessionPolicy";
const games = new Set(catalog.map((g) => g.id));
const reply = (body: unknown, status = 200) =>
  Response.json(body, {
    status,
    headers: { "Cache-Control": "private, no-store" },
  });
const offline = () => reply({ state: "unavailable" }, 503);
const invalid = () => reply({ state: "invalid" }, 400);
async function serve(req: Request, write: boolean) {
  if (!storageReady || local)
    return write ? offline() : reply({ state: "unavailable" });
  try {
    const url = new URL(req.url);
    const game = url.searchParams.get("game") ?? "overall",
      sort = url.searchParams.get("sort") ?? "score";
    if (
      (game !== "overall" && !games.has(game)) ||
      !["ms", "score", "accuracy", "best"].includes(sort)
    )
      return invalid();
    const { user } = await viewer();
    const owner = user?.id ?? null;
    const args: Record<string, unknown> = {
      p_action: "read",
      p_game: game,
      p_sort: sort,
      p_owner: owner,
    };
    if (write) {
      if (!owner) return reply({ state: "signed_out" }, 401);
      const origin = req.headers.get("origin");
      if (
        !origin ||
        new URL(origin).host !== req.headers.get("host") ||
        !["same-origin", null].includes(req.headers.get("sec-fetch-site")) ||
        req.headers.get("content-type")?.split(";")[0] !== "application/json"
      )
        return reply({ state: "forbidden" }, 403);
      const size = Number(req.headers.get("content-length"));
      if (!Number.isInteger(size) || size < 1 || size > 65536) return invalid();
      const data = await req.json().catch(() => null);
      if (!["start", "submit", "join", "leave"].includes(data?.action))
        return invalid();
      args.p_action = data.action;
      if (data.action === "start" || data.action === "submit") {
        if (!games.has(game)) return invalid();
        if (data.action === "submit") {
          if (typeof data.ticket !== "string" || !uuidPattern.test(data.ticket))
            return invalid();
          const { data: claim, error } = await admin().rpc("internity_board", {
            ...args,
            p_action: "claim",
            p_ticket: data.ticket,
          });
          if (error || !claim) return offline();
          if (claim.state !== "ok" || !claim.ticket)
            return reply({ state: claim.state }, 409);
          const marks = circuitMetrics(game, data.rounds);
          if (!marks) return invalid();
          Object.assign(args, {
            p_score: marks.score,
            p_accuracy: marks.accuracy,
            p_ms: marks.ms,
            p_ticket: claim.ticket,
          });
        }
      }
    }
    const { data, error } = await admin().rpc("internity_board", args);
    if (error || !data) return offline();
    if (data.state !== "ok")
      return reply(
        { state: data.state },
        data.state === "throttled" ? 429 : 409,
      );
    if (args.p_action === "submit")
      return reply({ state: "ok", count: data.counts[game] });
    return reply({ ...data, signedIn: !!owner });
  } catch {
    return offline();
  }
}
export const GET = (req: Request) => serve(req, false);
export const POST = (req: Request) => serve(req, true);
