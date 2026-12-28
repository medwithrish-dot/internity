import { paths as actuarial } from "./actuarialPaths.ts";
import { paths as industry } from "./industryPaths.ts";
export const branches = [...actuarial, ...industry];
export function branchFor(id?: string) {
  return branches.find((b) => b.id === id);
}
