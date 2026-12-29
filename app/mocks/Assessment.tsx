"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Clock3, Flag, X } from "lucide-react";
import type { MockQuestion } from "@/lib/mockQuestions";
import Visual from "./Visual";
import s from "./mocks.module.css";

export type Attempt = { answers: number[]; expired: boolean; score: number };
export const formatSet = (n: number) => "Set " + String(n).padStart(2, "0");
function Frame({ cells }: { cells: string }) {
  const labels: Record<string, string> = {
    "●": "solid circle",
    "○": "hollow circle",
    "▲": "triangle",
  };
  const description = [...cells]
    .flatMap((c, i) =>
      c === "."
        ? []
        : [
            labels[c] +
              " in row " +
              (Math.floor(i / 3) + 1) +
              ", column " +
              ((i % 3) + 1),
          ],
    )
    .join(". ");
  return (
    <span className={s.frame} role="img" aria-label={description}>
      {[...cells].map((c, i) => (
        <span aria-hidden="true" data-triangle={c === "▲"} key={i}>
          {c === "." ? "" : c}
        </span>
      ))}
    </span>
  );
}
function Frames({ pattern }: { pattern: MockQuestion["pattern"] }) {
  return pattern ? (
    <div className={s.frames}>
      {pattern.frames.map((cells, i) => (
        <Frame key={i} cells={cells} />
      ))}
      <b>?</b>
    </div>
  ) : null;
}
export function Exhibit({ table }: { table: MockQuestion["table"] }) {
  if (!table?.length) return null;
  return (
    <div className={s.exhibit}>
      <table>
        <thead>
          <tr>
            {table[0].map((value, i) => (
              <th scope="col" key={i}>
                {value}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.slice(1).map((row, i) => (
            <tr key={i}>
              {row.map((value, j) =>
                j === 0 ? (
                  <th scope="row" key={j}>
                    {value}
                  </th>
                ) : (
                  <td key={j}>{value}</td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default function Assessment({
  title,
  items,
  minutes = 12,
  timed,
  onExit,
  onFinish,
}: {
  title: string;
  items: MockQuestion[];
  minutes?: number;
  timed: boolean;
  onExit: () => void;
  onFinish: (attempt: Attempt) => void;
}) {
  const [answers, mark] = useState<number[]>(() => items.map(() => -1));
  const [flags, flag] = useState(() => items.map(() => false));
  const [i, jump] = useState(0);
  const [confirm, ask] = useState<"exit" | "finish" | null>(null);
  const [seconds, tick] = useState(minutes * 60);
  const isLate = useRef<() => boolean>(() => false);
  const finished = useRef(false);
  const current = items[i];
  const blank = answers.filter((v) => v === -1).length;
  const flagged = flags.filter(Boolean).length;
  function finish(expired: boolean) {
    if (finished.current) return;
    finished.current = true;
    const correct = items.filter((q, n) => q.answer === answers[n]).length;
    onFinish({
      answers,
      expired,
      score: Math.round((correct * 100) / items.length),
    });
  }
  // Derive the remaining time from a fixed deadline even when the browser throttles background tabs.
  const expire = useRef<() => void>(() => {});
  useEffect(() => {
    expire.current = () => finish(true);
  });
  useEffect(() => {
    if (!timed) return;
    const deadline = Date.now() + minutes * 60000;
    isLate.current = () => Date.now() >= deadline;
    function check() {
      const left = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      tick(left);
      if (!left) expire.current();
    }
    const timer = setInterval(check, 250);
    document.addEventListener("visibilitychange", check);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", check);
    };
  }, [timed, minutes]);
  function late() {
    if (timed && isLate.current()) {
      finish(true);
      return true;
    }
    return false;
  }
  function go(next: number) {
    if (late()) return;
    ask(null);
    jump(next);
    window.scrollTo(0, 0);
  }
  const questionNumber = i + 1;
  return (
    <section className={s.exam}>
      <div className={s.spread}>
        <span className={s.kicker}>{title}</span>
        <button className={s.action} onClick={() => ask("exit")}>
          Exit <X size={16} />
        </button>
      </div>
      <div className={s.spread}>
        <h1>
          Question {questionNumber} <span>of {items.length}</span>
        </h1>
        <span
          className={s.clock}
          role="timer"
          data-urgent={timed && seconds <= 60}
        >
          <Clock3 size={18} />
          {timed
            ? Math.floor(seconds / 60) +
              ":" +
              String(seconds % 60).padStart(2, "0")
            : "Untimed"}
        </span>
      </div>
      <div className={s.questionNav} aria-label="Question navigator">
        {items.map((q, n) => (
          <button
            key={n}
            aria-label={`Question ${n + 1}, ${answers[n] < 0 ? "unanswered" : "answered"}${flags[n] ? ", flagged" : ""}`}
            aria-current={n === i ? "step" : undefined}
            data-answered={answers[n] >= 0}
            onClick={() => go(n)}
          >
            {n + 1}
            {flags[n] && <Flag size={12} fill="currentColor" />}
          </button>
        ))}
      </div>
      {confirm ? (
        <div role="alert" className={s.card}>
          <h2>
            {confirm === "exit" ? "Leave this set?" : "Submit your answers?"}
          </h2>
          <p>
            {confirm === "exit"
              ? "You’ll lose the answers from this attempt."
              : `${items.length - blank} of ${items.length} answered. ${flagged} flagged for review. Unanswered questions score zero.`}
          </p>
          <div className={s.buttons}>
            <button className={s.secondary} onClick={() => ask(null)}>
              Keep working
            </button>
            {confirm === "finish" && blank > 0 && (
              <button
                className={s.secondary}
                onClick={() => go(answers.indexOf(-1))}
              >
                First unanswered
              </button>
            )}
            <button
              className={s.primary}
              onClick={() => {
                if (!late()) {
                  if (confirm === "exit") onExit();
                  else finish(false);
                }
              }}
            >
              {confirm === "exit" ? "Leave set" : "Submit now"}
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className={s.card} key={i}>
            <div className={s.spread}>
              <b className={s.skill}>{current.skill}</b>
              {current.difficulty && (
                <div className={s.levelBanner}>
                  {current.difficulty}
                  {i < 4 && /^(Very easy|Easy)$/.test(current.difficulty)
                    ? " · Warm-up. Questions get harder as you go."
                    : ""}
                </div>
              )}
              <button
                className={s.action}
                aria-pressed={flags[i]}
                onClick={() =>
                  flag((prev) => prev.map((v, n) => (n === i ? !v : v)))
                }
              >
                <Flag size={16} fill={flags[i] ? "currentColor" : "none"} />
                {flags[i] ? "Flagged" : "Flag for review"}
              </button>
            </div>
            <small className={s.guidance}>
              {current.pattern ||
              current.difficulty === "Very easy" ||
              (items.length === 20 &&
                i < 4 &&
                current.difficulty === "Easy") ||
              [
                "Deductive logic",
                "Inductive logic",
                "Route bounds",
                "Repeated journeys",
                "Return paths",
                "Reading rules",
                "Communication",
                "Workplace judgement",
                "Constrained scheduling",
              ].includes(current.skill)
                ? "Non-calculator practice"
                : "Calculator allowed"}
            </small>
            <Exhibit table={current.table} />
            <Frames pattern={current.pattern} />
            <fieldset>
              <legend aria-live="polite">{current.prompt}</legend>
              <Visual q={current} />
              {current.choices.map((choice, index) => (
                <label key={index} className={s.choice}>
                  <input
                    type="radio"
                    name={"q" + i}
                    checked={answers[i] === index}
                    onChange={() => {
                      if (!late())
                        mark((prev) =>
                          prev.map((v, n) => (n === i ? index : v)),
                        );
                    }}
                  />
                  <span>{choice}</span>
                  {current.pattern && (
                    <Frame cells={current.pattern.candidates[index]} />
                  )}
                </label>
              ))}
            </fieldset>
          </div>
          <div className={s.spread}>
            <button
              disabled={!i}
              className={s.secondary}
              onClick={() => go(i - 1)}
            >
              <ArrowLeft size={16} /> Previous
            </button>
            <div className={s.actions}>
              <button
                className={i === items.length - 1 ? s.primary : s.action}
                onClick={() => {
                  ask("finish");
                  window.scrollTo(0, 0);
                }}
              >
                Finish set
              </button>
              {i < items.length - 1 && (
                <button className={s.primary} onClick={() => go(i + 1)}>
                  Next <ArrowRight size={16} />
                </button>
              )}
            </div>
          </div>
        </>
      )}
    </section>
  );
}
export function AnswerReview({
  questions,
  attempt,
}: {
  questions: MockQuestion[];
  attempt: Attempt;
}) {
  const correct = questions.filter(
    (q, n) => q.answer === attempt.answers[n],
  ).length;
  return (
    <>
      <p>
        {attempt.expired ? "Time’s up. " : ""}
        {correct} correct out of {questions.length}.{" "}
        {attempt.answers.filter((a) => a < 0).length} unanswered. Each question
        carries the same weight.
      </p>
      <h2 className={s.reviewTitle}>Review your answers</h2>
      {questions.map((q, n) => {
        const answer = attempt.answers[n];
        const right = q.answer === answer;
        return (
          <details className={s.review} key={n}>
            <summary>
              <span data-right={right}>
                {answer < 0 ? "Skipped" : right ? "Correct" : "Incorrect"}
              </span>
              {n + 1}. {q.skill}
            </summary>
            <Exhibit table={q.table} />
            <Frames pattern={q.pattern} />
            <p>{q.prompt}</p>
            <Visual q={q} />
            <p>
              <b>Your answer</b> · {q.choices[answer] ?? "No response"}
            </p>
            {!right && (
              <p>
                <b>Correct answer</b> · {q.choices[q.answer]}
              </p>
            )}
            <p>{q.explanation}</p>
            {q.pattern && <Frame cells={q.pattern.candidates[q.answer]} />}
          </details>
        );
      })}
    </>
  );
}
