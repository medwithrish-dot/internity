"use client";
import Link from "next/link";
import { rows, type Notebook } from "@/lib/notebook";
import { useNotebook } from "@/lib/useNotebook";
import { byId, topics } from "@/lib/studio";
import { format } from "@/lib/types";
export default function Recaps({ initial }: { initial: Notebook }) {
  const { book, save, error, saving } = useNotebook(initial),
    history = rows(book, "interview");
  const all = history.flatMap((r) => r.value.answered.map((id) => byId(id)));
  return (
    <main className="wrap workspace stack">
      <div className="interviewIntro">
        <h1>Interview reports</h1>
        <p>
          Saved summaries show what you practised. Answers, AI comments and
          recordings stay out of these reports.
        </p>
      </div>
      <div className="studioGrid interviewReports">
        <div className="stack">
          {!history.length && (
            <div className="panel stack historyStart">
              <h3>Save your first interview</h3>
              <p>
                Choose Save summary after the last question to keep a record
                here.
              </p>
              <Link className="btn" href="/interviews/studio">
                Set up a mock
              </Link>
            </div>
          )}
          {history.map(({ value: r, id, updated }) => (
            <article key={id} className="panel stack">
              <div className="row spread">
                <h3>{r.topic}</h3>
                <small>{new Date(updated).toLocaleDateString("en-GB")}</small>
              </div>
              <p>
                {r.answered.length} answered · {r.skipped} skipped ·{" "}
                {format(r.seconds)} elapsed · {r.words} words
              </p>
              <small>
                {r.checks} self-check{r.checks === 1 ? "" : "s"} ticked ·{" "}
                {r.reviewed} AI review{r.reviewed === 1 ? "" : "s"}
              </small>
              {r.answered.length > 0 && (
                <details>
                  <summary>Practise these questions again</summary>
                  {r.answered.map((k) => (
                    <Link
                      key={k}
                      className="hubRow"
                      href={"/interviews/studio?q=" + k}
                    >
                      <b>{byId(k)?.prompt ?? "Prompt retired"}</b>
                    </Link>
                  ))}
                </details>
              )}
              <button
                disabled={saving}
                className="link error"
                onClick={() => {
                  if (confirm("Permanently delete this summary?"))
                    void save("interview", id, null);
                }}
              >
                Delete summary
              </button>
            </article>
          ))}
          {error && <p role="alert">{error}</p>}
        </div>
        <section className="panel stack" style={{ alignSelf: "start" }}>
          <h3>Practise by topic</h3>
          <small>Counts include repeat answers from saved sessions.</small>
          {topics.map((t) => (
            <Link
              className="row spread topicReview"
              href={"/interviews/questions?topic=" + t}
              key={t}
            >
              {t}
              <strong>
                {all.filter((q) => q?.topic === t).length} answered
              </strong>
            </Link>
          ))}
          <Link className="btn alt" href="/interviews/questions">
            Find your next question
          </Link>
        </section>
      </div>
    </main>
  );
}
