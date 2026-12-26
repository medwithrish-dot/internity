import { practiceProgress, resumable } from "@/lib/practice";
import { categories, roles } from "@/lib/types";
import PracticeNav from "@/components/PracticeNav";
import PracticeHome from "@/components/PracticeHome";
import { promptCount } from "@/lib/bank";
import { goalOf } from "@/lib/notebook";
import Setup from "@/components/Setup";
import { library, publicStudyCards as studyCards } from "@/lib/content";
import {
  viewer,
  history,
  used,
  allowance,
  local,
  notebook,
  storageReady,
} from "@/lib/store";
import { redirect } from "next/navigation";
export const metadata = { title: "Practice | Internity" };
export default async function Practice({
  searchParams,
}: {
  searchParams: Promise<{
    custom?: string;
    topic?: string;
    cat?: string;
    role?: string;
    skill?: string;
  }>;
}) {
  if (!storageReady) {
    const query = await searchParams;
    if (query.custom === "1") redirect("/mocks");
    const n = Number(query.cat ?? query.topic);
    redirect("/practice/library?cat=" + (categories[n] ? n : -1));
  }
  const v = await viewer(),
    p = await searchParams;
  const custom =
    p.custom === "1" ||
    p.cat !== undefined ||
    (p.skill !== undefined && p.topic === undefined) ||
    p.role !== undefined;
  const [catalogue, units, book, sessions] = await Promise.all([
    library(),
    used(v),
    notebook(v.owner),
    custom ? [] : history(v.owner, true),
  ]);
  const role = roles[Number(p.role)] ? Number(p.role) : goalOf(book).role,
    remaining = Math.max(0, allowance(v) - units);
  const topic = categories[Number(p.topic)] ? Number(p.topic) : -1;
  const progress = practiceProgress(sessions);
  const current = resumable(sessions);
  return (
    <>
      <PracticeNav active={custom ? 1 : 0} />
      {custom ? (
        <Setup
          key={JSON.stringify(p)}
          builtInCount={promptCount}
          catalogue={catalogue}
          remaining={remaining}
          signedIn={!!v.user}
          local={local}
          exam={false}
          cat={Number(p.cat ?? -1)}
          role={role}
          skill={p.skill ?? ""}
        />
      ) : (
        <PracticeHome
          cards={await studyCards()}
          key={JSON.stringify(p)}
          initialSkill={
            catalogue.find((q) => q.cat === topic && q.skill === p.skill)
              ?.skill ?? ""
          }
          items={catalogue.map(({ id, skill, cat }) => ({
            skill,
            cat,
            ...progress(id),
          }))}
          topic={topic}
          remaining={remaining}
          role={role}
          resume={
            current
              ? {
                  id: current.id,
                  title: current.title,
                  answered: current.answers.filter(Boolean).length,
                  total: current.questions.length,
                }
              : undefined
          }
        />
      )}
    </>
  );
}
