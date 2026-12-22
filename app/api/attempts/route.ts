import { published } from "@/lib/content";
import { randomInt, randomUUID } from "node:crypto";
import { build, respond, view } from "@/lib/assessment";
import {
  body,
  change,
  failure,
  identity,
  history,
  Issue,
  read,
  local,
} from "@/lib/store";
import { createGame, finishGame } from "@/lib/gameEngine";
export async function POST(req: Request) {
  try {
    const data = await body(req),
      v = await identity(),
      now = Date.now();
    if (data.action === "start" || data.action === "play") {
      if (
        data.action === "start" &&
        data.mode === "Learn" &&
        (data.seconds !== 0 || data.duration !== undefined)
      ) {
        throw new Issue("Choose Exam for a timed session. Learn is untimed.");
      }
      const id = randomUUID(),
        seed = randomInt(1, 2147483647);
      if (data.targeted === true && !local && !v.premium)
        throw new Issue("Focus mocks require Premium.", 403);
      const [extra, recent] =
        data.action === "start"
          ? await Promise.all([
              published(),
              data.selection ? [] : history(v.owner),
            ])
          : [[], []];
      const s =
        data.action === "play"
          ? createGame(data.game, id, seed, now, v.premium || local)
          : build(data, seed, id, now, extra, recent);
      if (!s) throw new Issue("Choose an available set and length.");
      await change(v, s, "create", s.questions.length);
      return Response.json(view(s, now));
    }
    if (typeof data.id !== "string")
      throw new Issue("A session ID is required.");
    const s = await read(v.owner, data.id);
    if (!s) throw new Issue("Session not found.", 404);
    if (s.end && ["submit", "finish"].includes(data.action))
      return Response.json(view(s, now));
    if (data.rev !== s.rev)
      throw new Issue("Session changed. Refresh before continuing.", 409);
    if (data.action === "delete") {
      await change(v, s, "delete");
      return Response.json({ ok: true });
    }
    if (
      !(data.action === "finish"
        ? finishGame(s, data.events, now)
        : respond(s, data, now))
    )
      throw new Issue("Check your answer and try again.");
    await change(v, s, "save");
    return Response.json(view(s, now));
  } catch (e) {
    return failure(e);
  }
}
