"use client";
import type { Concept } from "@/lib/concepts";
import { technical } from "@/lib/study";
import { Study } from "./Study";
import { useState } from "react";
import {
  Bookmark,
  Search,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
} from "lucide-react";
import Link from "next/link";
import { bank, topics, coaching } from "@/lib/studio";
import { rows, type Notebook } from "@/lib/notebook";
import { useNotebook } from "@/lib/useNotebook";
export default function InterviewBank({
  cards,
  initial,
  initialTopic,
}: {
  initial: Notebook;
  cards: Concept[];
  initialTopic: string;
}) {
  const { book, save, error, saving } = useNotebook(initial);
  const [topic, pick] = useState(
      ["Saved", ...topics].includes(initialTopic) ? initialTopic : "All",
    ),
    [query, search] = useState(""),
    [limit, more] = useState(12);
  const saved = new Set(rows(book, "favourite").map((x) => x.id));
  const answered = new Set(
    rows(book, "interview").flatMap((r) => r.value.answered),
  );
  const [field, choose] = useState("");
  const visible = [...technical(cards), ...bank].filter(
    (q) =>
      (!field || q.field === field) &&
      (topic === "All" ||
        q.topic === topic ||
        (topic === "Saved" && saved.has(q.id))) &&
      [q.prompt, q.topic, q.field, q.card?.title, q.card?.aliases]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  // Spread topics across the first page even when one topic dominates the catalogue.
  const groups = topics.map((t) => visible.filter((q) => q.topic === t));
  const ordered = Array.from(
    { length: Math.max(...groups.map((g) => g.length)) },
    (_, i) => groups.flatMap((g) => (g[i] ? [g[i]] : [])),
  ).flat();
  return (
    <main className="wrap workspace stack interviewQuestions">
      <div className="interviewIntro">
        <h1>Interview question bank</h1>
        <p>
          Pick a question to practise, or bookmark it for later. Open the notes
          for a suggested approach.
        </p>
      </div>
      <div className="panel bankToolbar">
        {!!cards.length && (
          <label>
            Technical pathway
            <select
              value={field}
              onChange={(e) => {
                choose(e.target.value);
                pick(e.target.value ? "Technical" : "All");
                more(12);
              }}
            >
              <option value="">All pathways</option>
              {[...new Set(cards.map((x) => x.field))].map((f) => (
                <option key={f}>{f}</option>
              ))}
            </select>
          </label>
        )}
        <div className="filters row">
          {["All", ...topics, "Saved"].map((t) => (
            <button
              aria-pressed={topic === t}
              key={t}
              onClick={() => {
                pick(t);
                choose("");
                more(12);
              }}
            >
              {t}
              {t === "Saved" ? " · " + saved.size : ""}
            </button>
          ))}
        </div>
        <div className="row spread">
          <label className="row">
            <Search size={18} />
            <input
              type="search"
              placeholder="Search by question or role"
              className="hubSearch"
              aria-label="Search prompts"
              value={query}
              onChange={(e) => {
                search(e.target.value);
                more(12);
              }}
            />
          </label>
          <small aria-live="polite">
            {visible.length} {visible.length === 1 ? "question" : "questions"}
          </small>
        </div>
      </div>
      {error && <p role="alert">{error}</p>}
      {!visible.length && (
        <p>
          {topic === "Saved" && !saved.size
            ? "Use the bookmark on a prompt to save it here."
            : "No matches. Try another topic or search term."}
        </p>
      )}
      <div className="panel questionRows">
        {ordered.slice(0, limit).map((q) => (
          <article className="promptCard" key={q.id}>
            <div className="row spread">
              <div className="row">
                <span className={"topicBadge topic" + q.topic}>{q.topic}</span>
                {q.field && <small>{q.field}</small>}
                {answered.has(q.id) && (
                  <small className="row good">
                    <CheckCircle2 size={14} />
                    Practised
                  </small>
                )}
              </div>
              <button
                className="link"
                disabled={saving}
                aria-pressed={saved.has(q.id)}
                aria-label={"Bookmark " + q.prompt}
                onClick={() =>
                  save("favourite", q.id, saved.has(q.id) ? null : true)
                }
              >
                <Bookmark
                  size={19}
                  fill={saved.has(q.id) ? "currentColor" : "none"}
                />
              </button>
            </div>
            <h3>{q.prompt}</h3>
            {q.card && (
              <Study id={q.card.id} cards={cards} label={q.card.title} />
            )}
            <details>
              <summary>
                {q.reference ? "Reference approach" : "Coaching notes"}{" "}
                <ChevronDown size={14} />
              </summary>
              <p>{q.reference ?? coaching[q.topic].tip}</p>
            </details>
            <Link
              className="link answerLink"
              href={"/interviews/studio?q=" + q.id}
            >
              Practise answer <ArrowRight size={16} />
            </Link>
          </article>
        ))}
      </div>
      {visible.length > limit && (
        <button className="btn alt" onClick={() => more(limit + 12)}>
          Show more questions
        </button>
      )}
    </main>
  );
}
