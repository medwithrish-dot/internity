import EmployerFeedback from "../EmployerFeedback";
import { cleanCompany, findCareer, planQuery } from "@/lib/careerPaths";
import Interview from "./Interview";
import { viewer } from "@/lib/store";

export const metadata = {
  title: "Your practice interview | Internity",
  robots: { index: false },
};

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ career?: string; company?: string }>;
}) {
  const params = await searchParams;
  const career = findCareer(params.career);
  const company = cleanCompany(params.company);
  const query = planQuery(career.id, company);
  return (
    <Interview
      key={query}
      employerFeedback={<EmployerFeedback career={career} company={company} />}
      query={query}
      career={career.id}
      company={company}
      name={career.name}
      premium={(await viewer()).premium}
    />
  );
}
