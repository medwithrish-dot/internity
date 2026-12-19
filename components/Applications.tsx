"use client";
import { useState, useRef } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  ExternalLink,
  Plus,
  BriefcaseBusiness,
  Pencil,
  Trash2,
} from "lucide-react";
import {
  phases,
  goalOf,
  type Notebook,
  type Application,
} from "@/lib/notebook";
import { due, timeline } from "@/lib/planner";
import { useNotebook } from "@/lib/useNotebook";
import { packs } from "@/lib/studio";
const blank: Application = {
  company: "",
  position: "",
  phase: "Shortlist",
  date: "",
  url: "",
  next: "",
};
export default function Applications({
  initial,
  today,
  guest,
}: {
  initial: Notebook;
  today: string;
  guest: boolean;
}) {
  const { book, save, saving, error } = useNotebook(initial);
  const [draft, update] = useState(blank),
    [id, edit] = useState<string | null>(null),
    [filter, select] = useState("All"),
    [query, search] = useState(""),
    [status, note] = useState("");
  const field = useRef<HTMLInputElement>(null);
  const all = timeline(book),
    goal = goalOf(book);
  const shown = all.filter(
    ({ value: x }) =>
      (filter === "All" || x.phase === filter) &&
      (x.company + " " + x.position)
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  function open(key: string, x: Application) {
    note("");
    edit(key);
    update(x);
    requestAnimationFrame(() => field.current?.focus());
  }
  return (
    <main className="wrap workspace stack">
      <div className="row spread">
        <Link href="/dashboard" className="link">
          My dashboard
        </Link>
        <span className="eyebrow">
          {all.filter((r) => r.value.phase !== "Closed").length} active
          applications
        </span>
      </div>
      <div className="row spread">
        <h1>Application tracker</h1>
        <button
          className="btn"
          disabled={id !== null || saving}
          onClick={() => open("", blank)}
        >
          <Plus size={18} />
          Add application
        </button>
      </div>
      <p>
        Pin the next deadline for each role. Dates use UK time. Check the
        employer’s portal for exact closing times.
      </p>
      {guest && (
        <small>
          Guest records are accessible to anyone using this browser for 30 days.{" "}
          <Link href="/signup" className="link">
            Sign up
          </Link>{" "}
          before adding roles to keep them in your own account.
        </small>
      )}
      {id !== null && (
        <form
          className="panel stack"
          onSubmit={async (e) => {
            e.preventDefault();
            if (
              await save("application", id || crypto.randomUUID(), {
                ...draft,
                company: draft.company.trim(),
                position: draft.position.trim(),
                url: draft.url.trim(),
                next: draft.next.trim(),
              })
            ) {
              edit(null);
              note(id ? "Application updated" : "Application saved");
              select("All");
              search("");
            }
          }}
        >
          <h2>{id ? "Edit application" : "New application"}</h2>
          <div className="fields">
            <label>
              Employer
              <input
                ref={field}
                maxLength={80}
                required
                pattern=".*\S.*"
                value={draft.company}
                onChange={(e) => update({ ...draft, company: e.target.value })}
                placeholder="Company name"
              />
            </label>
            <label>
              Role
              <input
                maxLength={100}
                required
                pattern=".*\S.*"
                value={draft.position}
                onChange={(e) => update({ ...draft, position: e.target.value })}
                placeholder="Summer analyst"
              />
            </label>
            <label>
              Stage
              <select
                value={draft.phase}
                onChange={(e) => update({ ...draft, phase: e.target.value })}
              >
                {phases.map((p) => (
                  <option key={p}>{p}</option>
                ))}
              </select>
            </label>
            <label>
              Next date
              <input
                type="date"
                value={draft.date}
                onChange={(e) => update({ ...draft, date: e.target.value })}
              />
            </label>
            <label>
              Next action
              <input
                maxLength={240}
                value={draft.next}
                placeholder="Send CV by 5 pm"
                onChange={(e) => update({ ...draft, next: e.target.value })}
              />
            </label>
            <label>
              Job listing URL
              <input
                type="url"
                pattern="https?://.+"
                title="Use an http or https URL"
                maxLength={450}
                value={draft.url}
                placeholder="https://"
                onChange={(e) => update({ ...draft, url: e.target.value })}
              />
            </label>
          </div>
          <small>
            Use public links only. Leave out private application tokens and
            contact details.
          </small>
          <div className="row">
            <button className="btn" disabled={saving}>
              {id ? "Save changes" : "Save application"}
            </button>
            <button
              type="button"
              disabled={saving}
              className="link"
              onClick={() => edit(null)}
            >
              Cancel
            </button>
          </div>
        </form>
      )}
      {error && (
        <p role="alert" className="error">
          {error}
        </p>
      )}
      {status && (
        <p role="status" className="good">
          {status}
        </p>
      )}
      {all.length ? (
        <>
          <div className="row spread">
            <div className="row filters">
              {["All", ...phases].map((p) => (
                <button
                  key={p}
                  aria-pressed={filter === p}
                  onClick={() => select(p)}
                >
                  {p} ·{" "}
                  {p === "All"
                    ? all.length
                    : all.filter((r) => r.value.phase === p).length}
                </button>
              ))}
            </div>
            <label className="hubSearch">
              <input
                type="search"
                aria-label="Search applications"
                placeholder="Search company or role"
                value={query}
                onChange={(e) => search(e.target.value)}
              />
            </label>
          </div>
          {!shown.length && <p>No applications match your filters.</p>}
          <div className="cards">
            {shown.map(({ value: x, id: key }) => (
              <article className="panel stack" key={key}>
                <div className="row spread">
                  <span className="flag">{x.phase}</span>
                  <span
                    className={
                      "row " +
                      (x.date && x.date <= today && x.phase !== "Closed"
                        ? "bad"
                        : "muted")
                    }
                  >
                    <CalendarDays size={16} />
                    {x.phase === "Closed" ? "Archived" : due(x.date, today)}
                  </span>
                </div>
                <div>
                  <h2>{x.company}</h2>
                  <p>{x.position}</p>
                </div>
                {x.next && <p className="notice">{x.next}</p>}
                <div className="row">
                  {x.phase === "Interview" ? (
                    <Link
                      className="link"
                      href={"/interviews/studio?pack=" + packs[goal.role][0]}
                    >
                      Rehearse interview <ArrowRight size={15} />
                    </Link>
                  ) : x.phase === "Assessment" || x.phase === "Applied" ? (
                    <Link className="link" href="/assessments">
                      Practise assessment <ArrowRight size={15} />
                    </Link>
                  ) : x.phase === "Shortlist" ? (
                    <Link className="link" href="/guides/cv-ats">
                      Check my CV <ArrowRight size={15} />
                    </Link>
                  ) : null}
                  {x.url && (
                    <a
                      className="link"
                      href={x.url}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      Job listing <ExternalLink size={15} />
                    </a>
                  )}
                </div>
                <div className="row spread">
                  <button
                    className="btn alt"
                    disabled={saving || id !== null}
                    onClick={() => {
                      open(key, x);
                      window.scrollTo(0, 0);
                    }}
                  >
                    <Pencil size={16} />
                    Edit
                  </button>
                  <button
                    className="link error"
                    disabled={saving || id !== null}
                    onClick={async () => {
                      if (
                        confirm("Delete this application permanently?") &&
                        (await save("application", key, null))
                      )
                        note("Application deleted");
                    }}
                  >
                    <Trash2 size={16} />
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        </>
      ) : id === null ? (
        <div className="feature codeHero">
          <div>
            <span className="kicker">Your first shortlist</span>
            <h2 style={{ marginBlock: 15 }}>
              Found a role that caught your eye?
            </h2>
            <p>
              Save the link and a deadline. As you move through the process,
              you’ll find practice for each stage here.
            </p>
            <button className="btn" onClick={() => open("", blank)}>
              Start a shortlist <ArrowRight size={16} />
            </button>
          </div>
          <BriefcaseBusiness className="micArt" size={156} strokeWidth={1.1} />
        </div>
      ) : null}
    </main>
  );
}
