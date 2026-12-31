import { cleanCompany, findCareer, planQuery } from "@/lib/careerPaths";
import { Issue, storageReady, viewer } from "@/lib/store";
import FreeMockPreview, { PremiumMockLibrary } from "./FreeMockPreview";
import { isField, regions, mockCount } from "./paths";

export const metadata = {
  title: "Career assessments and video interviews | Internity",
  description:
    "Try a free 20-question mock and two video questions. Premium includes 120 paired law sets and 100 per track in finance, consulting and engineering.",
};
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{
    role?: string;
    career?: string;
    company?: string;
    fromPlan?: string;
    region?: string;
    set?: string;
    mode?: string;
  }>;
}) {
  const params = await searchParams;
  const account = storageReady
    ? await viewer().catch((error: unknown) => {
        if (error instanceof Issue && error.status === 503) return null;
        throw error;
      })
    : null;
  if (!account?.premium) {
    return (
      <FreeMockPreview
        key={JSON.stringify(params)}
        role={params.role}
        career={params.fromPlan ?? params.career}
        company={cleanCompany(params.company)}
        video={params.mode === "video"}
      />
    );
  }
  const role = isField(params.role) ? params.role : "banking";
  const region = regions.find((r) => r === params.region) ?? "UK";
  const set = Number(params.set);
  const first =
    Number.isInteger(set) && set >= 1 && set <= mockCount(role) ? set : 1;
  const career = findCareer(params.fromPlan);
  const backToPlan =
    career.id === params.fromPlan && role === career.role
      ? "/plan" + planQuery(career.id, params.company)
      : undefined;
  return (
    <PremiumMockLibrary
      key={JSON.stringify(params)}
      initialRole={role}
      initialCareer={backToPlan ? career.id : undefined}
      backToPlan={backToPlan}
      initialCompany={cleanCompany(params.company)}
      initialRegion={region}
      initialVideo={params.mode === "video"}
      first={first}
    />
  );
}
