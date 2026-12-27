"use client";
import { useState } from "react";
import Link from "next/link";
import { challenges, tracks } from "@/lib/challenges";
import { usePythonProgress } from "@/lib/usePythonProgress";
import { CheckCircle2, Circle, ChevronRight } from "lucide-react";
export default function ChallengeList({
  start,
  solved,
  isPython = false,
  children,
}: {
  start: number;
  solved: string[];
  isPython?: boolean;
  children?: React.ReactNode;
}) {
  const progress = usePythonProgress(isPython);
  const completed = isPython ? progress : new Set(solved);
  const home = isPython ? "/coding/python/" : "/coding/challenges/";
  const next = challenges.find((t) => !completed.has(t.id));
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
  return (
    <main className="wrap workspace stack">
      <div className="row spread">
        <h1>{isPython ? "Learn Python" : "Coding challenges"}</h1>
        <Link
          href={isPython ? "/coding/challenges" : "/coding/python"}
          className="link"
        >
          {isPython ? "JavaScript" : "Python"} practice{" "}
          <ChevronRight size={16} />
        </Link>
      </div>
      {isPython && (
        <p>
          Start by predicting one short programme’s output. Then write a
          function, run the tests and compare your reasoning with a worked
          solution.
        </p>
      )}
      {children}
      {isPython && (
        <>
          <div className="row spread">
            <h2>Python challenges</h2>
            {next && (
              <Link className="link" href={home + next.id}>
                {completed.size ? "Continue" : "Start"} · {next.title}
                <ChevronRight size={16} />
              </Link>
            )}
          </div>
          <p>
            {completed.size} of {challenges.length} solved in this browser. Each
            challenge runs locally in MicroPython, with core Python syntax and a
            limited standard library. Code stays on this page.
          </p>
        </>
      )}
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
              <b>{q.title}</b>
              <small>
                {q.concept} · {tracks[q.track]}
              </small>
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
