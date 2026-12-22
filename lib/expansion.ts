import { repairQuestions } from "./exhibits.ts";
import { deals } from "./dealCases.ts";
import type { Question } from "./types.ts";

// Preview catalogue. Hosted sessions only draw from approved prep_content versions.
export const preview: Question[] = [...repairQuestions, ...deals];
