import InterviewBank from "@/components/InterviewBank";
import { publicStudyCards as studyCards } from "@/lib/content";
import { viewer, notebook } from "@/lib/store";
export const metadata = { title: "Interview question bank | Internity" };
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; topic?: string }>;
}) {
  const params = await searchParams;
  const topic = params.saved === "1" ? "Saved" : (params.topic ?? "All");
  return (
    <InterviewBank
      cards={await studyCards()}
      key={topic}
      initialTopic={topic}
      initial={await notebook((await viewer()).owner)}
    />
  );
}
