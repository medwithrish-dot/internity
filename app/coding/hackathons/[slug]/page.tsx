import { notFound } from "next/navigation";
import { projects } from "@/lib/projects";
import { viewer, notebook } from "@/lib/store";
import ProjectDesk from "@/components/ProjectDesk";
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p
    ? {
        title: p.title + " · Student hackathon | Internity",
        description: p.brief,
      }
    : {};
}
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params,
    p = projects.find((x) => x.slug === slug);
  if (!p) notFound();
  return (
    <ProjectDesk
      key={slug}
      project={p}
      initial={await notebook((await viewer()).owner)}
    />
  );
}
