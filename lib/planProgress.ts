export type PlanStep =
  "oa" | "video" | "cv" | "mocks" | "interviews" | "centre" | "final";
export type PlanState = Partial<Record<PlanStep, boolean>>;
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
  step: PlanStep,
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
