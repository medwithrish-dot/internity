"use client";

import { useState } from "react";
import { newPaper } from "./paper";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Assessment, { AnswerReview, type Attempt } from "@/app/mocks/Assessment";
import mock from "@/app/mocks/mocks.module.css";
import type { MockQuestion } from "@/lib/mockQuestions";
import { markStep } from "@/lib/planProgress";
import s from "./practice.module.css";

export default function Practice({
  employerFeedback,
  query,
  career,
  name,
  company,
  engineering,
}: {
  employerFeedback: React.ReactNode;
  query: string;
  career: string;
  name: string;
  company: string;
  engineering: boolean;
}) {
  const [items, setItems] = useState<MockQuestion[]>([]);
  const [loading, load] = useState(false);
  const [error, fail] = useState(false);
  const [running, setRunning] = useState(false);
  const [timed, setTimed] = useState(true);
  const [report, setReport] = useState<{
    attempt: Attempt;
    saved: boolean;
  } | null>(null);
  const title = company ? name + " · " + company : name;
  const plan = "/plan" + query;
  const heading = (
    <div className={mock.spread}>
      <Link href={plan}>
        <ArrowLeft size={16} aria-hidden /> Your plan
      </Link>
      <span className={mock.kicker}>{title}</span>
    </div>
  );

  function finish(attempt: Attempt) {
    const saved =
      attempt.answers.some((a) => a >= 0) && markStep(career, company, "oa");
    setReport({ attempt, saved });
    setRunning(false);
    window.scrollTo(0, 0);
  }
  if (running) {
    return (
      <main className={mock.shell + " " + s.shell}>
        <Assessment
          title={title}
          items={items}
          minutes={20}
          timed={timed}
          onExit={() => {
            setRunning(false);
            window.scrollTo(0, 0);
          }}
          onFinish={finish}
        />
      </main>
    );
  }

  if (report) {
    const { attempt, saved } = report;
    const correct = (i: number) => items[i].answer === attempt.answers[i];
    const careerHits = items.filter((q, i) => q.technical && correct(i)).length;
    const mixedHits = items.filter((q, i) => !q.technical && correct(i)).length;
    const firstMiss = items.findIndex(
      (_, i) => !correct(i) && attempt.answers[i] >= 0,
    );
    const skipped = attempt.answers.filter((n) => n < 0).length;
    const scenarios = items.flatMap((q, i) =>
      !q.technical && ["Communication", "Workplace judgement"].includes(q.skill)
        ? [{ q, i }]
        : [],
    );
    return (
      <main className={mock.shell + " " + s.shell}>
        {heading}
        <section className={s.panel}>
          <h1
            tabIndex={-1}
            ref={(el) => {
              el?.focus({ preventScroll: true });
            }}
          >
            Your score <span>{attempt.score}/100</span>
          </h1>
          <div className={s.breakdown}>
            <div>
              Role skills <b>{careerHits} / 12</b>
            </div>
            <div>
              Reasoning &amp; judgement <b>{mixedHits} / 8</b>
            </div>
          </div>
          <p>
            {firstMiss < 0 && skipped ? (
              "Answer the remaining questions on your next attempt to get a fuller picture of your skills."
            ) : firstMiss < 0 ? (
              "For an interview challenge, explain one answer aloud without looking at the workings."
            ) : (
              <>
                Start your review with{" "}
                <b>
                  question {firstMiss + 1} on{" "}
                  {items[firstMiss].skill.toLowerCase()}
                </b>
                . Try it again on paper before opening the explanation.
              </>
            )}
          </p>
          {skipped > 0 && (
            <p>
              {skipped} unanswered. Skipped questions count towards the total.
            </p>
          )}
          {scenarios.length > 0 && (
            <section>
              <h2>Behavioural feedback</h2>
              {scenarios.map(({ q, i }) => (
                <details className={s.scenario} key={i}>
                  <summary>
                    Q{i + 1} · {q.skill} ·{" "}
                    {attempt.answers[i] < 0
                      ? "Skipped"
                      : correct(i)
                        ? "Correct"
                        : "Review your choice"}
                  </summary>
                  <p>{q.prompt}</p>
                  {attempt.answers[i] >= 0 && (
                    <p>
                      <b>Your choice</b> · {q.choices[attempt.answers[i]]}
                    </p>
                  )}
                  {!correct(i) && (
                    <p>
                      <b>Suggested action</b> · {q.choices[q.answer]}
                    </p>
                  )}
                  <p>{q.explanation}</p>
                </details>
              ))}
            </section>
          )}
          {attempt.answers.some((a) => a >= 0) && employerFeedback}
          <p className={s.note} role="status">
            {saved
              ? "Your plan now shows this step as complete in this browser."
              : attempt.answers.every((a) => a < 0)
                ? "No answers submitted. Your plan is unchanged."
                : "This browser couldn’t save your progress."}
          </p>
          <div className={mock.buttons}>
            <Link href={"/plan/interview" + query} className={s.cta}>
              Practise your interview <ArrowRight size={16} aria-hidden />
            </Link>
            <button
              className={mock.secondary}
              onClick={() => {
                setReport(null);
                window.scrollTo(0, 0);
              }}
            >
              Try a fresh paper
            </button>
          </div>
          <AnswerReview questions={items} attempt={attempt} />
        </section>
      </main>
    );
  }

  return (
    <main className={mock.shell + " " + s.shell}>
      {heading}
      <section className={s.panel}>
        <h1>20 practice questions</h1>
        <p>
          Try 12 questions on {name.toLowerCase()} and 8 on reasoning and
          workplace judgement. Flag any you want to revisit, then submit to see
          your score and the explanation for each answer.
        </p>
        <p className={s.note}>
          <strong>
            {engineering
              ? "4 Easy → 10 Medium → 4 Hard → 2 Very hard"
              : "Very easy → Easy → Medium → Challenging → Hard → Stretch"}
          </strong>
          <br />
          Each start draws a fresh mix of questions.{" "}
          {engineering
            ? "Start with four short, non-calculator problems. Questions 15–18 test harder reasoning, and the final two combine several ideas."
            : "Questions 18–20 go beyond typical online assessment practice."}{" "}
          Calculator guidance appears with each question.
          {company &&
            " Your chosen company gives the exercises context. Its real assessment may differ."}
        </p>
        <fieldset className={s.timing}>
          <legend>Choose your pace</legend>
          {[true, false].map((value) => (
            <label key={String(value)}>
              <input
                type="radio"
                name="pace"
                checked={timed === value}
                onChange={() => setTimed(value)}
              />
              {value ? "20 minutes" : "Untimed"}
            </label>
          ))}
        </fieldset>
        <p className={s.note}>
          {timed
            ? "The clock starts when you begin. Your answers submit automatically at zero."
            : "Take as long as you need. Submit when you’re ready."}
        </p>
        {error && (
          <p role="alert">Couldn’t load the paper. Please try again.</p>
        )}
        <button
          className={s.cta}
          disabled={loading}
          onClick={async () => {
            load(true);
            fail(false);
            try {
              const key = "internity.lastOpener." + career;
              let last =
                (engineering ? items[0]?.skill : items[0]?.prompt) ?? "";
              try {
                last =
                  (engineering ? localStorage : sessionStorage).getItem(key) ??
                  last;
              } catch {
                /* Storage is optional. */
              }
              const fresh = await newPaper(career, company, last);
              try {
                (engineering ? localStorage : sessionStorage).setItem(
                  key,
                  engineering ? fresh[0].skill : fresh[0].prompt,
                );
              } catch {
                /* Practice still works. */
              }
              setItems(fresh);
              setRunning(true);
            } catch {
              fail(true);
            } finally {
              load(false);
            }
            window.scrollTo(0, 0);
          }}
        >
          {loading ? "Preparing paper…" : "Start assessment"}{" "}
          <ArrowRight size={16} aria-hidden />
        </button>
      </section>
    </main>
  );
}
