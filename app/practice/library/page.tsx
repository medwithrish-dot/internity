import { viewer, history, allowance, used } from "@/lib/store";
import { published } from "@/lib/content";
import { bank, promptCount } from "@/lib/bank";
import { practiceProgress } from "@/lib/practice";
import PracticeNav from "@/components/PracticeNav";
import { categories, shuffle } from "@/lib/types";
import QuestionLibrary from "@/components/QuestionLibrary";
import "./library.css";

export const metadata = { title: "Browse assessment questions | Internity" };
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ cat?: string; filter?: string; skill?: string }>;
}) {
  const p = await searchParams,
    cat = categories[Number(p.cat)] ? Number(p.cat) : -1;
  const v = await viewer();
  const [sessions, extra, units] = await Promise.all([
    history(v.owner),
    published(),
    used(v),
  ]);
  const progress = practiceProgress(sessions);
  const list = shuffle([...bank, ...extra], 25423).map(
    ({ id, cat, level, skill, text, table, context, diagram, unit }) => {
      return {
        id,
        cat,
        skill,
        level,
        text,
        table,
        context,
        diagram,
        unit,
        ...progress(id),
      };
    },
  );
  return (
    <>
      <PracticeNav active={2} />
      <QuestionLibrary
        key={JSON.stringify(p)}
        initialCat={cat}
        initialSkill={
          list.find((q) => q.cat === cat && q.skill === p.skill)?.skill ?? ""
        }
        initialState={
          p.filter === "review"
            ? "To review"
            : p.filter === "saved"
              ? "Bookmarked"
              : "All progress"
        }
        questions={list}
        variants={promptCount - bank.length}
        remaining={Math.max(0, allowance(v) - units)}
      />
    </>
  );
}
