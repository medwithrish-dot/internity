"use client";
import Link from "next/link";
import { Braces, Boxes, GitBranch, Network, ArrowRight } from "lucide-react";
import { usePythonProgress } from "@/lib/usePythonProgress";
export default function TrackProgress({
  tracks,
  challenges,
  initial,
  canSync,
  premium,
}: {
  tracks: string[];
  challenges: { id: string; track: number; free: boolean }[];
  initial: string[];
  canSync: boolean;
  premium: boolean;
}) {
  const local = usePythonProgress(!canSync);
  const solved = canSync ? new Set(initial) : local;
  const next = challenges.find((t) => (premium || t.free) && !solved.has(t.id));
  return (
    <>
      <div className="row spread">
        <h2>{challenges.length} Python challenges</h2>
        <Link
          className="link"
          href={next ? "/coding/python/" + next.id : "/coding/python"}
        >
          {next
            ? solved.size
              ? "Continue challenges"
              : "Try a challenge"
            : "View all challenges"}{" "}
          <ArrowRight size={17} />
        </Link>
      </div>
      <div className="cards four hubCards">
        {tracks.map((track, i) => {
          const tasks = challenges.filter((t) => t.track === i),
            n = tasks.filter((t) => solved.has(t.id)).length,
            Icon = [Braces, Boxes, GitBranch, Network][i];
          return (
            <Link
              href={"/coding/python?track=" + i}
              key={track}
              className="panel tile"
            >
              <div className="row spread">
                <span className={"icon c" + i}>
                  <Icon />
                </span>
                <small>0{i + 1}</small>
              </div>
              <h3>{track}</h3>
              <p>
                {
                  [
                    "Learn loops, logic and functions.",
                    "Turn lists and text into useful results.",
                    "Pick the right algorithm for the task.",
                    "Combine graph search, sorting and recursion concepts.",
                  ][i]
                }
              </p>
              <small>
                {n} / {tasks.length} solved
                {!premium &&
                  " · " + tasks.filter((t) => t.free).length + " free"}
              </small>
              <div className="progress">
                <div style={{ width: (100 * n) / tasks.length + "%" }} />
              </div>
            </Link>
          );
        })}
      </div>
    </>
  );
}
