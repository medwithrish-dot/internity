import { repairQuestions } from "./exhibits.ts";
import { deals } from "./dealCases.ts";
import { sectors } from "./sectors.ts";
import { grids } from "./logic.ts";
import { finance } from "./finance.ts";
import { estimates } from "./estimation.ts";
import { sufficiency } from "./sufficiency.ts";
import type { Question } from "./types.ts";

// Preview catalogue. Hosted sessions only draw from approved prep_content versions.
export const preview: Question[] = [
  ...repairQuestions,
  ...deals,
  ...sectors,
  ...finance,
  ...estimates,
  ...sufficiency,
  ...grids.map((x) => x.q),
];
