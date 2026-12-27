import { cleanCompany, findCareer, planQuery } from "@/lib/careerPaths";
import MockLibrary from "./MockLibrary";
import { isField, regions } from "./paths";

export const metadata = {
  title: "Career assessments and video interviews | Internity",
  description:
    "Try timed assessments and recorded or typed practice interviews for 18 tracks in finance, technology, law and engineering. Each role has 100 paired sets.",
};
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{
    role?: string;
    company?: string;
    fromPlan?: string;
    region?: string;
    set?: string;
    mode?: string;
  }>;
}) {
  const params = await searchParams;
  const role = isField(params.role) ? params.role : "banking";
  const region = regions.find((r) => r === params.region) ?? "UK";
  const set = Number(params.set);
  const first = Number.isInteger(set) && set >= 1 && set <= 100 ? set : 1;
  const career = findCareer(params.fromPlan);
  const backToPlan =
    career.id === params.fromPlan && role === career.role
      ? "/plan" + planQuery(career.id, params.company)
      : undefined;
  return (
    <MockLibrary
      key={JSON.stringify(params)}
      initialRole={role}
      backToPlan={backToPlan}
      initialCompany={cleanCompany(params.company)}
      initialRegion={region}
      initialVideo={params.mode === "video"}
      first={first}
    />
  );
}
