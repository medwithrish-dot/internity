"use server";
import { randomInt } from "node:crypto";
import { findCareer, cleanCompany } from "@/lib/careerPaths";
import { planAssessment } from "@/lib/planAssessment";
export async function newPaper(id: string, firm: string, previous: string) {
  const draw = () =>
    planAssessment(
      findCareer(id),
      cleanCompany(firm),
      randomInt(2, 2147483647),
    );
  let paper = draw();
  for (let i = 0; i < 8 && paper[0].prompt === previous; i++) paper = draw();
  return paper;
}
