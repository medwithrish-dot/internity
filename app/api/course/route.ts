import {
  body,
  failure,
  identity,
  Issue,
  notebook,
  putBook,
  storageReady,
} from "@/lib/store";
import { canStudy, course } from "@/lib/course";
import { assess, progressOf } from "@/lib/courseProgress";
import { revise, validItem } from "@/lib/notebook";

export async function POST(request: Request) {
  try {
    const { slug, action, answers, codePassed, preview } = await body(request);
    const section = course.find((s) => s.slug === slug);
    if (!section) throw new Issue("Section unavailable.", 404);
    const { owner, premium } = storageReady
      ? await identity()
      : { owner: "", premium: false };
    if (!canStudy(section, premium))
      throw new Issue(
        "Practice and mock tests for this section need Premium.",
        403,
      );
    // An unconfigured deployment can grade the free taster in the current
    // tab. Never use client-supplied progress for a stored result.
    const book = storageReady ? await notebook(owner) : null;
    const previous = book
      ? progressOf(book, slug)
      : validItem("course", slug, preview)
        ? preview
        : { step: 0, best: null };
    // Coding tests run locally for self-study. Only the pass flag and quiz choices travel to the server.
    const result = assess(section, previous, action, answers, codePassed);
    if (!result)
      throw new Issue("Complete each step and answer every question first.");
    if (
      book &&
      (result.progress.step !== previous.step ||
        result.progress.best !== previous.best)
    ) {
      const next = revise(
        book,
        "course",
        slug,
        result.progress,
        new Date().toISOString(),
      );
      if (!next) throw new Issue("Unable to save this result.");
      if (next.items.length > 1000 || JSON.stringify(next).length > 500000)
        throw new Issue(
          "Your workspace is full. Export and remove older entries first.",
          413,
        );
      await putBook(owner, next);
    }
    return Response.json(result, {
      headers: { "Cache-Control": "private, no-store" },
    });
  } catch (error) {
    return failure(error);
  }
}
