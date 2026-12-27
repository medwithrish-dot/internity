import Link from "next/link";
import { ArrowRight, ChevronRight, CheckCircle2 } from "lucide-react";
import { challengeCatalogue, tracks } from "@/lib/challenges";
import { codingProgress } from "./python/progress";
import TrackProgress from "./TrackProgress";
export default async function Page() {
  const { initial, canSync, premium } = await codingProgress();
  const challenges = challengeCatalogue();
  return (
    <main className="wrap workspace stack">
      <section className="feature codeHero">
        <div>
          <span className="kicker">
            8 lessons · 10 walkthroughs · {challenges.length} challenges
          </span>
          <h1>Learn Python for interviews</h1>
          <p>
            Start with a few lines of Python, trace how they work and run your
            first solution here. All lessons, examples and walkthroughs are
            free.
          </p>
          <div className="row">
            <Link className="btn" href="/coding/course">
              Explore the course <ArrowRight size={18} />
            </Link>
            <Link className="btn alt" href="/coding/python">
              Browse challenges <ArrowRight size={18} />
            </Link>
          </div>
        </div>
        <div className="codePoster" aria-hidden>
          <div>
            <i />
            <i />
            <i />
            <span>practice.py</span>
          </div>
          <pre>
            <b>def</b> <em>solve</em>(budget, people):{"\n    "}
            <b>return</b> budget // people{"\n\n"}
            <em>solve</em>(50, 4)
          </pre>
          <span>
            <CheckCircle2 size={17} />
            12 · Test passed
          </span>
        </div>
      </section>
      <TrackProgress
        tracks={tracks}
        challenges={challenges.map(({ id, track, free }) => ({
          id,
          track,
          free,
        }))}
        initial={initial.items.map((i) => i.id)}
        canSync={canSync}
        premium={premium}
      />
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
