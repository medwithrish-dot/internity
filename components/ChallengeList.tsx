"use client";
import { useState } from "react";
import Link from "next/link";
import type { ChallengePreview } from "@/lib/challenges";
import s from "@/app/coding/python/teaching.module.css";
import { usePythonProgress } from "@/lib/usePythonProgress";
import { CheckCircle2, Circle, ChevronRight, LockKeyhole } from "lucide-react";
export default function ChallengeList({
  start,
  solved,
  canSync,
  challenges,
  tracks,
  premium,
  children,
}: {
  start: number;
  solved: string[];
  canSync: boolean;
  challenges: ChallengePreview[];
  tracks: string[];
  premium: boolean;
  children?: React.ReactNode;
}) {
  const progress = usePythonProgress(!canSync);
  const completed = new Set(
    challenges
      .filter((q) => progress.has(q.id) || solved.includes(q.id))
      .map((q) => q.id),
  );
  const home = "/coding/python/";
  const [group, filter] = useState(start),
    [text, search] = useState(""),
    [todo, only] = useState(false);
  const visible = challenges.filter(
    (q) =>
      (group === -1 || q.track === group) &&
      (!todo || !completed.has(q.id)) &&
      (q.title + " " + q.concept)
        .toLowerCase()
        .includes(text.toLowerCase().trim()),
  );
  const next = visible.find((t) => (premium || t.free) && !completed.has(t.id));
  return (
    <main className="wrap workspace stack">
      <div className="row spread">
        <h1>Learn Python</h1>
        <Link href="#exercises" className="link">
          Skip to challenges <ChevronRight size={16} />
        </Link>
      </div>
      <p>
        Predict the output in 10 free walkthroughs. Then write a function, run
        the tests and compare your reasoning with a worked solution. The first
        two challenges in every track are free.
      </p>
      {children}
      <div className="row spread">
        <h2 id="exercises">Python challenges</h2>
        {next && (
          <Link className="link" href={home + next.id}>
            {completed.size ? "Continue" : "Start"} · {next.title}
            <ChevronRight size={16} />
          </Link>
        )}
      </div>
      <p>
        {completed.size} of {challenges.length} solved
        {canSync ? "" : " in this browser"}. Each challenge runs locally in
        MicroPython, with core Python syntax and a limited standard library.
        Code stays on this page.
      </p>
      <div className="filters row">
        {["All", ...tracks].map((t, i) => (
          <button
            key={t}
            aria-pressed={group === i - 1}
            onClick={() => filter(i - 1)}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="row spread">
        <input
          type="search"
          placeholder="Search titles or concepts"
          aria-label="Search challenges"
          className="hubSearch"
          value={text}
          onChange={(e) => search(e.target.value)}
        />
        <label>
          <input
            type="checkbox"
            checked={todo}
            onChange={(e) => only(e.target.checked)}
          />
          Unsolved only
        </label>
        <small>{visible.length} challenges</small>
      </div>
      <div className="panel listPanel">
        {visible.map((q) => (
          <Link key={q.id} href={home + q.id} className="hubRow">
            {completed.has(q.id) ? (
              <CheckCircle2 aria-label="Solved" className="good" />
            ) : (
              <Circle size={20} className="muted" />
            )}
            <span>
              <b>{q.title}</b>{" "}
              {!q.free && (
                <span className={s.premium}>
                  {!premium && <LockKeyhole size={12} aria-hidden />}Premium
                </span>
              )}
              <small>
                {q.concept} · {tracks[q.track]}
              </small>
              <small className={s.description}>{q.description}</small>
            </span>
            <small>{q.minutes} min</small>
            <ChevronRight size={18} />
          </Link>
        ))}
        {!visible.length && (
          <p>No matches. Try a different search or clear the filters.</p>
        )}
      </div>
    </main>
  );
}
