import Link from "next/link";
import { viewer, history, local } from "@/lib/store";
import { stats } from "@/lib/stats";
import { score } from "@/lib/gameEngine";
import SessionActions from "@/components/SessionActions";
import { createClient } from "@/lib/supabase/server";
export default async function Page() {
  const v = await viewer(),
    rows = await history(v.owner),
    completed = rows.filter((s) => s.end),
    tests = completed.filter((s) => !s.game);
  const { skills, attempted, accuracy } = stats(tests);
  const next = skills[0],
    saved = tests.flatMap((s) =>
      s.saved.map((i) => ({
        q: s.questions[i],
        url: "/reports/" + s.id + "#q" + i,
      })),
    );
  const legacy =
    v.user && !local
      ? (
          await (
            await createClient()
          )
            .from("question_attempts")
            .select("id", { count: "exact", head: true })
            .eq("user_id", v.user.id)
        ).count
      : 0;
  return (
    <main className="page stack">
      <div className="row spread">
        <span className="eyebrow">
          {v.user ? (v.premium ? "Premium" : "Free account") : "Guest practice"}{" "}
          {local ? " · Local preview" : ""}
        </span>
        <Link className="link" href="/account">
          Account & privacy
        </Link>
      </div>
      <h1>Your dashboard</h1>
      {!v.user && (
        <p>
          Guest sessions are linked to this browser for 30 days. Signing in
          opens a separate history.
        </p>
      )}
      <div className="cards four">
        {[
          ["Questions tried", attempted],
          ["Accuracy", accuracy],
          ["Tests finished", tests.length],
          ["Games played", completed.length - tests.length],
        ].map(([label, n]) => (
          <div key={label} className="panel">
            {label}
            <strong className="stat">{n}</strong>
          </div>
        ))}
      </div>
      <div className="panel banner row spread">
        <div>
          <h3>
            {next
              ? "Next up · " + next.skill
              : "Start with a short practice set"}
          </h3>
          <p>
            {next
              ? next.hits +
                " of " +
                next.total +
                " correct. " +
                (next.total < 3
                  ? "Try a few more to build evidence."
                  : "Review the working, then repeat this skill under time pressure.")
              : "Answer a few questions to get a suggested drill."}
          </p>
        </div>
        <Link className="btn" href={next?.href || "/practice"}>
          Start practice
        </Link>
      </div>
      <div className="grid2">
        <section className="panel stack">
          <h3>Skill coverage</h3>
          {!skills.length && <p>Your attempted skills will appear here.</p>}
          {skills.map((x) => (
            <Link href={x.href} key={x.skill}>
              <div className="row spread">
                {x.skill}
                <b>
                  {x.hits} / {x.total}
                </b>
              </div>
              <div className="progress">
                <div style={{ width: x.accuracy + "%" }} />
              </div>
            </Link>
          ))}
        </section>
        <section className="panel stack">
          <h3>Saved questions</h3>
          {!saved.length && (
            <p>
              Bookmark a question during practice. It will appear here once you
              submit.
            </p>
          )}
          {saved.map((r) => (
            <Link
              className="link"
              style={{ justifyContent: "start" }}
              key={r.url}
              href={r.url}
            >
              {r.q.text}
            </Link>
          ))}
        </section>
      </div>
      <h2>Recent sessions</h2>
      {!!legacy && (
        <p>
          {legacy} earlier question attempts retained separately from
          server-marked results.
        </p>
      )}
      {!rows.length && (
        <p>No sessions yet. Your tests and games will appear here.</p>
      )}
      {rows.map((s) => {
        const g = s.game && s.end ? score(s).groups[0] : null;
        return (
          <article className="panel row spread" key={s.id}>
            <div>
              <h3>{s.title}</h3>
              <small>
                {new Date(s.start).toLocaleDateString("en-GB")} · {s.mode} ·{" "}
                {s.end
                  ? (g
                      ? g.correct + " / " + g.n + " correct"
                      : stats([s]).accuracy + " accuracy") +
                    " · " +
                    Math.round((s.end - s.start) / 1000) +
                    "s"
                  : s.game
                    ? "Interrupted"
                    : "In progress"}
              </small>
            </div>
            <Link
              className="link"
              href={
                s.end
                  ? "/reports/" + s.id
                  : s.game
                    ? "/games"
                    : "/session/" + s.id
              }
            >
              {s.end ? "Open report" : s.game ? "Play again" : "Resume"}
            </Link>
            <SessionActions id={s.id} rev={s.rev} />
          </article>
        );
      })}
    </main>
  );
}
