"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { projects } from "@/lib/projects";
import { rows, type Notebook } from "@/lib/notebook";
import { useNotebook } from "@/lib/useNotebook";
import { format } from "@/lib/types";
export default function ProjectDesk({
  project: p,
  initial,
}: {
  project: (typeof projects)[number];
  initial: Notebook;
}) {
  const { book, save, saving, error } = useNotebook(initial);
  const prior = rows(book, "project").find((x) => x.id === p.slug)?.value;
  const [tasks, check] = useState(prior?.tasks ?? []),
    [pitch, write] = useState(prior?.pitch ?? ""),
    [deadline, start] = useState(0),
    [seconds, tick] = useState(120);
  const draft = { tasks, pitch };
  const same =
    prior &&
    prior.pitch === pitch &&
    JSON.stringify(prior.tasks) === JSON.stringify(tasks);
  useEffect(() => {
    if (!deadline) return;
    const id = setInterval(() => {
      const n = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      tick(n);
      if (!n) clearInterval(id);
    }, 200);
    return () => clearInterval(id);
  }, [deadline]);
  const data = JSON.stringify(p.data, null, 2);
  return (
    <main className="wrap workspace stack">
      <Link className="link" href="/coding/hackathons">
        ← All briefs
      </Link>
      <h1>{p.title}</h1>
      <p>{p.brief}</p>
      <div className="grid2">
        <div className="panel stack">
          <h3>Your first working version</h3>
          <p>{p.scope}</p>
          <pre className="snippet">{data}</pre>
          <a
            className="link"
            href={
              "data:application/json;charset=utf-8," + encodeURIComponent(data)
            }
            download={p.slug + ".json"}
          >
            Download sample data
          </a>
          <Link className="btn alt" href={"/coding/challenges/" + p.drill}>
            Practise the core logic
          </Link>
          <div className="notice">
            <b>Technical follow-up</b>
            <p>{p.stretch}</p>
          </div>
        </div>
        <div className="panel stack">
          <h3>
            Build checklist · {tasks.length}/{p.tasks.length}
          </h3>
          {p.tasks.map((t, i) => (
            <label key={t}>
              <input
                type="checkbox"
                checked={tasks.includes(i)}
                onChange={(e) =>
                  check(
                    e.target.checked
                      ? [...tasks, i]
                      : tasks.filter((j) => i !== j),
                  )
                }
              />
              {t}
            </label>
          ))}
          <label>
            Your demo pitch
            <textarea
              rows={5}
              maxLength={1500}
              placeholder="Who has the problem? Show one journey. What did you build, and what would you change?"
              value={pitch}
              onChange={(e) => write(e.target.value)}
            />
          </label>
          <small>
            Saving stores the pitch and checklist privately. Avoid personal
            details.
          </small>
          <div className="row spread">
            <button
              className="btn"
              disabled={saving || same}
              onClick={() => save("project", p.slug, draft)}
            >
              {same ? "Saved" : saving ? "Saving…" : "Save progress"}
            </button>
            <button
              className="link"
              onClick={() => {
                tick(120);
                start(deadline ? 0 : Date.now() + 120000);
              }}
            >
              {deadline
                ? format(seconds) + " · Reset"
                : "Time my pitch · 2 min"}
            </button>
          </div>
          {prior && (
            <button
              className="link error"
              onClick={async () => {
                if (
                  confirm("Delete the saved project?") &&
                  (await save("project", p.slug, null))
                ) {
                  check([]);
                  write("");
                }
              }}
            >
              Delete saved project
            </button>
          )}
          {error && <p role="alert">{error}</p>}
        </div>
      </div>
    </main>
  );
}
