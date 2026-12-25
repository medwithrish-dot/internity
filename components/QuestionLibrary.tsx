"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowRight,
  Bookmark,
  Check,
  ChevronDown,
  Search,
  SlidersHorizontal,
  Plus,
} from "lucide-react";
import { categories, practiceLevels as levels, type Prompt } from "@/lib/types";
import { post } from "@/lib/post";
import Question from "./Question";
type Preview = Prompt & { saved: boolean; result?: boolean; resume?: string };
export default function QuestionLibrary({
  questions,
  previews,
  totals,
  special,
  initialCat,
  initialState,
  initialSkill,
  banking,
  variants,
  remaining,
}: {
  questions: Preview[];
  previews: string[][];
  totals: number[];
  special: string[];
  initialCat: number;
  initialSkill: string;
  banking: boolean;
  initialState: string;
  variants: number;
  remaining: number;
}) {
  const router = useRouter();
  const [cat, pick] = useState(initialCat),
    [ib, focusIB] = useState(banking),
    [query, search] = useState(""),
    [skill, choose] = useState(initialSkill),
    [level, grade] = useState(-1),
    [state, filter] = useState(initialState),
    [limit, more] = useState(7);
  const [selection, update] = useState<string[]>([]),
    [busy, wait] = useState(false),
    [error, fail] = useState("");
  const cap = Math.min(40, remaining);
  const ids =
    ib || (initialSkill && skill === initialSkill && cat === initialCat)
      ? special
      : previews[cat + 1];
  const available = questions.filter(
    (q) =>
      ids.includes(q.id) ||
      q.saved ||
      q.result !== undefined ||
      q.resume ||
      selection.includes(q.id),
  );
  const skills = [
    ...new Set(
      available
        .filter((q) => q.cat === cat && (!ib || q.skill.startsWith("IB ·")))
        .map((q) => q.skill),
    ),
  ].sort();
  function changeSubject(next: number) {
    focusIB(false);
    pick(next);
    choose("");
    more(7);
  }
  const matching = available.filter(
    (q) =>
      (cat < 0 || q.cat === cat) &&
      (!ib || q.skill.startsWith("IB ·")) &&
      (level < 0 || q.level === level) &&
      (!skill || q.skill === skill) &&
      [q.text, q.context, q.skill, q.collection, categories[q.cat]]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  const daily = matching
    .filter((q) => ids.includes(q.id))
    .sort((a, b) => ids.indexOf(a.id) - ids.indexOf(b.id));
  const groups = [
    { key: "All progress", name: "Today", items: daily },
    {
      key: "Untried",
      name: "Untried",
      items: daily.filter((q) => q.result === undefined),
    },
    {
      key: "In progress",
      name: "In progress",
      items: matching.filter((q) => q.resume),
    },
    {
      key: "To review",
      name: "My mistakes",
      items: matching.filter((q) => q.result === false),
    },
    {
      key: "Correct",
      name: "Correct",
      items: matching.filter((q) => q.result === true),
    },
    {
      key: "Bookmarked",
      name: "Saved",
      items: matching.filter((q) => q.saved),
    },
    {
      key: "Selected",
      name: "Selected",
      items: matching.filter((q) => selection.includes(q.id)),
    },
  ];
  const found = groups.find((g) => g.key === state)?.items ?? matching;
  const done = questions.filter((q) => q.result !== undefined).length;
  async function start(selection: string[]) {
    if (!selection.length || busy) return;
    wait(true);
    fail("");
    try {
      const s = await post({
        action: "start",
        cat: -1,
        role: ib ? 1 : 0,
        mode: "Learn",
        calculator: true,
        seconds: 0,
        count: selection.length,
        selection,
        skill: "",
        level: -1,
      });
      router.push("/session/" + s.id);
    } catch (e) {
      fail((e as Error).message);
      wait(false);
    }
  }
  return (
    <main className="wrap workspace stack libraryPage">
      <div className="row spread">
        <Link className="link" href="/practice/library">
          ← All categories
        </Link>
        <Link href="/practice?custom=1" className="link">
          Customise a random set <ArrowRight size={15} />
        </Link>
      </div>
      <h1>
        {ib ? "Investment banking" : (categories[cat] ?? "Daily preview")}
      </h1>
      {ib && (
        <div className="row">
          <Link className="link" href="/learn?term=ebitda">
            Learn the basics
          </Link>
          <Link
            className="link"
            href="/practice?cat=0&skill=Advanced%20data%20interpretation"
          >
            Practise with exhibits
          </Link>
          <Link className="link" href="/interviews/questions?topic=Technical">
            Technical interviews
          </Link>
        </div>
      )}
      <p>
        Preview up to seven questions per subject each day.{" "}
        <Link className="link" href="/assessments">
          Build a mock from the full bank
        </Link>
      </p>
      <p>
        Use <b>Add</b> to build an untimed set.{" "}
        {Number.isFinite(remaining)
          ? remaining + " questions left today."
          : "Up to 40 per set."}{" "}
        Questions count when you start.
      </p>
      <div className="libraryGrid">
        <aside className="panel stack">
          <div className="row spread">
            <b>Subjects</b>
            <small>{done} tried</small>
          </div>
          <select
            className="subjectSelect"
            value={cat}
            aria-label="Subject"
            onChange={(e) => {
              changeSubject(+e.target.value);
              more(7);
            }}
          >
            {["All subjects", ...categories].map((c, i) => (
              <option key={c} value={i - 1}>
                {c} ({totals[i]})
              </option>
            ))}
          </select>
          <div className="subjects">
            {["All subjects", ...categories].map((label, i) => (
              <button
                key={label}
                aria-pressed={cat === i - 1}
                onClick={() => {
                  changeSubject(i - 1);
                  more(7);
                }}
              >
                {label}
                <span>{totals[i]}</span>
              </button>
            ))}
          </div>
          <small>
            Full bank · {totals[0]} exercises ·{" "}
            {(variants + totals[0]).toLocaleString("en-GB")} prompts including
            number variations. Checked and submitted answers count across
            sessions. Number variations count towards the same exercise.
          </small>
        </aside>
        <div className="stack">
          <div className="row libraryTools">
            <label>
              <Search size={16} />
              <input
                aria-label="Search exercises"
                type="search"
                value={query}
                onChange={(e) => {
                  search(e.target.value);
                  more(7);
                }}
                placeholder="Search previews and reviews"
              />
            </label>
            <select
              aria-label="Difficulty"
              value={level}
              onChange={(e) => {
                grade(+e.target.value);
                more(7);
              }}
            >
              {["All levels", ...levels].map((l, i) => (
                <option key={l} value={i - 1}>
                  {l}
                </option>
              ))}
            </select>
            {cat >= 0 && (
              <select
                value={skill}
                aria-label="Skill"
                onChange={(e) => {
                  choose(e.target.value);
                  more(7);
                }}
              >
                <option value="">All skills</option>
                {skills.map((name) => (
                  <option key={name}>{name}</option>
                ))}
              </select>
            )}
          </div>
          <div className="row prepFilters" role="group" aria-label="Progress">
            {groups
              .filter(
                (g) =>
                  (g.key !== "Selected" || selection.length) &&
                  (g.key !== "In progress" || g.items.length),
              )
              .map(({ key, name, items }) => (
                <button
                  key={key}
                  aria-pressed={state === key}
                  onClick={() => {
                    filter(key);
                    more(7);
                  }}
                >
                  {name} <b>{items.length}</b>
                </button>
              ))}
          </div>
          <div className="row spread">
            <b aria-live="polite">
              {found.length} {found.length === 1 ? "match" : "matches"}
            </b>
            <button
              className="link"
              onClick={() => {
                search("");
                grade(-1);
                filter("All progress");
                changeSubject(-1);
                more(7);
              }}
            >
              <SlidersHorizontal size={14} />
              Reset filters
            </button>
          </div>
          {!found.length && (
            <p className="notice">
              {!matching.length
                ? "No matches. Try resetting your filters."
                : state === "To review"
                  ? "Exercises with an incorrect latest answer appear here."
                  : state === "Bookmarked"
                    ? "Save an exercise during a session and submit it to see it here."
                    : "No exercises match. Try resetting the filters."}
            </p>
          )}
          {found.slice(0, limit).map((q) => {
            const chosen = selection.includes(q.id);
            return (
              <article
                className="panel exercise"
                key={q.id}
                aria-label={categories[q.cat] + " · " + q.skill}
              >
                <div className="row spread">
                  <div className="row">
                    <span className="eyebrow">{q.skill}</span>
                    {q.collection && <small>{q.collection}</small>}
                    <small>
                      {cat < 0 ? categories[q.cat] + " · " : ""}
                      {levels[q.level]}
                    </small>
                    {q.saved && <Bookmark aria-label="Bookmarked" size={15} />}{" "}
                    {q.result !== undefined && (
                      <small className={q.result ? "good" : "bad"}>
                        {q.result ? "Correct" : "To review"}
                      </small>
                    )}
                  </div>
                  <div className="row">
                    {q.resume && (
                      <Link className="link" href={q.resume}>
                        Resume
                      </Link>
                    )}
                    <button
                      disabled={busy || !cap}
                      title="Start just this question"
                      className="link"
                      onClick={() => start([q.id])}
                    >
                      Practise
                    </button>
                    <button
                      className={"btn alt " + (chosen ? "selected" : "")}
                      disabled={busy || (!chosen && selection.length >= cap)}
                      onClick={() => {
                        if (
                          chosen &&
                          selection.length === 1 &&
                          state === "Selected"
                        )
                          filter("All progress");
                        update(
                          chosen
                            ? selection.filter((id) => id !== q.id)
                            : [...selection, q.id],
                        );
                      }}
                      aria-pressed={chosen}
                    >
                      {chosen ? <Check size={15} /> : <Plus size={15} />}
                      {chosen ? "Added" : "Add"}
                    </button>
                  </div>
                </div>
                {q.context || q.table || q.diagram ? (
                  <details>
                    <summary>
                      <span>
                        {q.cat === 2 ? "Claim · " : ""}
                        {q.text}{" "}
                        <small>
                          {q.diagram
                            ? "Show diagram"
                            : q.table
                              ? "Show table"
                              : q.cat === 5
                                ? "Show clues"
                                : "Read passage"}
                        </small>
                      </span>
                      <ChevronDown size={16} />
                    </summary>
                    <Question q={q} hideText />
                  </details>
                ) : (
                  <p>{q.text}</p>
                )}
              </article>
            );
          })}
          {found.length > limit && (
            <button className="btn alt" onClick={() => more(limit + 7)}>
              Show more from my history
            </button>
          )}
        </div>
      </div>
      {(!!selection.length || !cap || !!error) && (
        <div className="setTray">
          <div className="row spread">
            <div>
              <button
                onClick={() => {
                  filter("Selected");
                  changeSubject(-1);
                  grade(-1);
                  search("");
                  more(40);
                  window.scrollTo(0, 0);
                }}
                className="link"
                disabled={!selection.length}
                title="View selected exercises"
              >
                {selection.length} / {cap} selected
              </button>
              <small>
                {Number.isFinite(remaining)
                  ? remaining + " left today"
                  : "Up to 40 per set"}{" "}
                · Reserved on start
              </small>
            </div>
            <div className="row">
              {!!selection.length && (
                <button
                  disabled={busy}
                  onClick={() => {
                    update([]);
                    if (state === "Selected") filter("All progress");
                  }}
                >
                  Clear
                </button>
              )}
              {cap ? (
                <button
                  className="btn"
                  disabled={!selection.length || busy}
                  onClick={() => start(selection)}
                >
                  {busy ? "Starting…" : "Start my set"}
                  <ArrowRight size={16} />
                </button>
              ) : (
                <Link className="btn" href="/pricing">
                  View plans
                </Link>
              )}
            </div>
          </div>
          {error && <div role="alert">{error}</div>}
        </div>
      )}
    </main>
  );
}
