export type WindowState = { career: string; until: number; done: boolean };
export type Stage = "Behavioural" | "Technical";
export const day = 86400000;
export function advance(
  active: WindowState | undefined,
  career: string,
  now: number,
  finish?: Stage,
  expectedUntil?: number,
) {
  const current = active && active.until > now ? active : undefined;
  if (current && (current.done || current.career !== career))
    return { locked: current };
  if (!finish)
    return {
      stage: current ? ("Technical" as const) : ("Behavioural" as const),
      until: current?.until,
    };
  if (!current && finish === "Behavioural")
    return {
      save: { career, until: now + day, done: false },
      stage: "Technical" as const,
    };
  if (current && finish === "Technical" && current.until === expectedUntil)
    return { save: { ...current, done: true }, complete: true as const };
  return { stale: true as const };
}
