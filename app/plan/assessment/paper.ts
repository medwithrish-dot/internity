"use server";
import { randomInt } from "node:crypto";
import { findCareer, cleanCompany } from "@/lib/careerPaths";
import { planAssessment } from "@/lib/planAssessment";
import { sanitiseHistory } from "@/lib/questionRotation";

export async function newPaper(id: string, firm: string, previous: string[]) {
  return planAssessment(
    findCareer(id),
    cleanCompany(firm),
    randomInt(2, 2147483647),
    sanitiseHistory(previous),
  );
}
