import { viewer, history, allowance, used, storageReady } from "@/lib/store";
import Link from "next/link";
import SampleExercise from "./SampleExercise";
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
import { drillCount } from "@/lib/drillCount";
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
  if (!storageReady) {
    // Keep seven independent public examples usable without account storage.
    // Never send the bank, private history or unpublished content to the client.
    const pool = bank.filter(
      (q) => !q.grid && !q.exhibits && (cat < 0 || q.cat === cat),
    );
    const daily = dailyPreview(pool, previewDay());
    return (
      <>
        <main className="wrap workspace libraryPage stack">
          <div className="row spread">
            <h1>Daily preview</h1>
            <Link className="btn" href="/mocks">
              Try a free mock
            </Link>
          </div>
          <p>
            Try seven exercises with worked answers. Progress won’t be saved
            while account storage is offline.
          </p>
          <div className="libraryGrid">
            <aside className="panel stack">
              <b>Daily practice pool</b>
              <div className="subjects">
                {["All subjects", ...categories].map((name, i) => (
                  <Link
                    key={name}
                    aria-current={i - 1 === cat ? "page" : undefined}
                    prefetch={false}
                    href={"/practice/library?cat=" + (i - 1)}
                  >
                    {name}
                    <span>
                      {i === 0
                        ? bank.length
                        : bank.filter((q) => q.cat === i - 1).length}
                    </span>
                  </Link>
                ))}
              </div>
              <small>
                {bank.length} exercises · {promptCount.toLocaleString("en-GB")}{" "}
                prompts including number variations.
              </small>
              <Link className="link" href="/practice/drills">
                Premium · {drillCount.toLocaleString("en-GB")} more technical
                exercises →
              </Link>
              <Link className="link" href="/practice/drills?role=logic">
                Premium · Mathematical logic puzzles →
              </Link>
            </aside>
            <div className="stack">
              {daily.map((q) => (
                <SampleExercise q={q} key={q.id} />
              ))}
            </div>
          </div>
        </main>
      </>
    );
  }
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
