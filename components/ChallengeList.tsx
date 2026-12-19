"use client";
import { useState } from "react";
import Link from "next/link";
import { challenges, tracks } from "@/lib/challenges";
import { CheckCircle2, Circle, ChevronRight } from "lucide-react";
export default function ChallengeList({
  start,
  solved,
}: {
  start: number;
  solved: string[];
}) {
  const [group, filter] = useState(start),
    [text, search] = useState(""),
    [todo, only] = useState(false);
  const visible = challenges.filter(
    (q) =>
      (group === -1 || q.track === group) &&
      (!todo || !solved.includes(q.id)) &&
      (q.title + " " + q.concept)
        .toLowerCase()
        .includes(text.toLowerCase().trim()),
  );
  return (
    <main className="wrap workspace stack">
      <h1>Coding challenges</h1>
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
          <Link
            key={q.id}
            href={"/coding/challenges/" + q.id}
            className="hubRow"
          >
            {solved.includes(q.id) ? (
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
