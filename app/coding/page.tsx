import Link from "next/link";
import {
  ArrowRight,
  Braces,
  Boxes,
  GitBranch,
  Network,
  ChevronRight,
  CheckCircle2,
} from "lucide-react";
import { notebook, viewer } from "@/lib/store";
import { challenges, tracks } from "@/lib/challenges";
import { rows } from "@/lib/notebook";
export default async function Page() {
  const solved = new Set(
    rows(await notebook((await viewer()).owner), "code").map((x) => x.id),
  );
  const next = challenges.find((t) => !solved.has(t.id));
  return (
    <main className="wrap workspace stack">
      <section className="feature codeHero">
        <div>
          <span className="kicker">
            JavaScript · {challenges.length} exercises
          </span>
          <h1>
            {solved.size
              ? "Keep building"
              : "From first line to first interview"}
          </h1>
          <p>
            {solved.size
              ? next
                ? "Next up · " + next.title + " - " + next.minutes + " minutes"
                : "You’ve completed the challenge set. Put the pieces together with a team project."
              : "Learn a concept, run your code and explain it out loud. All you need is a browser."}
          </p>
          <div className="row">
            <Link
              href={
                next ? "/coding/challenges/" + next.id : "/coding/hackathons"
              }
              className="btn"
            >
              {!next
                ? "Browse projects"
                : solved.size
                  ? "Continue coding"
                  : "Write your first function"}{" "}
              <ArrowRight size={18} />
            </Link>
            <Link className="ghost" href="/coding/lessons">
              Read the handbook
            </Link>
          </div>
        </div>
        <div className="codePoster" aria-hidden>
          <div>
            <i />
            <i />
            <i /> <span>practice.js</span>
          </div>
          <pre>
            <b>function</b> <em>solve</em>(budget, people) {"{"}
            {"\n"} <b>return</b> Math.floor(budget / people);{"\n"}
            {"}"}
            {"\n\n"}
            <em>solve</em>(50, 4)
          </pre>
          <span>
            <CheckCircle2 size={17} /> 12 · Test passed
          </span>
        </div>
      </section>
      <div className="row spread">
        <h2>Learning path</h2>
        <Link className="link" href="/coding/challenges">
          All challenges <ArrowRight size={17} />
        </Link>
      </div>
      <div className="cards four hubCards">
        {tracks.map((track, i) => {
          const tasks = challenges.filter((t) => t.track === i),
            n = tasks.filter((t) => solved.has(t.id)).length,
            Icon = [Braces, Boxes, GitBranch, Network][i];
          return (
            <Link
              href={"/coding/challenges?track=" + i}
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
              </small>
              <div className="progress">
                <div style={{ width: (100 * n) / tasks.length + "%" }} />
              </div>
            </Link>
          );
        })}
      </div>
      <div className="cards">
        <Link className="panel tile" href="/coding/hackathons">
          <span className="eyebrow">Project practice</span>
          <h3>
            Plan your first hackathon <ChevronRight />
          </h3>
          <p>
            Choose a problem, split the work and rehearse a two-minute pitch.
          </p>
        </Link>
        <Link className="panel tile" href="/interviews/studio?pack=technology">
          <span className="eyebrow">Interview practice</span>
          <h3>
            Talk through your code <ChevronRight />
          </h3>
          <p>
            Practise explaining a trade-off, debugging an issue and testing an
            assumption.
          </p>
        </Link>
      </div>
    </main>
  );
}
