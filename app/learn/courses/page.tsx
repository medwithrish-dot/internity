import { courses } from "./lessons";
import Classroom from "./Classroom";
import { redirect } from "next/navigation";

export const metadata = {
  title: "Free finance, technology, law and engineering courses | Internity",
  description:
    "Work through short cases in finance, Python, law and engineering. Check your reasoning and save your progress as you go.",
};

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ course?: string }>;
}) {
  const { course } = await searchParams;
  if (course === "javascript") redirect("/learn/courses?course=python");
  const active = courses.find((c) => c.id === course);
  const catalogue = courses.map(
    ({ id, title, level, summary, group, steps }) => ({
      id,
      title,
      level,
      summary,
      group,
      count: steps.length,
    }),
  );
  return (
    <Classroom
      key={active?.id ?? "home"}
      catalogue={catalogue}
      active={active}
    />
  );
}
