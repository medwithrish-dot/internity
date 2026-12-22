import { repairQuestions } from "./exhibits.ts";
import { deals } from "./dealCases.ts";
import { sectors } from "./sectors.ts";
import { grids } from "./logic.ts";
import { finance } from "./finance.ts";
import type { Question } from "./types.ts";

// Preview catalogue. Hosted sessions only draw from approved prep_content versions.
export const preview: Question[] = [
  ...repairQuestions,
  ...deals,
  ...sectors,
  ...finance,
  ...grids.map((x) => x.q),
];
