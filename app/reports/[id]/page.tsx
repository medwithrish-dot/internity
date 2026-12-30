import Exhibits from "@/components/Exhibits";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { viewer, read, history } from "@/lib/store";
import { score, gameMistakes } from "@/lib/gameEngine";
import { gameUrl } from "@/lib/games";
import { right, describeGrid } from "@/lib/types";
import { stats } from "@/lib/stats";
import SessionActions from "@/components/SessionActions";
import Question from "@/components/Question";
import { publicStudyCards as studyCards } from "@/lib/content";
import { Study } from "@/components/Study";
import { studyTopic } from "@/lib/study";
export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const v = await viewer(),
    s = await read(v.owner, (await params).id);
  if (!s) notFound();
  if (!s.end) redirect("/session/" + s.id);
  const { skills, correct, attempted, total, accuracy } = stats([s]);
  const game = s.game ? score(s) : null;
  const cards = game ? [] : await studyCards();
  const mistakes = gameMistakes(s);
  const previous = game
    ? (await history(v.owner))
        .filter(
          (x) =>
            x.end &&
            x.start < s.start &&
            x.game === s.game &&
            x.version === s.version,
        )
        .map(score)
        .filter(
          (x) => x.device === game.device && !x.excluded && !game.excluded,
        )
    : [];
  return (
    <main className="page narrow stack">
      <div className="row spread">
        <Link className="link" href="/dashboard">
          ← My dashboard
        </Link>
        {!game && (
          <>
            <Link href="/practice" className="link">
              Practice topics
            </Link>
            {attempted > correct && (
              <Link className="link" href="/practice/library?filter=review">
                My mistakes →
              </Link>
            )}
          </>
        )}
      </div>
      <span className="eyebrow">
        Private report · {s.mode} ·{" "}
        {s.game ? "Standard" : s.deadline ? "Timed" : "Untimed"} ·{" "}
        {Math.round((s.end - s.start) / 1000)} seconds
      </span>
      <h1>{s.title}</h1>
      {game ? (
        <>
          {game.points !== null && (
            <h2>{game.points}/100 · Speed, accuracy and difficulty</h2>
          )}
          <div className="row">
            {mistakes.length > 0 && s.version >= 2 && (
              <Link className="btn" href={gameUrl(s.game!) + "&retry=" + s.id}>
                Practise mistakes ({mistakes.length})
              </Link>
            )}
            <Link href={gameUrl(s.game!) + "&classic=1"} className="btn alt">
              Play again
            </Link>
          </div>
          <div className="panel stack">
            <h3>Round results</h3>
            <p>
              {game.device || "No active inputs"} · {game.excluded} interrupted
              rounds excluded
            </p>
            {game.groups.map((g) => (
              <div key={g.label}>
                <b>
                  {g.label} · {g.correct} / {g.n} correct
                </b>
                <p>
                  {g.missed} missed · {g.early} false starts
                  {s.game === "Dispatch Filter"
                    ? " · " + g.errors + " false accepts"
                    : ""}
                </p>
                <small>
                  {g.rt
                    ? "Median " +
                      g.rt +
                      " ms · interquartile range " +
                      g.spread +
                      " ms"
                    : "Median shown from 12 correct inputs"}{" "}
                  · {g.samples} correct inputs
                </small>
              </div>
            ))}
            {previous.length > 0 && (
              <b>
                Same input · previous {previous[0].groups[0].correct} correct ·
                best including today{" "}
                {Math.max(
                  game.groups[0].correct,
                  ...previous.map((r) => r.groups[0].correct),
                )}
              </b>
            )}
          </div>
          <p>
            Browser timing is approximate. Results describe just this activity.{" "}
            {game.groups[0].early
              ? "Let the signal appear fully before responding."
              : "Try another round with the same controls to compare your results."}
          </p>
          {!!mistakes.length && (
            <section className="panel stack">
              <h2>Review mistakes</h2>
              {mistakes.map((r) => (
                <details key={r.index}>
                  <summary>
                    Round {r.index + 1} · {r.title}
                  </summary>
                  <p style={{ whiteSpace: "pre-line" }}>
                    {r.item.preview?.join(" → ") ?? r.item.label}
                  </p>
                  <p>
                    Your response · {r.given}
                    <br />
                    Correct response · {r.expected}
                  </p>
                  <p>{r.why}</p>
                </details>
              ))}
            </section>
          )}
          <Link href="/games" className="btn">
            Return to games
          </Link>
        </>
      ) : (
        <>
          <div className="panel stack">
            <h2>
              {correct} / {total} correct
            </h2>
            <p>
              {attempted} attempted · {attempted - correct} incorrect ·{" "}
              {total - attempted} skipped · {accuracy} accuracy on attempts{" "}
              {attempted
                ? " · " +
                  Math.round((s.end - s.start) / 1000 / attempted) +
                  "s per attempt"
                : ""}
            </p>
            {skills.map((x) => (
              <Link className="row spread" key={x.skill} href={x.href}>
                {x.skill}
                <b>
                  {x.hits}/{x.total} · Practise →
                </b>
              </Link>
            ))}
          </div>
          <h2>Review answers</h2>
          {s.questions.map((q, i) => (
            <section className="panel stack" id={"q" + i} key={q.id}>
              <b className={right(q, s.answers[i]) ? "good" : "bad"}>
                {i + 1} ·{" "}
                {!s.answers[i]
                  ? "Skipped"
                  : right(q, s.answers[i])
                    ? "Correct"
                    : "Incorrect"}{" "}
                {s.saved.includes(i) ? "★" : ""}
              </b>
              <Question q={q} />
              {q.exhibits && (
                <details>
                  <summary>Review exhibits · {q.collection}</summary>
                  <Exhibits tables={q.exhibits} cells={q.cells} />
                </details>
              )}
              {s.assisted?.includes(i) && <small>Assisted practice</small>}
              <Study
                cards={cards}
                id={q.concept || studyTopic(q.skill)}
                label="Review the concept"
              />
              {q.grid && (
                <ol>
                  {q.grid.clues.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ol>
              )}
              <div>
                Your answer ·{" "}
                {q.grid
                  ? describeGrid(q.grid, s.answers[i])
                  : s.answers[i] || "-"}
              </div>
              <div className="notice">
                <b>
                  Answer · {q.grid ? describeGrid(q.grid, q.key) : q.key}{" "}
                  {q.unit}
                </b>
                <p>{q.why}</p>
              </div>
              <Link
                className="link"
                href={
                  "/practice?cat=" +
                  q.cat +
                  "&skill=" +
                  encodeURIComponent(q.skill)
                }
              >
                Practise {q.skill}
              </Link>
            </section>
          ))}
        </>
      )}
      <SessionActions print id={s.id} rev={s.rev} />
    </main>
  );
}
