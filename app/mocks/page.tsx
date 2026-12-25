import MockLibrary from "./MockLibrary";
import { isField, regions } from "./paths";

export const metadata = {
  title: "Finance and tech mock assessments | Internity",
  description:
    "Practise online assessments for 16 finance and technology roles. Choose a set, work against the clock and review each answer.",
};
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{
    role?: string;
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
  return (
    <MockLibrary
      key={JSON.stringify(params)}
      initialRole={role}
      initialRegion={region}
      first={first}
    />
  );
}
