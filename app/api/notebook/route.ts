import { body, identity, putBook, notebook, failure, Issue } from "@/lib/store";
import { byId } from "@/lib/studio";
import { challenges, isFreeChallenge } from "@/lib/challenges";
import { projects } from "@/lib/projects";
import { revise } from "@/lib/notebook";
export async function POST(request: Request) {
  try {
    const { kind, id, value, rev } = await body(request);
    if (kind === "course")
      throw new Issue("Use the coding course to save progress.", 403);
    if (value !== null) {
      const invalid =
        (kind === "favourite" && !byId(id)) ||
        (kind === "interview" &&
          (!Array.isArray(value?.answered) ||
            value.answered.some((k: string) => !byId(k)))) ||
        (kind === "code" && !challenges.some((t) => t.id === id)) ||
        (kind === "project" &&
          !projects.some(
            (p) =>
              p.slug === id &&
              Array.isArray(value?.tasks) &&
              value.tasks.every((i: number) => p.tasks[i]),
          ));
      if (invalid) throw new Issue("This exercise is unavailable.");
    }
    const { owner, premium } = await identity();
    if (kind === "code" && value !== null && !premium && !isFreeChallenge(id))
      throw new Issue("Premium is required for this challenge.", 403);
    const before = await notebook(owner);
    if (before.rev !== rev)
      throw new Issue(
        "Your progress changed in another tab. Reload before saving.",
        409,
      );
    const next = revise(before, kind, id, value, new Date().toISOString());
    if (!next) throw new Issue("Check the fields and try again.");
    if (next.items.length > 1000 || JSON.stringify(next).length > 500000)
      throw new Issue(
        "Your workspace is full. Export and remove older entries first.",
        413,
      );
    await putBook(owner, next);
    return Response.json(next, {
      headers: { "Cache-Control": "private, no-store" },
    });
  } catch (e) {
    return failure(e);
  }
}
