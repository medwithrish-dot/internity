import { notFound } from "next/navigation";
import CodeLab from "@/components/CodeLab";
import { findTask } from "@/lib/challenges";
import { pythonTask } from "@/lib/pythonTasks";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const task = findTask((await params).slug);
  return task ? { title: task.title + " · Python practice | Internity" } : {};
}
export default async function PythonProblem({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const task = findTask((await params).slug);
  if (!task) notFound();
  return (
    <CodeLab
      key={"python-" + task.id}
      q={pythonTask(task)}
      isPython
      initial={{ items: [], rev: 0 }}
    />
  );
}
