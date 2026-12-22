"use client";
import { useState } from "react";
import { levels, describeGrid, type Question as Q } from "@/lib/types";
import { current, reviewSlug, type Revision } from "@/lib/revisions";
import { post } from "@/lib/post";
import type { evidence } from "@/lib/evidence";
import Question from "./Question";
import Exhibits from "./Exhibits";
export default function ReleaseReview({
  items,
  rows,
  stats,
}: {
  items: Revision["item"][];
  rows: Revision[];
  stats: ReturnType<typeof evidence> | null;
}) {
  const [filter, search] = useState(""),
    [selected, choose] = useState<string[]>([]),
    [level, setLevel] = useState(-1),
    [reason, write] = useState(""),
    [busy, wait] = useState(false),
    [notice, notify] = useState(""),
    [minimum, threshold] = useState(25),
    [stage, show] = useState("Pending");
  const live = current(rows);
  const latest = (slug: string) =>
    rows.find((r) => r.slug === slug)?.revision ?? 0;
  const original = (q: Revision["item"]) => "text" in q && !q.ratingReason;
  const state = (q: Revision["item"]) =>
    live.get(reviewSlug(q))?.status === "published"
      ? "Approved"
      : original(q)
        ? "Built in"
        : "Pending";
  const list = items.filter(
    (x) =>
      (stage === "All" || stage === state(x)) &&
      ("text" in x
        ? [x.text, x.skill, x.collection, x.id]
        : [x.title, x.field, x.prompt]
      )
        .join(" ")
        .toLowerCase()
        .includes(filter.toLowerCase()),
  );
  const chosen = items.filter((x) => selected.includes(reviewSlug(x)));
  async function submit(status: Revision["status"], restore?: Revision) {
    wait(true);
    try {
      const changes = (restore ? [restore.slug] : selected).map((slug) => ({
        slug,
        revision: latest(slug) + 1,
        restore: restore?.revision,
      }));
      await post({ changes, level, source: reason, status }, "/api/content");
      location.reload();
    } catch (e) {
      notify((e as Error).message);
      wait(false);
    }
  }
  function details(q: Q) {
    return (
      <>
        <Question q={q} />
        {q.exhibits && <Exhibits tables={q.exhibits} cells={q.cells} />}
        {q.grid && (
          <ol>
            {q.grid.clues.map((c, i) => (
              <li key={i}>{c}</li>
            ))}
          </ol>
        )}
        <p>{q.choices?.join(" · ")}</p>
        <b>
          {q.grid ? describeGrid(q.grid, q.key) : q.key} {q.unit}
        </b>
        <p>{q.why}</p>
        <small>{q.ratingReason}</small>
      </>
    );
  }
  return (
    <section className="panel stack">
      <h2>Review and release</h2>
      <p>
        Independent practice drafts. Check each question, answer and source
        before release. Withdrawing a built-in override restores the original
        level.
      </p>
      <div className="fields">
        <label>
          Find material
          <input
            type="search"
            value={filter}
            onChange={(e) => search(e.target.value)}
          />
        </label>
        <label>
          Status
          <select value={stage} onChange={(e) => show(e.target.value)}>
            {["Pending", "Approved", "Built in", "All"].map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        </label>
      </div>
      <small>
        Showing {Math.min(100, list.length)} of {list.length}. Refine the search
        to narrow the results.
      </small>
      {list.slice(0, 100).map((base) => {
        const slug = reviewSlug(base),
          item =
            live.get(slug)?.status === "published"
              ? live.get(slug)!.item
              : base;
        const selectedHere = selected.includes(slug);
        return (
          <div key={slug}>
            <label>
              <input
                type="checkbox"
                checked={selectedHere}
                disabled={!selectedHere && selected.length >= 100}
                onChange={() =>
                  choose(
                    selectedHere
                      ? selected.filter((s) => s !== slug)
                      : [...selected, slug],
                  )
                }
              />
              {levels[item.level]} · {"text" in item ? item.skill : item.field}{" "}
              · {state(base)}
            </label>
            <details>
              <summary>{"text" in item ? item.text : item.title}</summary>
              {"text" in item ? (
                details(item)
              ) : (
                <>
                  <p>
                    {item.body} {item.more}
                  </p>
                  <b>{item.prompt}</b>
                  <p>{item.answer}</p>
                  <p>{item.probe}</p>
                </>
              )}
              {stats
                ?.filter(
                  (s) => s.id === item.id.replace(/^(v[12]-\d+)-\d+$/, "$1"),
                )
                .map((s) => {
                  const accuracy = s.learners
                    ? Math.round((100 * s.first) / s.learners)
                    : null;
                  return (
                    <p key={s.key}>
                      v{s.version} · {s.mode} ·{" "}
                      {s.assisted ? "assisted" : "independent"} · {s.attempts}{" "}
                      attempts · {s.learners} learners · {accuracy ?? "—"}%
                      first correct · {s.skips} skipped (
                      {Math.round((100 * s.skips) / (s.attempts + s.skips))}%){" "}
                      {s.common &&
                        " · Most frequent miss " + s.common.join(" × ")}{" "}
                      ·{" "}
                      {s.learners < minimum
                        ? "Sparse evidence"
                        : accuracy !== null && accuracy > 85
                          ? "Consider an easier label"
                          : accuracy !== null && accuracy < 35
                            ? "Check wording and level"
                            : "Review against rubric"}
                    </p>
                  );
                })}
              {rows
                .filter((r) => r.slug === slug)
                .map((r) => (
                  <div className="row" key={r.revision}>
                    v{r.revision} · {r.status} · {levels[r.item.level]} ·{" "}
                    {r.source}
                    <button
                      disabled={!reason.trim() || busy}
                      className="link"
                      onClick={() => submit("published", r)}
                    >
                      Republish v{r.revision}
                    </button>
                  </div>
                ))}
            </details>
          </div>
        );
      })}
      <label>
        Minimum first attempts for a review suggestion
        <input
          type="number"
          min={1}
          value={minimum}
          onChange={(e) => threshold(Math.max(1, +e.target.value))}
        />
      </label>
      <small>
        {stats
          ? "Recent 500 sessions at most. No item timer was recorded."
          : "Session evidence unavailable."}
      </small>
      <label>
        Difficulty for selected material
        <select value={level} onChange={(e) => setLevel(+e.target.value)}>
          <option value={-1}>Keep current</option>
          {levels.map((v, i) => (
            <option value={i} key={v}>
              {v}
            </option>
          ))}
        </select>
      </label>
      <label>
        Review source and reason
        <input
          maxLength={400}
          value={reason}
          onChange={(e) => write(e.target.value)}
        />
      </label>
      <b>Preview · {selected.length} selected</b>
      {chosen.map((c) => {
        const slug = reviewSlug(c);
        return (
          <small key={slug}>
            {slug} · v{latest(slug) + 1} ·{" "}
            {levels[live.get(slug)?.item.level ?? c.level]} →{" "}
            {levels[level] || "unchanged"}
          </small>
        );
      })}
      <div className="row">
        <button className="link" onClick={() => choose([])}>
          Clear selection
        </button>
        {(["published", "withdrawn"] as const).map((status) => (
          <button
            key={status}
            className="btn alt"
            disabled={!reason.trim() || !selected.length || busy}
            onClick={() => submit(status)}
          >
            {status === "published" ? "Approve and publish" : "Withdraw"}
          </button>
        ))}
      </div>
      <p role="status">{notice}</p>
    </section>
  );
}
