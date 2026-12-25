import { notFound, redirect } from "next/navigation";
import { viewer, read } from "@/lib/store";
import { view } from "@/lib/assessment";
import Player from "@/components/Player";
import { publicStudyCards as studyCards } from "@/lib/content";
export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ question?: string }>;
}) {
  const s = await read((await viewer()).owner, (await params).id);
  if (!s) notFound();
  if (s.end) redirect("/reports/" + s.id);
  if (s.game) redirect("/games");
  const index = Number((await searchParams).question);
  const startIndex = Number.isInteger(index) && s.questions[index] ? index : 0;
  return (
    <Player
      key={s.id + "-" + startIndex}
      initial={view(s, new Date().getTime())}
      startIndex={startIndex}
      cards={s.mode === "Learn" && !s.deadline ? await studyCards() : []}
    />
  );
}
