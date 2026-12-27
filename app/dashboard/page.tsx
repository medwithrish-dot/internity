import { gameUrl } from "@/lib/games";
import Link from "next/link";
import { viewer, history, local, notebook } from "@/lib/store";
import { stats } from "@/lib/stats";
import { score } from "@/lib/gameEngine";
import Plan from "@/components/Plan";
import SessionActions from "@/components/SessionActions";
import { createClient } from "@/lib/supabase/server";
export default async function Page() {
  const v = await viewer(),
    [rows, book] = await Promise.all([history(v.owner), notebook(v.owner)]),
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
    <main className="wrap workspace stack">
      <div className="row spread">
        <span className="eyebrow">
          {v.user ? (v.premium ? "Premium" : "Free account") : "Guest practice"}{" "}
          {local ? " · Local preview" : ""}
        </span>
        {v.premium && (
          <Link className="link" href="/shortlist">
            Compare employers &amp; plan practice
          </Link>
        )}
        <Link className="link" href="/account">
          Account & privacy
        </Link>
      </div>
      <Plan premium={v.premium} book={book} sessions={rows} weak={next} />
      {!v.user && (
        <p>
          Guest sessions are linked to this browser for 30 days. Signing in
          opens a separate history.
        </p>
      )}
      <h2>Assessment progress</h2>
      <div className="cards four hubCards">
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
                    ? gameUrl(s.game)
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
