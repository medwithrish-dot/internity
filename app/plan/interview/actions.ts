"use server";
import { cookies } from "next/headers";
import { viewer, notebook, putBook, Issue } from "@/lib/store";
import { advance, type Stage, type WindowState } from "@/lib/videoWindow";
import { findCareer, cleanCompany } from "@/lib/careerPaths";
import { interviewFor } from "./questions";

const key = "internity_video_pair";
function guest(value?: string): WindowState | undefined {
  if (!value) return;
  const [id, end, status] = value.split(".");
  if (findCareer(id).id === id && Number.isSafeInteger(+end))
    return { career: id, until: +end, done: status === "1" };
}
export async function videoStep(
  id: string,
  firm: string,
  finish?: Stage,
  expectedUntil?: number,
) {
  const career = findCareer(id);
  const company = cleanCompany(firm);
  const { user, premium } = await viewer();
  const jar = await cookies();
  const owner = user ? "video-pair-" + user.id : "";
  function question(stage: Stage, until?: number) {
    const { prompt, reference } = interviewFor(career.id, career.name, company);
    const technical = stage === "Technical";
    return {
      kind: "question" as const,
      stage,
      until,
      reference: technical ? reference : undefined,
      prompt: {
        ...prompt,
        kind: stage,
        prompt: technical ? prompt.followUp : prompt.prompt,
        followUp: "",
        criteria: technical
          ? [
              "I answered the specific question directly.",
              "I stated a relevant assumption or constraint.",
              "I explained each step of my reasoning.",
              "I gave a way to check the answer or a limitation.",
            ]
          : [
              ...prompt.criteria.slice(0, 3),
              "I explained what I would do differently next time.",
            ],
      },
    };
  }
  if (premium)
    return finish === "Technical"
      ? { kind: "complete" as const }
      : question(finish ? "Technical" : "Behavioural");
  for (let attempt = 0; attempt < 3; attempt++) {
    const book = owner ? await notebook(owner) : undefined;
    const active = book
      ? (book as typeof book & { window?: WindowState }).window
      : guest(jar.get(key)?.value);
    const result = advance(
      active,
      career.id,
      Date.now(),
      finish,
      expectedUntil,
    );
    if (result.locked) return { kind: "locked" as const, ...result.locked };
    if (result.stale) return { kind: "stale" as const };
    if (result.save) {
      const window = result.save;
      if (book) {
        const record = { rev: book.rev + 1, items: [], window };
        try {
          await putBook(owner, record);
        } catch (e) {
          if (e instanceof Issue && e.status === 409) continue;
          throw e;
        }
      } else
        jar.set(key, [career.id, window.until, Number(window.done)].join("."), {
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          sameSite: "lax",
          path: "/",
          expires: new Date(window.until),
        });
    }
    if (result.complete)
      return { kind: "complete" as const, until: result.save.until };
    return question(result.stage, result.save?.until ?? result.until);
  }
  return { kind: "stale" as const };
}
