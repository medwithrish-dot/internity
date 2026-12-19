import InterviewOverview from "@/components/InterviewOverview";
import { viewer, notebook } from "@/lib/store";
export default async function Page() {
  return <InterviewOverview book={await notebook((await viewer()).owner)} />;
}
