"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import VideoAnswer from "@/components/VideoAnswer";
import v from "@/components/videoAnswer.module.css";
import { markStep } from "@/lib/planProgress";
import { findCareer, planQuery } from "@/lib/careerPaths";
import { lawSeconds, lawVideo } from "./lawVideo";
import { videoStep } from "./actions";
import s from "./interview.module.css";

type Step = Awaited<ReturnType<typeof videoStep>>;
export default function Interview({
  employerFeedback,
  career,
  company,
  query,
  name,
  premium,
}: {
  employerFeedback: React.ReactNode;
  career: string;
  company: string;
  query: string;
  name: string;
  premium: boolean;
}) {
  const law = findCareer(career).role === "law";
  const [choice, pick] = useState(0);
  const [seconds, time] = useState(law ? lawSeconds(company) : 120);
  const bank = law ? lawVideo(name, company) : [];
  const selected = bank[choice];
  const [step, setStep] = useState<Step>();
  const [pending, busy] = useState(false);
  const [error, setError] = useState(false);
  const [review, setReview] = useState<boolean[]>();
  const [saved, save] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  async function move(checks?: boolean[]) {
    if (pending) return;
    busy(true);
    setError(false);
    try {
      const current = checks && step?.kind === "question" ? step : undefined;
      const request = () =>
        videoStep(career, company, current?.stage, current?.until);
      const next = navigator.locks
        ? await navigator.locks.request("internity-video", request)
        : await request();
      if (next.kind === "complete") save(markStep(career, company, "video"));
      setReview(checks);
      setStep(next);
      heading.current?.focus({ preventScroll: true });
      window.scrollTo({ top: 0 });
    } catch {
      setError(true);
    } finally {
      busy(false);
    }
  }
  const reset =
    step && "until" in step && step.until ? (
      <p>
        Next free pair available{" "}
        {new Date(step.until).toLocaleString("en-GB", {
          dateStyle: "medium",
          timeStyle: "short",
        })}{" "}
        in your local time.
      </p>
    ) : null;
  const covered = review && (
    <div className={s.coach} role="status">
      <strong>
        You marked {review.filter(Boolean).length} of {review.length} points
        covered
      </strong>
      <p>
        {review.every(Boolean)
          ? "Try a shorter answer next time and keep the same evidence."
          : step?.kind === "complete"
            ? [
                "Give your conclusion first.",
                "Say what you are assuming.",
                "Explain why each step follows.",
                "End with a practical check.",
              ][review.indexOf(false)]
            : selected?.motivation
              ? [
                  "Start with your reason.",
                  "Give a specific example you could defend.",
                  "Explain the consequence for the client or trainee.",
                  "Connect it to your own experience.",
                ][review.indexOf(false)]
              : [
                  "Open with the decision you faced.",
                  "Explain one action you took and why.",
                  "Give a measurable result.",
                  "Say what you would change next time.",
                ][review.indexOf(false)]}
      </p>
    </div>
  );
  const start = (
    <button
      type="button"
      className="btn"
      disabled={pending}
      onClick={() => move()}
    >
      {step ? "Check availability" : "Start interview"}
    </button>
  );
  return (
    <main className={s.shell}>
      <div className={v.line}>
        <Link className="link" href={"/plan" + query}>
          Your plan
        </Link>
        <span>
          {name}
          {company && " · " + company}
        </span>
      </div>
      <section className={v.panel} aria-busy={pending}>
        <h1 ref={heading} tabIndex={-1}>
          {!step
            ? "Two interview questions"
            : step.kind === "locked"
              ? "Free interview limit"
              : step.kind === "complete"
                ? "Interview complete"
                : step.kind === "stale"
                  ? "Your session changed"
                  : step.stage === "Behavioural"
                    ? selected?.motivation
                      ? "1 of 2 · Motivation"
                      : "1 of 2 · Behavioural"
                    : "2 of 2 · Technical"}
        </h1>
        {error && (
          <p role="alert">
            We couldn’t check your interview access. Please try again.
          </p>
        )}
        {!step ? (
          <>
            <p className={s.lead}>
              Practise for {name}
              {company && " at " + company}. You have 30 seconds to prepare and
              {seconds} seconds to answer each question.
            </p>
            {law && (
              <div className={s.options}>
                <label>
                  First question
                  <select
                    value={choice}
                    onChange={(e) => pick(Number(e.target.value))}
                  >
                    {bank.map((q, i) => (
                      <option key={q.topic} value={i}>
                        {q.motivation ? "Motivation" : "Competency"} · {q.topic}
                      </option>
                    ))}
                  </select>
                </label>
                <p>{selected.prompt}</p>
                <small>
                  {selected.motivation
                    ? "Use one concrete example, explain its significance and connect it to your choice."
                    : "Use STARR. Set the situation and task briefly. Spend most of your time on your action, result and reflection."}
                </small>
                <label>
                  Time per answer
                  <select
                    value={seconds}
                    onChange={(e) => time(Number(e.target.value))}
                  >
                    {[60, 90, 120].map((t) => (
                      <option key={t} value={t}>
                        {t} seconds
                      </option>
                    ))}
                  </select>
                </label>
                <small>
                  {lawSeconds(company) !== 120
                    ? "A candidate reported " +
                      lawSeconds(company) +
                      " seconds for this firm in a previous round. "
                    : "Two minutes is our practice default. "}
                  Use the timing in your invitation.
                </small>
              </div>
            )}
            <ol className={s.steps}>
              <li>
                <b>{selected?.motivation ? "Motivation" : "Behavioural"}</b>
                {selected?.motivation
                  ? "Explain the evidence behind your choice."
                  : "Tell a story from work, a society or a project."}
              </li>
              <li>
                <b>Technical</b>Talk through a problem from your field.
              </li>
              <li>
                <b>Feedback report</b>Review transcript suggestions, replay your
                delivery and compare two takes.
              </li>
            </ol>
            {!premium && (
              <p>
                Free practice covers one role per 24 hours. Finishing your first
                answer locks in that role and starts the clock. You can return
                for the technical question during that time.
              </p>
            )}
            <small>
              Record, type or practise aloud. Your camera and microphone stay
              off until you opt in. Live transcription may send speech to your
              browser’s provider.
            </small>
            {start}
          </>
        ) : step.kind === "locked" ? (
          <>
            {step.done ? (
              <p>
                You’ve finished both free questions. Changing roles won’t reset
                your allowance.
              </p>
            ) : (
              <Link
                className="btn"
                href={"/plan/interview" + planQuery(step.career, "")}
              >
                Continue with {findCareer(step.career).name}
              </Link>
            )}
            {reset}
            {start}
          </>
        ) : step.kind === "stale" ? (
          <>
            <p>Check your remaining questions before you continue.</p>
            {start}
          </>
        ) : step.kind === "complete" ? (
          <>
            {covered}
            <p>
              {saved
                ? "Your plan records this step as complete in this browser."
                : "This browser couldn’t save your progress."}{" "}
              Your answers and notes have been cleared.
            </p>
            {reset}
            <Link className="btn" href={"/plan" + query}>
              Return to your plan
            </Link>
          </>
        ) : review ? (
          <>
            {covered}
            {reset}
            <button
              className="btn"
              onClick={() => (premium ? setReview(undefined) : move())}
              disabled={pending}
            >
              Start technical question
            </button>
          </>
        ) : (
          <VideoAnswer
            key={step.stage}
            prompt={
              selected && step.stage === "Behavioural"
                ? {
                    ...step.prompt,
                    topic: selected.topic,
                    prompt: selected.prompt,
                    criteria: selected.criteria,
                    kind: selected.motivation ? "Motivation" : "Behavioural",
                  }
                : step.prompt
            }
            reference={step.reference}
            employerFeedback={employerFeedback}
            seconds={seconds}
            single
            finishing={pending}
            complete={move}
          />
        )}
      </section>
      <Link className="link" href={"/plan/assessment" + query}>
        Try the 20-question assessment
      </Link>
    </main>
  );
}
