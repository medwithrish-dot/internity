import ChallengeList from "@/components/ChallengeList";
import { tracks, challengeCatalogue } from "@/lib/challenges";
import { codingProgress } from "./progress";
import Walkthrough from "./Walkthrough";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "Learn Python and practise coding interviews | Internity",
  description:
    "Read a worked example, predict the output and write your own Python solution in the browser.",
};
export default async function PythonPage({
  searchParams,
}: {
  searchParams: Promise<{ track?: string }>;
}) {
  const n = Number((await searchParams).track);
  const { initial, canSync, premium } = await codingProgress();
  const catalogue = challengeCatalogue();
  return (
    <ChallengeList
      key={n}
      start={tracks[n] ? n : -1}
      solved={initial.items.map((q) => q.id)}
      canSync={canSync}
      challenges={catalogue}
      tracks={tracks}
      premium={premium}
    >
      <Walkthrough
        available={catalogue.filter((t) => premium || t.free).map((t) => t.id)}
      />
    </ChallengeList>
  );
}
