"use client";
import { useState, useEffect } from "react";
import type { Brief } from "@/lib/lawBriefs";
import s from "./law.module.css";
type Draft = {
  text: string;
  original?: string;
  checks?: boolean[];
  reply?: string;
  end?: number;
};
type Book = Record<string, Draft>;
const words = (text: string) =>
  text.trim() ? text.trim().split(/\s+/u).length : 0;
function Clock({ end }: { end: number }) {
  const [left, set] = useState<number>();
  useEffect(() => {
    const tick = () => set(Math.max(0, Math.ceil((end - Date.now()) / 1000)));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [end]);
  return left === undefined ? null : left === 0 ? (
    <strong role="status">Time’s up. Your draft is still editable.</strong>
  ) : (
    <strong role="timer">
      {Math.floor(left / 60)}:{String(left % 60).padStart(2, "0")} left
    </strong>
  );
}
export default function Workshop({
  briefs,
  start,
  storageKey,
}: {
  briefs: Brief[];
  start: string;
  storageKey: string;
}) {
  const [id, pick] = useState(start);
  const [drafts, setDrafts] = useState<Book>({});
  const [storage, setStorage] = useState<"loading" | "tab" | "memory">(
    "loading",
  );
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        const saved = JSON.parse(sessionStorage.getItem(storageKey) || "{}");
        const book: Book = {};
        for (const b of briefs) {
          const d = saved?.[b.id];
          if (
            typeof d?.text === "string" &&
            typeof (d.reply ?? "") === "string" &&
            typeof (d.original ?? "") === "string" &&
            Array.isArray(d.checks ?? [])
          )
            book[b.id] = d;
        }
        setDrafts(book);
        setStorage("tab");
      } catch {
        setStorage("memory");
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [storageKey, briefs]);
  const b = briefs.find((item) => item.id === id) ?? briefs[0];
  const d: Draft = drafts[id] ?? { text: "" };
  function update(changes: Partial<Draft>) {
    const next = { ...drafts, [id]: { ...d, ...changes } };
    setDrafts(next);
    try {
      sessionStorage.setItem(storageKey, JSON.stringify(next));
      setStorage("tab");
    } catch {
      setStorage("memory");
    }
  }
  const count = words(d.text);
  const reviewed = briefs.filter((q) => drafts[q.id]?.original).length;
  return (
    <section className={"panel stack " + s.work}>
      <div className="row spread">
        <label htmlFor="law-task">Choose an exercise</label>
        <small>
          {reviewed} of {briefs.length} drafts reviewed
        </small>
      </div>
      <select id="law-task" value={id} onChange={(e) => pick(e.target.value)}>
        {Array.from(new Set(briefs.map((t) => t.group))).map((g) => (
          <optgroup key={g} label={g}>
            {briefs
              .filter((t) => t.group === g)
              .map((t) => (
                <option key={t.id} value={t.id}>
                  {t.title}
                  {drafts[t.id]?.original ? " ✓" : ""}
                </option>
              ))}
          </optgroup>
        ))}
      </select>
      <div key={id} className="stack">
        <div className="row spread">
          <span className="eyebrow">
            {b.group} · {b.limit} words max
          </span>
          <div className="row">
            {d.end && <Clock end={d.end} />}
            <button
              className="link"
              disabled={storage === "loading"}
              onClick={() =>
                update({
                  end: d.end ? undefined : Date.now() + b.minutes * 60000,
                })
              }
            >
              {d.end ? "Remove timer" : "Start " + b.minutes + " min timer"}
            </button>
          </div>
        </div>
        <h2>{b.title}</h2>
        <p>{b.prompt}</p>
        {b.evidence && (
          <section className={s.bundle}>
            <h3>Case papers</h3>
            {b.evidence.map(([title, copy]) => (
              <article key={title}>
                <b>{title}</b>
                <p>{copy}</p>
              </article>
            ))}
          </section>
        )}
        <div className="row spread">
          <label htmlFor="law-text">Your answer</label>
          <strong className={count > b.limit ? s.over : ""}>
            {count} / {b.limit} words
            {count > b.limit && " · Cut " + (count - b.limit)}
          </strong>
        </div>
        <textarea
          id="law-text"
          rows={9}
          disabled={storage === "loading"}
          value={d.text}
          onChange={(e) => update({ text: e.target.value, checks: [] })}
          placeholder="Write your own answer here. Leave out confidential details."
        />
        <small>
          {storage === "tab"
            ? "Drafts stay in this tab. Copy any work you want to keep before closing it."
            : storage === "loading"
              ? "Loading drafts…"
              : "Tab storage unavailable. Copy your work before leaving."}
        </small>
        {!d.original ? (
          <button
            className="btn"
            disabled={!count}
            onClick={() => update({ original: d.text, end: undefined })}
          >
            Review my draft
          </button>
        ) : (
          <>
            <section className={s.review}>
              <h3>Self-review</h3>
              <p>
                {count > b.limit
                  ? "Tighten your opening and remove repeated examples."
                  : count
                    ? "Within the limit. Check each point against your answer."
                    : "Add a revised answer above."}
              </p>
              {b.checks.map((point, i) => (
                <label key={point}>
                  <input
                    type="checkbox"
                    checked={!!d.checks?.[i]}
                    disabled={!count}
                    onChange={(e) =>
                      update({
                        checks: b.checks.map((_, n) =>
                          n === i ? e.target.checked : !!d.checks?.[n],
                        ),
                      })
                    }
                  />
                  {point}
                </label>
              ))}
              <p>
                <strong>
                  {d.checks?.filter(Boolean).length ?? 0} of {b.checks.length}{" "}
                  covered
                </strong>
              </p>
              <details>
                <summary>Compare with a worked approach</summary>
                <p>{b.example}</p>
              </details>
              <details>
                <summary>First draft · {words(d.original)} words</summary>
                <p className={s.draft}>{d.original}</p>
              </details>
            </section>
            <div className="stack">
              <h3>Partner follow-up</h3>
              <label htmlFor="defence">{b.challenge}</label>
              <textarea
                id="defence"
                rows={4}
                value={d.reply ?? ""}
                onChange={(e) => update({ reply: e.target.value })}
                placeholder="Say your answer aloud first, then note what you would change."
              />
            </div>
          </>
        )}
        {drafts[id] && (
          <button
            className="link"
            onClick={() => {
              if (
                window.confirm("Clear this exercise’s drafts, timer and notes?")
              )
                update({
                  text: "",
                  original: undefined,
                  reply: "",
                  checks: [],
                  end: undefined,
                });
            }}
          >
            Clear this exercise
          </button>
        )}
      </div>
    </section>
  );
}
