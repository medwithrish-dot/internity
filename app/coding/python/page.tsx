import ChallengeList from "@/components/ChallengeList";
import { tracks } from "@/lib/challenges";
import Walkthrough from "./Walkthrough";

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
  return (
    <ChallengeList isPython start={tracks[n] ? n : -1} solved={[]}>
      <Walkthrough />
    </ChallengeList>
  );
}
