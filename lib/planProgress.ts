export type PlanStep =
  "oa" | "video" | "cv" | "mocks" | "interviews" | "centre" | "final";
type TrackedStep = PlanStep | "writing";
export type PlanState = Partial<Record<TrackedStep, boolean>>;

export function planCompletion(
  done: PlanState,
  law: boolean,
  extra: readonly PlanStep[],
) {
  const steps: TrackedStep[] = ["oa", "video", ...extra];
  if (law) steps.push("writing");
  const completed = steps.filter((id) => done[id] === true).length;
  return {
    completed,
    total: steps.length,
    percent: Math.round((100 * completed) / steps.length),
  };
}
const key = (career: string, company: string) =>
  "internity.plan.v1." + career + "." + company.toLowerCase();

export function readSteps(career: string, company: string): PlanState {
  try {
    const saved = JSON.parse(
      localStorage.getItem(key(career, company)) || "{}",
    );
    return saved && typeof saved === "object" && !Array.isArray(saved)
      ? saved
      : {};
  } catch {
    return {};
  }
}

export function markStep(
  career: string,
  company: string,
  step: TrackedStep,
  done = true,
): boolean {
  try {
    const steps = readSteps(career, company);
    localStorage.setItem(
      key(career, company),
      JSON.stringify({ ...steps, [step]: done }),
    );
    return true;
  } catch {
    return false;
  }
}
