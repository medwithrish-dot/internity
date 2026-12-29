"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Assessment, { AnswerReview, type Attempt } from "../../mocks/Assessment";
import { fields, type Field } from "../../mocks/paths";
import type { MockQuestion } from "@/lib/mockItemsCore";
import m from "../../mocks/mocks.module.css";
import s from "./drills.module.css";

export default function Sheet({
  role,
  sheet,
  count,
  questions,
  owner,
}: {
  role: Field | "logic";
  sheet: number;
  count: number;
  questions: MockQuestion[];
  owner: string;
}) {
  const [result, report] = useState<Attempt | null>(null);
  const [round, play] = useState<MockQuestion[] | null>(null);
  const [timed, time] = useState(false);
  const [scores, show] = useState<Record<number, number>>({});
  const [saved, available] = useState(true);
  const key = "internity.drills.1." + owner + "." + role;
  useEffect(() => {
    const animation = requestAnimationFrame(() => {
      try {
        const record = JSON.parse(localStorage.getItem(key) || "{}");
        if (record && typeof record === "object") show(record);
      } catch {
        available(false);
      }
    });
    return () => cancelAnimationFrame(animation);
  }, [key]);
  function start(q: MockQuestion[]) {
    play(q);
    report(null);
    window.scrollTo(0, 0);
  }
  function finish(attempt: Attempt) {
    report(attempt);
    if (round === questions) {
      try {
        const history = JSON.parse(localStorage.getItem(key) || "{}");
        const next = {
          ...history,
          [sheet]: Math.max(attempt.score, Number(history[sheet]) || 0),
        };
        localStorage.setItem(key, JSON.stringify(next));
        show(next);
      } catch {
        available(false);
      }
    }
    window.scrollTo(0, 0);
  }
  const title =
    (role === "logic" ? "Mathematical logic" : fields[role]) +
    " · Set " +
    sheet;
  const link = (n: number) => "/practice/drills?role=" + role + "&set=" + n;
  if (round && !result)
    return (
      <div className={m.shell}>
        <Assessment
          title={title}
          items={round}
          timed={timed}
          minutes={round.length * (role === "logic" ? 2 : 1)}
          onExit={() => play(null)}
          onFinish={finish}
        />
      </div>
    );
  const missed =
    result && round
      ? round.filter((q, i) => result.answers[i] !== q.answer)
      : [];
  return (
    <>
      <section className="panel stack">
        <h2>{title}</h2>
        {!saved && <p>Progress could not be saved in this browser.</p>}
        {result && round ? (
          <>
            <strong>
              Your score · {result.score}/100 {round !== questions && "· Retry"}
            </strong>
            <div className="row">
              {!!missed.length && (
                <button className="btn" onClick={() => start(missed)}>
                  Retry missed ({missed.length})
                </button>
              )}
              {sheet < count && (
                <Link className="btn alt" href={link(sheet + 1)}>
                  Next set →
                </Link>
              )}
              <button className="link" onClick={() => start(questions)}>
                Redo full set
              </button>
            </div>
            <AnswerReview questions={round} attempt={result} />
          </>
        ) : (
          <>
            <p>{questions.map((q) => q.skill).join(" · ")}</p>
            <div className="row">
              <button className="btn" onClick={() => start(questions)}>
                Start set {sheet}
              </button>
              <label className="row">
                <input
                  type="checkbox"
                  checked={timed}
                  onChange={(e) => time(e.target.checked)}
                />
                Timed · {role === "logic" ? 20 : 10} minutes
              </label>
            </div>
          </>
        )}
      </section>
      <section className="panel stack">
        <h2>
          {Object.keys(scores).length} of {count} sets complete
        </h2>
        <p>
          Your best full-set scores on this browser. Retries are for practice.
        </p>
        {count > 30 && (
          <div className="row">
            {sheet > 30 && (
              <Link
                className="link"
                href={link(Math.floor((sheet - 1) / 30) * 30)}
              >
                ← Previous sets
              </Link>
            )}
            <label>
              Jump to set{" "}
              <select
                value={Math.floor((sheet - 1) / 30)}
                onChange={(e) =>
                  window.location.assign(link(1 + Number(e.target.value) * 30))
                }
              >
                {Array.from({ length: Math.ceil(count / 30) }, (_, i) => (
                  <option key={i} value={i}>
                    {i * 30 + 1}–{Math.min(count, i * 30 + 30)}
                  </option>
                ))}
              </select>
            </label>
            {Math.ceil(sheet / 30) * 30 < count && (
              <Link
                className="link"
                href={link(Math.ceil(sheet / 30) * 30 + 1)}
              >
                More sets →
              </Link>
            )}
          </div>
        )}
        <div className={s.grid}>
          {Array.from({ length: count }, (_, i) => i + 1)
            .slice(
              Math.floor((sheet - 1) / 30) * 30,
              Math.ceil(sheet / 30) * 30,
            )
            .map((n) => (
              <Link
                key={n}
                aria-current={n === sheet ? "page" : undefined}
                prefetch={false}
                href={link(n)}
              >
                Set {n}
                <small>
                  {typeof scores[n] === "number"
                    ? scores[n] + "/100"
                    : "Untried"}
                </small>
              </Link>
            ))}
        </div>
      </section>
    </>
  );
}
