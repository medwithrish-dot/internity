import { notFound, redirect } from "next/navigation";
import { viewer, read } from "@/lib/store";
import { view } from "@/lib/assessment";
import Player from "@/components/Player";
export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const s = await read((await viewer()).owner, (await params).id);
  if (!s) notFound();
  if (s.end) redirect("/reports/" + s.id);
  if (s.game) redirect("/games");
  return <Player initial={view(s, new Date().getTime())} />;
}
