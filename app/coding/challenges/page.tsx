import ChallengeList from "@/components/ChallengeList";
import { viewer, notebook } from "@/lib/store";
import { rows } from "@/lib/notebook";
import { tracks } from "@/lib/challenges";
export const metadata = { title: "Coding interview challenges | Internity" };
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ track?: string }>;
}) {
  const n = Number((await searchParams).track);
  return (
    <ChallengeList
      start={tracks[n] ? n : -1}
      solved={rows(await notebook((await viewer()).owner), "code").map(
        (i) => i.id,
      )}
    />
  );
}
