import EmployerFeedback from "../EmployerFeedback";
import { cleanCompany, findCareer, planQuery } from "@/lib/careerPaths";

import Practice from "./Practice";

export const metadata = {
  title: "Your free practice assessment | Internity",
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
    <Practice
      key={query}
      employerFeedback={<EmployerFeedback career={career} company={company} />}
      query={query}
      career={career.id}
      name={career.name}
      company={company}
      engineering={career.role === "engineering"}
    />
  );
}
