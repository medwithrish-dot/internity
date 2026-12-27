import { courses } from "./lessons";
import Classroom from "./Classroom";

export const metadata = {
  title: "Finance and technology crash courses | Internity",
  description:
    "Learn through worked cases and short checks, from reading accounts to coding a dynamic programme.",
};

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ course?: string }>;
}) {
  const { course } = await searchParams;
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
