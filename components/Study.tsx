"use client";
import { useEffect, useRef, useState } from "react";
import { BookOpen, X } from "lucide-react";
import type { Concept } from "@/lib/concepts";
import { compound, fit, lookup, perpetuity, trace } from "@/lib/study";

function Model({ id }: { id: string }) {
  const [tax, change] = useState(20),
    [sales, edit] = useState(213),
    [years, setYears] = useState(4),
    [wacc, rate] = useState(10);
  const round = (v: number) => +v.toFixed(2);
  function control(
    label: string,
    v: number,
    set: (n: number) => void,
    min: number,
    max: number,
    initial: number,
  ) {
    return (
      <div className="stack">
        <label>
          {label} · {v}
          <input
            type="range"
            min={min}
            max={max}
            value={v}
            onChange={(e) => set(+e.target.value)}
          />
        </label>
        <button className="link" onClick={() => set(initial)}>
          Reset
        </button>
      </div>
    );
  }
  if (id === "statements") {
    const t = trace(tax);
    return (
      <div className="notice stack">
        {control("Tax rate (%)", tax, change, 0, 50, 20)}
        <output>
          On £10 extra depreciation, tax falls £{t.relief}. Profit changes by £
          {t.income}. Add back £10 and cash rises £{t.cash}. Assets change by £
          {t.assets} after the £10 equipment reduction, matching retained
          earnings.
        </output>
      </div>
    );
  }
  if (id === "regression" || id === "r2") {
    const x = [10, 20, 30, 40, 50],
      y = [118, 155.5, sales, 235.5, 278],
      m = fit(x, y)!;
    const px = (v: number) => v * 6,
      py = (v: number) => 308 - v;
    return (
      <div className="notice stack">
        {control("Sales at 30 visitors (£)", sales, edit, 150, 250, 213)}
        <svg
          viewBox="0 0 335 224"
          role="img"
          aria-label="Daily sales against visitors. Blue least squares line and orange residual at 30 visitors. Exact figures below."
        >
          <path stroke="#8ca1bd" fill="none" d="M36 12V201H321" />
          <path
            stroke="#254be1"
            strokeWidth={2}
            d={`M60 ${py(m.predicted[0])} L300 ${py(m.predicted[4])}`}
          />
          <path
            stroke="#cc5200"
            strokeWidth={3}
            d={`M180 ${py(sales)} V${py(m.predicted[2])}`}
          />
          {[120, 200, 280].map((v) => (
            <text fontSize="11" x="2" y={py(v)} key={v}>
              £{v}
            </text>
          ))}
          {x.map((v, i) => (
            <g key={v}>
              <circle cx={px(v)} cy={py(y[i])} r="4" fill="#132d5a" />
              <text fontSize="11" x={px(v) - 6} y="217">
                {v}
              </text>
            </g>
          ))}
        </svg>
        <output>
          Fitted sales = £{round(m.intercept)} + £{round(m.slope)} × visitors.
          At 30 visitors the fit is £{round(m.predicted[2])} and the residual is
          £{round(m.residuals[2])}. R² = {m.r2?.toFixed(4) ?? "undefined"}.
        </output>
        <details>
          <summary>View observations</summary>
          <table>
            <tbody>
              <tr>
                <th>Visitors</th>
                <th>Sales (£)</th>
                <th>Fit (£)</th>
              </tr>
              {x.map((v, i) => (
                <tr key={v}>
                  <td>{v}</td>
                  <td>{y[i]}</td>
                  <td>{round(m.predicted[i])}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </details>
      </div>
    );
  }
  if (id === "irr" || id === "lbo")
    return (
      <div className="notice stack">
        {control("Years to double", years, setYears, 1, 12, 4)}
        <output>
          £100 to £200 without distributions · 2× capital,{" "}
          {round(compound(100, 200, years)!)}% annually. Rule of 72 estimate ·{" "}
          {round(72 / years)}%.
        </output>
      </div>
    );
  if (id === "dcf") {
    const v = perpetuity(5, wacc, 3);
    return (
      <div className="notice stack">
        {control("WACC (%)", wacc, rate, 1, 18, 10)}
        <output>
          {v
            ? "With £5m next year growing at 3% forever, value today is £" +
              round(v) +
              "m."
            : "No finite value here. WACC must exceed 3% growth."}
        </output>
      </div>
    );
  }
  return null;
}
const storageKey = "internity:study:v1";
type Notes = Record<string, { saved: boolean; due: number }>;
function loadNotes(): Notes {
  try {
    return JSON.parse(localStorage.getItem(storageKey) || "{}") ?? {};
  } catch {
    return {};
  }
}
function Card({
  c,
  go,
  cards,
}: {
  c: Concept;
  go: (s: string) => void;
  cards: Concept[];
}) {
  const [saved, mark] = useState(() => !!loadNotes()[c.id]?.saved),
    [notice, say] = useState("");
  function remember(keep: boolean, due?: number) {
    const notes = loadNotes();
    notes[c.id] = { saved: keep, due: due ?? notes[c.id]?.due ?? 0 };
    try {
      localStorage.setItem(storageKey, JSON.stringify(notes));
      mark(keep);
      say(
        due
          ? "Scheduled in this browser."
          : keep
            ? "Saved in this browser."
            : "Removed from saved cards.",
      );
    } catch {
      say("Browser storage is unavailable.");
    }
  }
  const harder = cards.find(
    (x) =>
      x.level > c.level &&
      (x.links.includes(c.id) || c.links.includes(x.id) || x.field === c.field),
  );
  return (
    <div className="stack">
      <small className="eyebrow">{c.field}</small>
      <h2 id={"study-" + c.id}>{c.title}</h2>
      <p>{c.body}</p>
      <div className="row">
        {c.links
          .map((id) => cards.find((x) => x.id === id))
          .map(
            (card) =>
              card && (
                <button
                  className="link"
                  key={card.id}
                  onClick={() => go(card.id)}
                >
                  {card.title} →
                </button>
              ),
          )}
      </div>
      <details>
        <summary>Go deeper</summary>
        <p>{c.more}</p>
        <Model id={c.id} />
      </details>
      <details>
        <summary>Recall · explain {c.title} aloud</summary>
        <p>{c.body.split(". ")[0]}</p>
        <p>{c.more}</p>
      </details>
      <details>
        <summary>Try one</summary>
        <p>{c.prompt}</p>
        <textarea
          placeholder="Work through your answer"
          aria-label="Practice answer"
          rows={3}
        />
        <details>
          <summary>Compare your reasoning</summary>
          <p>{c.answer}</p>
          <p>{c.probe}</p>
          <div className="row">
            <button
              className="link"
              onClick={() => remember(saved, Date.now() + 86400000)}
            >
              Review tomorrow
            </button>
            <button
              className="link"
              onClick={() => remember(saved, Date.now() + 604800000)}
            >
              Got it · revisit in a week
            </button>
          </div>
        </details>
      </details>
      <div className="row">
        <button className="btn alt" onClick={() => remember(!saved)}>
          {saved ? "Unsave" : "Save for later"}
        </button>
        {harder && (
          <button className="link" onClick={() => go(harder.id)}>
            Try a harder one
          </button>
        )}
      </div>
      <a
        className="link"
        target="_blank"
        rel="noreferrer"
        href={"/interviews/studio?q=oral-" + c.id}
      >
        Ask me in an interview ↗
      </a>
      <a
        className="link"
        target="_blank"
        rel="noreferrer"
        href={"/learn?term=" + c.id}
      >
        Open in Learn ↗
      </a>
      <small role="status">{notice}</small>
    </div>
  );
}
export function Study({
  id,
  cards,
  onOpen,
  label = "What does this mean?",
  auto = false,
}: {
  id: string;
  cards: Concept[];
  onOpen?: () => void;
  label?: string;
  auto?: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null),
    [stack, set] = useState([id]),
    [open, show] = useState(false);
  useEffect(() => {
    if (auto) {
      dialog.current?.showModal();
      const t = setTimeout(() => show(true), 0);
      return () => clearTimeout(t);
    }
  }, [auto]);
  const card = cards.find((c) => c.id === stack.at(-1));
  if (!card) return null;
  function move(next: string[]) {
    set(next);
    dialog.current?.scrollTo(0, 0);
    dialog.current?.focus();
  }
  return (
    <>
      <button
        type="button"
        className="link"
        onClick={() => {
          set([id]);
          show(true);
          dialog.current?.showModal();
          onOpen?.();
        }}
      >
        <BookOpen size={16} />
        {label}
      </button>
      <dialog
        className="studySheet"
        ref={dialog}
        aria-label={card.title}
        onClose={() => show(false)}
      >
        <div className="row spread">
          {stack.length > 1 ? (
            <button className="link" onClick={() => move(stack.slice(0, -1))}>
              ← Back
            </button>
          ) : (
            <b>Learn the basics</b>
          )}
          <button
            type="button"
            aria-label="Close explanation"
            className="btn alt"
            onClick={() => dialog.current?.close()}
          >
            <X size={18} />
          </button>
        </div>
        {open && (
          <Card
            key={card.id}
            c={card}
            cards={cards}
            go={(next) => move([...stack.slice(-5), next])}
          />
        )}
      </dialog>
    </>
  );
}
function Flashcards({ cards }: { cards: Concept[] }) {
  const [index, step] = useState(0),
    [side, flip] = useState(false),
    [status, say] = useState("");
  const question = index % 2 === 1,
    c = cards[Math.floor(index / 2)];
  function record(days: number) {
    const notes = loadNotes();
    notes[c.id] = {
      saved: notes[c.id]?.saved || false,
      due: Date.now() + days * 86400000,
    };
    try {
      localStorage.setItem(storageKey, JSON.stringify(notes));
      say("Review " + c.title + (days === 1 ? " tomorrow." : " in a week."));
    } catch {
      say("Storage unavailable.");
    }
    step((index + 1) % (cards.length * 2));
    flip(false);
  }
  return (
    <details className="notice">
      <summary>Flashcards · {cards.length * 2} prompts</summary>
      <div className="stack">
        <small>
          {index + 1} / {cards.length * 2} ·{" "}
          {question ? "Application" : "Recall"}
        </small>
        <b>
          {question
            ? c.prompt
            : "How would you explain " + c.title + " to a first-year student?"}
        </b>
        {side ? (
          <>
            <p>{question ? c.answer : c.body}</p>
            <div className="row">
              <button className="link" onClick={() => record(1)}>
                Review tomorrow
              </button>
              <button className="link" onClick={() => record(7)}>
                Got it
              </button>
            </div>
          </>
        ) : (
          <button className="btn alt" onClick={() => flip(true)}>
            Reveal answer
          </button>
        )}
        <small aria-live="polite">{status}</small>
      </div>
    </details>
  );
}
export default function Glossary({
  cards,
  term,
}: {
  cards: Concept[];
  term: string;
}) {
  const [query, search] = useState(term),
    [limit, more] = useState(12),
    [filter, change] = useState("All"),
    [notes, update] = useState<Notes>({});
  const results = lookup(cards, query).filter(
    (c) =>
      filter === "All" ||
      (filter === "Saved"
        ? notes[c.id]?.saved
        : notes[c.id]?.due && notes[c.id].due <= 0),
  );
  if (!cards.length) return null;
  return (
    <section className="panel stack" id="basics">
      <h2>Learn the basics</h2>
      <label>
        Find a finance or maths term
        <input
          type="search"
          placeholder="Try EBITDA, IRR or R squared"
          value={query}
          onChange={(e) => {
            search(e.target.value);
            more(12);
          }}
        />
      </label>
      <div className="row">
        {["All", "Saved", "Due for review"].map((f) => (
          <button
            className="link"
            aria-pressed={filter === f}
            key={f}
            onClick={() => {
              const n = loadNotes();
              for (const x of Object.values(n))
                x.due = x.due ? x.due - Date.now() : Infinity;
              update(n);
              change(f);
            }}
          >
            {f}
          </button>
        ))}
      </div>
      {query.trim().toLowerCase() === "ebidta" && (
        <small>Suggested spelling · EBITDA</small>
      )}
      <div className="row">
        {results.slice(0, limit).map((c) => (
          <Study
            key={c.id}
            auto={term === c.id}
            id={c.id}
            cards={cards}
            label={c.title}
          />
        ))}
      </div>
      {results.length > limit && (
        <button className="link" onClick={() => more(limit + 20)}>
          More terms · {results.length - limit} remaining
        </button>
      )}
      {results.length > 0 && (
        <Flashcards key={results.map((c) => c.id).join("|")} cards={results} />
      )}
      {!results.length && <small>No cards match this view.</small>}
    </section>
  );
}
