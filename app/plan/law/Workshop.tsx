"use client";
import { useState, useEffect } from "react";
import { markStep } from "@/lib/planProgress";
import type { Brief } from "@/lib/lawBriefs";
import s from "./law.module.css";
type Draft = {
  text: string;
  budget?: string;
  unit?: "words" | "characters";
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
  career,
  company,
  briefs,
  start,
  storageKey,
}: {
  career: string;
  company: string;
  briefs: Brief[];
  start: string;
  storageKey: string;
}) {
  const [id, pick] = useState(start);
  const [drafts, setDrafts] = useState<Book>({});
  const [storage, setStorage] = useState<
    "loading" | "browser" | "tab" | "memory"
  >("loading");
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        const persistent = localStorage.getItem(storageKey);
        const legacy =
          persistent === null ? sessionStorage.getItem(storageKey) : null;
        const saved = JSON.parse(persistent || legacy || "{}");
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
        setStorage(legacy ? "tab" : "browser");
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
      const latest = JSON.parse(
        localStorage.getItem(storageKey) ||
          sessionStorage.getItem(storageKey) ||
          "{}",
      );
      latest[id] = next[id];
      localStorage.setItem(storageKey, JSON.stringify(latest));
      setStorage("browser");
      try {
        sessionStorage.removeItem(storageKey);
      } catch {
        /* Old tab storage may be blocked. */
      }
    } catch {
      setStorage("memory");
    }
  }
  const unit = b.custom ? (d.unit ?? "words") : (b.unit ?? "words");
  const limit = b.custom && Number(d.budget) > 0 ? Number(d.budget) : b.limit;
  const count = unit === "words" ? words(d.text) : d.text.length;
  const customLimit = b.custom && Number(d.budget) > 0;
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
                  {drafts[t.id]?.original
                    ? " ✓"
                    : drafts[t.id]?.text
                      ? " · Draft"
                      : ""}
                </option>
              ))}
          </optgroup>
        ))}
      </select>
      <div key={id} className="stack">
        <div className="row spread">
          <span className="eyebrow">
            {b.published
              ? "Published limit"
              : customLimit
                ? "Your limit"
                : "Practice target"}{" "}
            · {limit.toLocaleString("en-GB")} {unit}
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
        {b.custom && (
          <div className={s.settings}>
            <label>
              Limit on your form
              <input
                type="number"
                min="1"
                step="1"
                placeholder="850"
                value={d.budget ?? ""}
                onChange={(e) =>
                  update({
                    budget: e.target.value.replace(/[^0-9]/g, "").slice(0, 6),
                  })
                }
              />
            </label>
            <label>
              Count by
              <select
                value={unit}
                onChange={(e) =>
                  update({
                    unit: e.target.value === "words" ? "words" : "characters",
                  })
                }
              >
                <option value="words">Words</option>
                <option value="characters">Characters</option>
              </select>
            </label>
          </div>
        )}
        {unit === "characters" && (
          <small>
            Includes spaces and line breaks. Check the final count in the
            portal.
          </small>
        )}
        {b.outline && (
          <details className={s.help}>
            <summary>Plan your answer · suggested word split</summary>
            {b.outline.map(([part, n]) => (
              <p key={part}>
                {part} · <b>{n} words</b>
              </p>
            ))}
          </details>
        )}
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
          <strong className={count > limit ? s.over : ""}>
            {count} / {limit} {unit}
            {count > limit && " · Cut " + (count - limit)}
          </strong>
        </div>
        <textarea
          id="law-text"
          rows={unit === "words" && limit >= 600 ? 18 : 9}
          disabled={storage === "loading"}
          value={d.text}
          onChange={(e) => update({ text: e.target.value, checks: [] })}
          placeholder="Write your own answer here. Leave out confidential details."
        />
        <small>
          {storage === "loading"
            ? "Loading drafts…"
            : storage === "browser"
              ? d.text || d.reply
                ? "Autosaved in this browser. Clear this exercise before leaving a shared device."
                : "Answers autosave in this browser, even after you close the tab. Avoid confidential details."
              : storage === "tab"
                ? "Draft restored from this tab. Your next edit will save it in this browser."
                : "Autosave unavailable. Copy your work before leaving."}
        </small>
        {d.text.trim() && (
          <button
            className="link"
            onClick={() => {
              const url = URL.createObjectURL(
                new Blob([d.text], { type: "text/plain;charset=utf-8" }),
              );
              const link = document.createElement("a");
              link.href = url;
              link.download = "Internity-" + b.id + ".txt";
              link.click();
              setTimeout(() => URL.revokeObjectURL(url), 1000);
            }}
          >
            Download draft
          </button>
        )}
        {!d.original ? (
          <button
            className="btn"
            disabled={!d.text.trim()}
            onClick={() => {
              update({ original: d.text, end: undefined });
              markStep(career, company, "writing");
            }}
          >
            Review my draft
          </button>
        ) : (
          <>
            <section className={s.review}>
              <h3>Self-review</h3>
              {b.checks.length === 5 && (
                <p>
                  Mark each point you can support with a sentence from your
                  draft. Award two marks per point. This is a practice rubric.
                </p>
              )}
              <p>
                {count > limit
                  ? "Tighten your opening and remove repeated examples."
                  : count
                    ? "Check each point against your answer."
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
                  {b.checks.length === 5 && count > 0
                    ? " · " +
                      2 * (d.checks?.filter(Boolean).length ?? 0) +
                      "/10"
                    : ""}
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
                  budget: undefined,
                  unit: undefined,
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
