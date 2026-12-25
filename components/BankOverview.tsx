"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronRight, Search, ArrowRight } from "lucide-react";
import type { bankSummary } from "@/lib/practice";

export function RefreshBank() {
  const router = useRouter();
  useEffect(() => {
    const key = "internity:bank-change";
    function refresh() {
      router.refresh();
    }
    function storage(e: StorageEvent) {
      if (e.key === key) refresh();
    }
    function restored(e: PageTransitionEvent) {
      if (e.persisted) refresh();
    }
    try {
      if (sessionStorage.getItem(key)) {
        sessionStorage.removeItem(key);
        refresh();
      }
    } catch {
      /* Storage is optional. */
    }
    window.addEventListener("storage", storage);
    window.addEventListener("pageshow", restored);
    return () => {
      window.removeEventListener("storage", storage);
      window.removeEventListener("pageshow", restored);
    };
  }, [router]);
  return null;
}

type Count = { completed: number; total: number };
const filters = ["All categories", "Not started", "In progress", "Completed"];
function Meter({ value, label }: { value: Count; label: string }) {
  const { completed, total } = value;
  const percent = total ? (completed / total) * 100 : 0;
  const rounded = Math.round(percent * 10) / 10;
  const text =
    completed && !rounded
      ? "<0.1"
      : rounded === 100 && completed < total
        ? ">99.9"
        : rounded;
  return (
    <>
      <div
        className="bankTrack"
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={total || 1}
        aria-valuenow={completed}
        aria-valuetext={completed + " of " + total + " completed"}
      >
        <span style={{ width: percent + "%" }} />
      </div>
      <b className="bankPercent">{text}%</b>
    </>
  );
}
export default function BankOverview({
  summary,
  ib,
  cases,
  grids,
  resume,
}: {
  summary: ReturnType<typeof bankSummary>;
  ib: number;
  cases: number;
  grids: number;
  resume?: string;
}) {
  const [filter, select] = useState(0);
  const rows = summary.rows.filter(
    ({ completed, total }) =>
      !filter ||
      (filter === 1
        ? !completed
        : filter === 2
          ? completed > 0 && completed < total
          : total > 0 && completed === total),
  );
  return (
    <main className="wrap workspace libraryPage bankHome">
      <div className="row spread">
        <h1>Question bank</h1>
        <div className="row">
          {resume && (
            <Link className="link" href={resume}>
              Resume practice <ArrowRight size={15} />
            </Link>
          )}
          <Link className="btn alt" href="/practice/library?cat=-1">
            <Search size={16} />
            Preview today’s questions
          </Link>
        </div>
      </div>
      {ib + cases + grids > 0 && (
        <div className="row" style={{ margin: "16px 0" }}>
          {ib > 0 && (
            <Link className="btn" href="/practice/library?cat=7&track=ib">
              Investment banking · {ib}
            </Link>
          )}
          {cases > 0 && (
            <Link
              className="btn alt"
              href="/practice?cat=0&skill=Advanced%20data%20interpretation"
            >
              Data cases · {cases}
            </Link>
          )}
          {grids > 0 && (
            <Link
              className="btn alt"
              href="/practice/library?cat=5&skill=Logic%20grids"
            >
              Logic grids · {grids}
            </Link>
          )}
        </div>
      )}
      <section className="bankOverall" aria-label="Overall progress">
        <div>
          <h2>Overall progress</h2>
          <p>
            <strong>{summary.completed}</strong> of {summary.total} questions
            completed
          </p>
        </div>
        <Meter value={summary} label="Overall progress" />
      </section>
      <div className="bankFilters" role="group" aria-label="Category progress">
        {filters.map((name, i) => (
          <button
            key={name}
            aria-pressed={i === filter}
            onClick={() => select(i)}
          >
            {name}
          </button>
        ))}
      </div>
      <section className="bankTable" aria-label="Question categories">
        <div className="bankLine bankHead" aria-hidden>
          <span>Category</span>
          <span>Progress</span>
          <span />
          <span>Questions</span>
        </div>
        {rows.map((row) => (
          <Link
            className="bankLine bankEntry"
            key={row.cat}
            href={"/practice/library?cat=" + row.cat}
          >
            <span className="bankTitle">{row.name}</span>
            <Meter value={row} label={row.name} />
            <span className="bankCount">
              {row.completed}/{row.total}
            </span>
            <ChevronRight size={17} aria-hidden />
          </Link>
        ))}
        {!rows.length && (
          <div className="bankEmpty" role="status">
            <p>
              {filter === 3
                ? "No completed categories yet."
                : filter === 2
                  ? "No categories in progress."
                  : "You’ve started every category."}
            </p>
            <button className="link" onClick={() => select(0)}>
              Show all categories
            </button>
          </div>
        )}
      </section>
      <p className="bankNote">
        Each question counts once when you check or submit an answer. Retakes
        and number variations count towards the same question.
      </p>
    </main>
  );
}
