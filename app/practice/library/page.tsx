import { viewer, history, allowance, used } from "@/lib/store";
import { publicQuestions as published } from "@/lib/content";
import { bank, mergeBank, promptCount } from "@/lib/bank";
import {
  resumable,
  practiceProgress,
  bankSummary,
  resumeLinks,
} from "@/lib/practice";
import BankOverview, { RefreshBank } from "@/components/BankOverview";
import PracticeNav from "@/components/PracticeNav";
import { categories } from "@/lib/types";
import { dailyPreview } from "@/lib/dailyPreview";
import { cache } from "react";
import QuestionLibrary from "@/components/QuestionLibrary";
import "./library.css";

export const metadata = { title: "Browse assessment questions | Internity" };
const previewDay = cache(() => Math.floor(Date.now() / 86400000));
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{
    cat?: string;
    filter?: string;
    skill?: string;
    track?: string;
  }>;
}) {
  const p = await searchParams,
    cat = categories[Number(p.cat)] ? Number(p.cat) : -1;
  const v = await viewer();
  const [sessions, extra, units] = await Promise.all([
    history(v.owner, true),
    published(),
    used(v),
  ]);
  const progress = practiceProgress(sessions);
  const resume = resumeLinks(sessions);
  const current = resumable(sessions.filter((s) => s.mode === "Learn"));
  const next =
    current?.questions.findIndex((_, i) => !current.checked.includes(i)) ?? -1;
  const list = mergeBank(bank, extra).map(
    ({
      id,
      cat,
      level,
      skill,
      text,
      table,
      context,
      diagram,
      unit,
      collection,
    }) => {
      return {
        id,
        cat,
        skill,
        collection,
        level,
        text,
        table,
        context,
        diagram,
        unit,
        resume: resume(id),
        ...progress(id),
      };
    },
  );
  const summary = bankSummary(list);
  const day = previewDay();
  const preview = (items: typeof list) =>
    dailyPreview(items, day).map((q) => q.id);
  const initialSkill =
    list.find((q) => q.cat === cat && q.skill === p.skill)?.skill ?? "";
  // Send only the daily picks and the learner's own review material to the client.
  const previews = [
    preview(list),
    ...categories.map((_, i) => preview(list.filter((q) => q.cat === i))),
  ];
  const special =
    p.track === "ib" || initialSkill
      ? preview(
          list.filter(
            (q) =>
              q.cat === cat &&
              (p.track !== "ib" || q.skill.startsWith("IB ·")) &&
              (!initialSkill || q.skill === initialSkill),
          ),
        )
      : [];
  const visible = new Set([...previews.flat(), ...special]);
  return (
    <>
      <PracticeNav active={2} />
      <RefreshBank />
      {cat < 0 &&
      p.cat !== "-1" &&
      p.filter !== "saved" &&
      p.filter !== "review" ? (
        <BankOverview
          ib={list.filter((q) => q.skill.startsWith("IB ·")).length}
          cases={list.filter((q) => q.collection).length}
          grids={list.filter((q) => q.skill === "Logic grids").length}
          summary={summary}
          resume={
            current
              ? "/session/" + current.id + "?question=" + Math.max(0, next)
              : undefined
          }
        />
      ) : (
        <QuestionLibrary
          key={JSON.stringify(p)}
          initialCat={cat}
          banking={p.track === "ib"}
          initialSkill={initialSkill}
          previews={previews}
          special={special}
          totals={[summary.total, ...summary.rows.map((row) => row.total)]}
          initialState={
            p.filter === "review"
              ? "To review"
              : p.filter === "saved"
                ? "Bookmarked"
                : "All progress"
          }
          questions={list.filter(
            (q) =>
              visible.has(q.id) ||
              q.saved ||
              q.resume ||
              q.result !== undefined,
          )}
          variants={promptCount - bank.length}
          remaining={Math.max(0, allowance(v) - units)}
        />
      )}
    </>
  );
}
