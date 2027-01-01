import type { InterviewPrompt } from "./studio.ts";

export function assembleSession(value: unknown, bank: InterviewPrompt[]) {
  if (!Array.isArray(value) || !value.length || value.length > 8) return null;
  const seen = new Set<string>();
  const answers = [];
  for (const row of value) {
    const q = bank.find((q) => q.id === row?.id);
    if (
      !q ||
      seen.has(q.id) ||
      typeof row.answer !== "string" ||
      row.answer.trim().length < 20 ||
      row.answer.length > 4000
    )
      return null;
    seen.add(q.id);
    answers.push({
      prompt: q.prompt,
      answer: row.answer as string,
      reference: q.reference,
    });
  }
  return answers;
}

export const criteria = ["Assumptions", "Reasoning", "Clarity"] as const;
export type SessionReview = Record<
  (typeof criteria)[number],
  { rating: number | null; quote: string; comment: string; improvement: string }
>;
export function verifyReview(
  data: SessionReview,
  answers: { answer: string }[],
) {
  for (const key of criteria) {
    const item = data?.[key];
    if (
      !item ||
      ![1, 2, 3, 4, 5, null].includes(item.rating) ||
      typeof item.quote !== "string" ||
      item.quote.length > 350 ||
      (item.quote !== "" &&
        !answers.some((x) => x.answer.includes(item.quote))) ||
      (item.rating !== null && item.quote.trim().length < 4) ||
      [item.comment, item.improvement].some(
        (s) => typeof s !== "string" || !s.trim() || s.length > 700,
      )
    )
      throw Error("Unsupported review");
  }
  return data;
}

export function delivery(text: string) {
  return {
    pauses: text.match(/\b(?:u+m+|e+rm+|u+h+|e+r+|a+h+)\b/gi)?.length ?? 0,
    likes: text.match(/\blike\b/gi)?.length ?? 0,
  };
}

// Downsampled, fixed camera. Match textured pixels horizontally in the central
// region. Reject ambiguous matches, small shifts and isolated direction changes.
export function lateralMotion() {
  let prior: Uint8ClampedArray | undefined,
    run = 0,
    direction = 0,
    turns = 0,
    frames = 0;
  return {
    sample(pixels: Uint8ClampedArray) {
      const last = prior;
      prior = pixels;
      frames++;
      if (!last) return;
      const errors = [];
      for (let shift = -5; shift <= 5; shift++) {
        let error = 0;
        for (let y = 7; y < 43; y += 2)
          for (let x = 13; x < 51; x++) {
            const j = (64 * y + x) * 4 + 1;
            error += Math.abs(last[j] - pixels[j + 4 * shift]);
          }
        errors.push(error);
      }
      const low = Math.min(...errors),
        step = errors.indexOf(low) - 5;
      if (!step || low > errors[5] * 0.76 || errors[5] < 1200) return;
      run = step * run < 0 ? step : run + step;
      if (Math.abs(run) < 6) return;
      if (direction && direction !== Math.sign(run)) turns++;
      direction = Math.sign(run);
    },
    result() {
      return frames >= 25 ? turns : undefined;
    },
  };
}
