import Link from "next/link";
import { notFound } from "next/navigation";
import CodeLab from "@/components/CodeLab";
import {
  challenges,
  findTask,
  tracks,
  isFreeChallenge,
} from "@/lib/challenges";
import { codingProgress } from "../progress";

export const dynamic = "force-dynamic";
type Params = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Params) {
  const task = findTask((await params).slug);
  return task
    ? {
        title: task.title + " · Python practice | Internity",
        description: task.brief,
      }
    : {};
}
export default async function PythonProblem({ params }: Params) {
  const task = findTask((await params).slug);
  if (!task) notFound();
  const { premium, initial, canSync, verified, signedIn } =
    await codingProgress();
  const track = tracks[task.track];
  if (!premium && !isFreeChallenge(task.id)) {
    const free = challenges.find(
      (q) => q.track === task.track && isFreeChallenge(q.id),
    );
    const here = "/coding/python/" + task.id;
    return (
      <main className="wrap workspace stack">
        <Link
          className="link"
          href={"/coding/python?track=" + task.track + "#exercises"}
        >
          ← {track}
        </Link>
        <div>
          <span className="eyebrow">
            {track} · {task.concept} · {task.minutes} min
          </span>
          <h1>{task.title}</h1>
        </div>
        <p>{task.brief}</p>
        <section className="panel stack">
          {verified ? (
            <>
              <h2>Premium challenge</h2>
              <p>
                Premium unlocks the editor, test cases, hints and worked
                solution for this challenge. All 10 walkthroughs and the first
                two challenges in every track are free.
              </p>
              <div className="row">
                <Link href="/pricing" className="btn">
                  View Premium
                </Link>
                {!signedIn && (
                  <Link
                    className="link"
                    href={"/login?next=" + encodeURIComponent(here)}
                  >
                    Log in
                  </Link>
                )}
              </div>
            </>
          ) : (
            <>
              <h2>We couldn’t verify your plan</h2>
              <p>Try again or keep practising with a free challenge.</p>
              <a className="link" href={here}>
                Try again
              </a>
            </>
          )}
          {free && (
            <Link href={"/coding/python/" + free.id} className="link">
              Try a free challenge · {free.title}
            </Link>
          )}
        </section>
      </main>
    );
  }
  const next = challenges
    .slice(challenges.indexOf(task) + 1)
    .find((q) => premium || isFreeChallenge(q.id));
  return (
    <CodeLab
      key={task.id}
      q={task}
      initial={initial}
      canSync={canSync}
      track={track}
      next={next && { id: next.id, title: next.title }}
    />
  );
}
