import { redirect } from "next/navigation";
import { viewer } from "@/lib/store";
import { findCareer, cleanCompany } from "@/lib/careerPaths";
import { recommendedSets } from "@/lib/planProgram";
import Desk from "./Desk";
export const metadata = {
  title: "Premium workspace | Internity",
  robots: { index: false },
};
export default async function Premium({
  searchParams,
}: {
  searchParams: Promise<{ career?: string; company?: string }>;
}) {
  const v = await viewer();
  if (!v.premium || !v.user) redirect("/plan");
  const params = await searchParams;
  const career = findCareer(params.career),
    company = cleanCompany(params.company);
  return (
    <Desk
      key={career.id + ":" + company}
      career={career}
      company={company}
      account={v.user.id}
      sets={recommendedSets(career, company, 10)}
    />
  );
}
