import { courses } from "./lessons";
import Classroom from "./Classroom";
import { redirect } from "next/navigation";

export const metadata = {
  title: "Free finance, law and engineering courses | Internity",
  description:
    "Work through short cases in finance, law and engineering. Check your reasoning and save your progress as you go.",
};

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ course?: string; lesson?: string }>;
}) {
  const { course, lesson } = await searchParams;
  if (course === "javascript") redirect("/learn/courses?course=python");
  const active = courses.find(
    (c) => c.id === course && c.group !== "Technology",
  );
  const catalogue = courses
    .filter((c) => c.group !== "Technology")
    .map(({ id, title, level, summary, group, steps, hasIntroduction }) => ({
      id,
      title,
      level,
      summary,
      group: id === "consulting" ? ("Consulting" as const) : group,
      hasIntroduction: Boolean(hasIntroduction),
      count: steps.length,
      topics: active ? [] : steps.map((step) => step.title),
    }));
  return (
    <Classroom
      key={(active?.id ?? "home") + ":" + lesson}
      initial={
        active &&
        Number.isInteger(Number(lesson)) &&
        Number(lesson) > 0 &&
        Number(lesson) <= active.steps.length
          ? Number(lesson) - 1
          : null
      }
      catalogue={catalogue}
      active={active}
    />
  );
}
