"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Video } from "lucide-react";
import VideoAnswer from "@/components/VideoAnswer";
import v from "@/components/videoAnswer.module.css";
import type { MockPrompt } from "@/lib/mockInterviews";
import { markStep } from "@/lib/planProgress";
import s from "./interview.module.css";

const suggestions = [
  "Open with the decision you faced and who was relying on you.",
  "Name one action you took yourself and explain why you chose it.",
  "End your story with one observable result and what you learnt.",
  "Save the last 20 seconds for one practical check and why it matters.",
];

export default function Interview({
  career,
  company,
  query,
  prompt,
  reference,
}: {
  career: string;
  company: string;
  query: string;
  prompt: MockPrompt;
  reference: string;
}) {
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<{
    checks: boolean[];
    saved: boolean;
  } | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  function finish(checks: boolean[]) {
    const saved = markStep(career, company, "video");
    setResult({ checks, saved });
    setRunning(false);
    heading.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  }
  const next = result?.checks.indexOf(false) ?? -1;
  const assessment = (
    <Link className="link" href={"/plan/assessment" + query}>
      Try the 20-question assessment <ArrowRight size={16} aria-hidden />
    </Link>
  );

  return (
    <main className={s.shell}>
      <div className={v.line}>
        <Link className="link" href={"/plan" + query}>
          <ArrowLeft size={16} aria-hidden /> Your plan
        </Link>
        <span>
          {prompt.topic}
          {company && " · " + company}
        </span>
      </div>
      <section className={v.panel}>
        <h1 ref={heading} tabIndex={-1}>
          {running
            ? "Video interview"
            : result
              ? "Interview complete"
              : "One story, one follow-up"}
        </h1>
        {running ? (
          <VideoAnswer
            prompt={prompt}
            reference={reference}
            seconds={120}
            single
            complete={finish}
          />
        ) : result ? (
          <>
            <div className={s.coach} role="status">
              <strong>
                <CheckCircle2 size={19} aria-hidden />
                You marked {result.checks.filter(Boolean).length} of{" "}
                {result.checks.length} points covered
              </strong>
              <p>
                {next >= 0
                  ? suggestions[next]
                  : "On your next take, keep the same facts and try to tell the story in one minute."}
              </p>
            </div>
            <p>
              {result.saved
                ? "Your plan records this step as complete in this browser."
                : "This browser couldn’t save your progress."}{" "}
              Your answers, recordings and notes have been cleared.
            </p>
            <div className={v.line}>
              <Link className="btn" href={"/plan" + query}>
                Return to your plan <ArrowRight size={16} aria-hidden />
              </Link>
              {assessment}
            </div>
          </>
        ) : (
          <>
            <p className={s.lead}>
              Practise a behavioural interview for {prompt.topic}
              {company && " at " + company}. You’ll tell a story from your own
              experience, then answer a short technical follow-up. Internity
              wrote this exercise independently.
            </p>
            <ol className={s.steps}>
              <li>
                <b>30 seconds to prepare</b>Choose one example from a project, a
                society or work.
              </li>
              <li>
                <b>2 minutes to answer</b>Explain what you did, why and what
                happened. Leave time for the follow-up.
              </li>
              <li>
                <b>Review in your own time</b>Check your reasoning, replay your
                answer or compare two takes.
              </li>
            </ol>
            <small>
              Record, type or practise aloud. Your camera and microphone stay
              off until you opt in. Optional live transcription may send speech
              to your browser’s provider.
            </small>
            <div className={v.line}>
              <button
                className="btn"
                type="button"
                onClick={() => setRunning(true)}
              >
                <Video size={18} aria-hidden /> Start interview
              </button>
              {assessment}
            </div>
          </>
        )}
      </section>
    </main>
  );
}
