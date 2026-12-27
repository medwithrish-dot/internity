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
import { notebook, viewer, storageReady } from "@/lib/store";
import { challenges, tracks } from "@/lib/challenges";
import { course, canStudy } from "@/lib/course";
import { nextSection, progressOf } from "@/lib/courseProgress";
import { rows } from "@/lib/notebook";
export default async function Page() {
  const v = await viewer(),
    book = await notebook(storageReady ? v.owner : ""),
    current = nextSection(book);
  const hasStarted =
    current &&
    canStudy(current, v.premium) &&
    progressOf(book, current.slug).step > 0;
  const tasterDone = current && !canStudy(current, v.premium);
  const solved = new Set(rows(book, "code").map((x) => x.id));
  const next = challenges.find((t) => !solved.has(t.id));
  return (
    <main className="wrap workspace stack">
      <section className="feature codeHero">
        <div>
          <span className="kicker">
            JavaScript · {course.length} sections &ensp; Python ·{" "}
            {challenges.length} exercises
          </span>
          <h1>
            {!current
              ? "Course complete"
              : tasterDone
                ? "Taster complete"
                : hasStarted
                  ? "Continue with " + current.title
                  : "From first line to first interview"}
          </h1>
          <p>
            Solve the same problems in Python and JavaScript. The guided
            JavaScript course includes a mock test in each section.{" "}
            {v.premium
              ? "All sections are unlocked."
              : tasterDone
                ? "Premium opens the remaining sections."
                : "Try the full first section free."}
          </p>
          <div className="row">
            <Link
              href={
                current && hasStarted && canStudy(current, v.premium)
                  ? "/coding/course/" + current.slug
                  : "/coding/course"
              }
              className="btn"
            >
              {!current
                ? "Review course"
                : hasStarted && canStudy(current, v.premium)
                  ? "Resume course"
                  : "Learn JavaScript"}{" "}
              <ArrowRight size={18} />
            </Link>
            <Link className="btn alt" href="/coding/python">
              Learn Python <ArrowRight size={18} />
            </Link>
            <Link
              className="ghost"
              href={
                next ? "/coding/challenges/" + next.id : "/coding/hackathons"
              }
            >
              {next
                ? solved.size
                  ? "Continue challenges"
                  : "Try a challenge"
                : "Browse projects"}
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
        <h2>{challenges.length} JavaScript challenges</h2>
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
        <Link className="panel tile" href="/learn/courses?course=algorithms">
          <span className="eyebrow">Crash course</span>
          <h3>
            Choose an algorithm <ChevronRight />
          </h3>
          <p>
            Trace an example, check your reasoning and put a binary search to
            work.
          </p>
        </Link>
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
