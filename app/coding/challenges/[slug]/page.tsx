import { notFound } from "next/navigation";
import { findTask } from "@/lib/challenges";
import CodeLab from "@/components/CodeLab";
import { notebook, viewer } from "@/lib/store";
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const q = findTask((await params).slug);
  return q
    ? {
        title: q.title + " · JavaScript practice | Internity",
        description: q.brief,
      }
    : {};
}
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const task = findTask((await params).slug);
  if (!task) notFound();
  return (
    <CodeLab
      key={task.id}
      q={task}
      initial={await notebook((await viewer()).owner)}
    />
  );
}
