"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  ChevronRight,
  BriefcaseBusiness,
  ChevronDown,
  ChartColumn,
  Scale,
  Cog,
} from "lucide-react";
import type { Course } from "./lessons";
import s from "./courses.module.css";
import { branches, summaries } from "./branches";

type Listing = Pick<Course, "id" | "title" | "level" | "summary"> & {
  group: Course["group"] | "Consulting";
  hasIntroduction: boolean;
  count: number;
  topics: string[];
};
const key = "internity.courses.v1";
function subscribe(fn: () => void) {
  window.addEventListener("storage", fn);
  return () => window.removeEventListener("storage", fn);
}
function read() {
  try {
    return localStorage.getItem(key) ?? "";
  } catch {
    return "";
  }
}
const server = () => "";
const url = (id: string) => "/learn/courses?course=" + id;
const groups = [
  { name: "Finance", Icon: ChartColumn },
  { name: "Consulting", Icon: BriefcaseBusiness },
  { name: "Law", Icon: Scale },
  { name: "Engineering", Icon: Cog },
] as const;

export default function Classroom({
  catalogue,
  initial,
  active,
}: {
  catalogue: Listing[];
  initial: number | null;
  active?: Course;
}) {
  const memory = useSyncExternalStore(subscribe, read, server);
  const [session, setSession] = useState<string[]>([]);
  const [offline, warn] = useState(false);
  const [position, move] = useState<number | null>(initial);
  const [query, search] = useState("");
  const [resume, filter] = useState(false);
  const [choice, choose] = useState<number | null>(null);
  const passed = new Set([...memory.split(","), ...session]);
  // Existing learners keep the original lesson stamps.
  const withIntro = new Set(
    catalogue.filter((c) => c.hasIntroduction).map((c) => c.id),
  );
  const stampFor = (id: string, i: number) =>
    id + "-" + (withIntro.has(id) ? (i === 0 ? "intro" : i - 1) : i);
  const done = (id: string, i: number) => passed.has(stampFor(id, i));
  function count(c: Listing) {
    return Array.from({ length: c.count }, (_, i) => done(c.id, i)).filter(
      Boolean,
    ).length;
  }
  const total = catalogue.reduce((n, c) => n + c.count, 0);
  const solved = catalogue.reduce((n, c) => n + count(c), 0);
  const term = query.trim().toLowerCase();
  const matches = (text: string) => text.toLowerCase().includes(term);
  const visible = catalogue.filter(
    (c) =>
      (!resume || (count(c) > 0 && count(c) < c.count)) &&
      (matches(
        [
          c.title,
          c.group,
          c.summary,
          c.level,
          c.id.replaceAll("-", " "),
          branches.find((b) => b.ids.includes(c.id))?.name,
        ].join(" "),
      ) ||
        c.topics.some(matches)),
  );
  const index =
    position ??
    Math.max(0, active?.steps.findIndex((_, i) => !done(active.id, i)) ?? 0);
  const lesson = active?.steps[index];
  const sector =
    active?.group === "Law" || active?.group === "Engineering"
      ? active.id === "consulting"
        ? "consulting"
        : active.group.toLowerCase()
      : undefined;
  const career = active?.id === "systems-engineering" ? "systems" : active?.id;
  function check(n: number) {
    if (!active || !lesson) return;
    move(index);
    choose(n);
    if (n !== lesson.answer || done(active.id, index)) return;
    const stamp = stampFor(active.id, index);
    setSession([...session, stamp]);
    try {
      localStorage.setItem(
        key,
        [...new Set([...read().split(",").filter(Boolean), stamp])].join(","),
      );
    } catch {
      warn(true);
    }
  }
  function jump(i: number) {
    move(i);
    choose(null);
    window.scrollTo({ top: 0 });
  }
  const missing = active?.steps.findIndex((_, i) => !done(active.id, i)) ?? -1;
  return (
    <main className={s.shell}>
      <Link
        className="link"
        href={
          active ? "/learn/courses#" + active.group.toLowerCase() : "/learn"
        }
      >
        <ArrowLeft size={16} aria-hidden />
        {active ? "All crash courses" : "Student guides"}
      </Link>
      {active && lesson ? (
        <>
          <div className={s.intro}>
            <div>
              <span>
                Free course ·{" "}
                {active.id === "consulting" ? "Consulting" : active.group}
              </span>
              <h1>{active.title}</h1>
              {active.id === "quant" && (
                <Link className="link" href="/learn/quant">
                  Try the daily quant interview routine →
                </Link>
              )}
              <p>{active.summary}</p>
              {sector && (
                <small>
                  Use the fictional brief and assumptions in each exercise.{" "}
                  {sector === "law"
                    ? "These cases are for practice only and give no legal advice."
                    : "These simplified models are for study only. They do not establish that a design is safe."}
                </small>
              )}
            </div>
            <small>
              {active.steps.filter((_, i) => done(active.id, i)).length} of{" "}
              {active.steps.length} checks passed
            </small>
          </div>
          <div className={s.reader}>
            <select
              className={s.chapter}
              aria-label="Choose a lesson"
              value={index}
              onChange={(e) => jump(Number(e.target.value))}
            >
              {active.steps.map((step, i) => (
                <option key={step.title} value={i}>
                  {i + 1}. {step.title}
                  {done(active.id, i) ? " ✓" : ""}
                </option>
              ))}
            </select>
            <aside aria-label="Course chapters">
              {active.steps.map((l, i) => {
                const Icon = done(active.id, i) ? CheckCircle2 : Circle;
                return (
                  <button
                    key={l.title}
                    type="button"
                    aria-current={index === i ? "step" : undefined}
                    onClick={() => jump(i)}
                  >
                    <Icon
                      aria-label={done(active.id, i) ? "Passed" : "To try"}
                      size={17}
                    />
                    {l.title}
                  </button>
                );
              })}
            </aside>
            <article className={s.sheet} key={index}>
              <span>
                Lesson {index + 1} of {active.steps.length} ·{" "}
                {index === 0
                  ? "Start here"
                  : index === active.steps.length - 1
                    ? "Challenge"
                    : "Build your skills"}
              </span>
              <h2>{lesson.title}</h2>
              <p>{lesson.idea}</p>
              <figure>
                <figcaption>
                  {lesson.trace
                    ? "Python · Predict the output"
                    : "Worked example"}
                </figcaption>
                <pre
                  data-table={Boolean(
                    lesson.trace || / {3}/.test(lesson.worked),
                  )}
                >
                  <code>{lesson.worked}</code>
                </pre>
                {lesson.trace && (
                  <details className={s.trace}>
                    <summary>Show the output and trace</summary>
                    <pre>
                      <code>{lesson.trace.output}</code>
                    </pre>
                    <p>{lesson.trace.explanation}</p>
                  </details>
                )}
              </figure>
              <details className={s.reveal}>
                <summary>
                  {index === 0
                    ? "Try a quick check"
                    : index === active.steps.length - 1
                      ? "Try the challenge"
                      : "Check your understanding"}
                  <ChevronDown size={17} aria-hidden />
                </summary>
                <fieldset>
                  <legend>{lesson.question}</legend>
                  {lesson.options.map((o, i) => (
                    <button
                      key={o}
                      type="button"
                      onClick={() => check(i)}
                      disabled={choice === lesson.answer}
                      data-mark={
                        choice !== i
                          ? ""
                          : choice === lesson.answer
                            ? "yes"
                            : "no"
                      }
                    >
                      <b>{String.fromCharCode(65 + i)}</b>
                      {o}
                    </button>
                  ))}
                </fieldset>
                {choice !== null && (
                  <div
                    className={s.answer}
                    role="status"
                    data-correct={choice === lesson.answer}
                  >
                    <b>
                      {choice === lesson.answer
                        ? "Correct"
                        : "Take another look"}
                    </b>
                    <p>
                      <strong>{lesson.options[lesson.answer]}</strong> ·{" "}
                      {lesson.why}
                    </p>
                    {choice !== lesson.answer && (
                      <small>
                        Choose another option to check your reasoning.
                      </small>
                    )}
                  </div>
                )}
              </details>
              {offline && (
                <small>
                  This browser couldn’t save your progress. Your checks remain
                  visible until you leave this page.
                </small>
              )}
              <div className={s.actions}>
                {index + 1 < active.steps.length ? (
                  <button
                    type="button"
                    className="btn"
                    onClick={() => jump(index + 1)}
                  >
                    Next lesson <ArrowRight size={17} aria-hidden />
                  </button>
                ) : missing >= 0 && missing !== index ? (
                  <button
                    type="button"
                    className="btn alt"
                    onClick={() => jump(missing)}
                  >
                    Return to lesson {missing + 1}
                  </button>
                ) : null}
                {missing < 0 && <strong>Course complete</strong>}
                {index === active.steps.length - 1 && (
                  <Link className="link" href={active.practice[1]}>
                    {active.practice[0]} <ArrowRight size={17} aria-hidden />
                  </Link>
                )}
              </div>
            </article>
          </div>
        </>
      ) : (
        <>
          <div className={s.intro}>
            <div>
              <span>Independent study · {catalogue.length} free courses</span>
              <h1>Career crash courses</h1>
              <p>
                Start with the basics, follow a worked example and try a
                question when you’re ready. Passed checks are saved in this
                browser.
              </p>
            </div>
            <div className={s.score}>
              <strong>
                {solved} / {total}
              </strong>
              <small>Checks passed in this browser</small>
              <progress
                aria-label="All checks passed"
                max={total}
                value={solved}
              />
            </div>
          </div>
          <div className={s.search}>
            <input
              type="search"
              aria-label="Search courses and lessons"
              value={query}
              onChange={(e) => search(e.target.value)}
              placeholder="Search courses and lessons"
            />
            <label>
              <input
                type="checkbox"
                checked={resume}
                onChange={(e) => filter(e.target.checked)}
              />{" "}
              In progress
            </label>
            <span role="status">
              {visible.length} {visible.length === 1 ? "course" : "courses"}
            </span>
            {(query || resume) && (
              <button
                type="button"
                className="link"
                onClick={() => {
                  search("");
                  filter(false);
                }}
              >
                Clear filters
              </button>
            )}
          </div>
          {!visible.length && (
            <p>
              {resume
                ? "No courses in progress match these filters. Pass a lesson to save your place."
                : "Try a broader topic, such as finance or engineering."}
            </p>
          )}
          <nav aria-label="Jump to a subject" className={s.topics}>
            {groups
              .filter((g) => visible.some((c) => c.group === g.name))
              .map(({ name, Icon }) => (
                <a href={"#" + name.toLowerCase()} key={name}>
                  <Icon size={17} aria-hidden />
                  {name}
                </a>
              ))}
          </nav>
          {groups
            .filter((g) => visible.some((c) => c.group === g.name))
            .map(({ name: group, Icon }) => {
              return (
                <section
                  key={group}
                  id={group.toLowerCase()}
                  className={s.group}
                >
                  <h2>
                    <Icon size={23} aria-hidden />
                    {group}
                  </h2>
                  {branches
                    .filter((b) => b.sector === group)
                    .map((branch) => {
                      const list = branch.ids.flatMap((id) =>
                        visible.filter((c) => c.id === id),
                      );
                      if (!list.length) return null;
                      const expanded = Boolean(
                        resume || (term && term !== group.toLowerCase()),
                      );
                      const started = list.filter((c) => count(c) > 0).length;
                      return (
                        <details
                          key={branch.name + String(expanded)}
                          open={expanded}
                          className={s.branch}
                        >
                          <summary>
                            <span>
                              <b>{branch.name}</b>
                              <small>{summaries[branch.name]}</small>
                            </span>
                            <span className={s.meta}>
                              {started > 0 ? started + " started · " : ""}
                              {list.length}{" "}
                              {list.length === 1 ? "course" : "courses"}
                              <ChevronDown size={18} aria-hidden />
                            </span>
                          </summary>
                          <div className={s.grid}>
                            {list.map((c) => (
                              <Link
                                prefetch={false}
                                className={s.card}
                                key={c.id}
                                href={
                                  url(c.id) +
                                  (term && c.topics.some(matches)
                                    ? "&lesson=" +
                                      (1 + c.topics.findIndex(matches))
                                    : "")
                                }
                              >
                                <span>
                                  {count(c)
                                    ? "Your progress"
                                    : "From the basics"}
                                </span>
                                <h3>{c.title}</h3>
                                <p>{c.summary}</p>
                                {term && c.topics.some(matches) && (
                                  <strong>
                                    Open lesson · {c.topics.find(matches)}
                                  </strong>
                                )}
                                <div>
                                  {count(c) === c.count
                                    ? "Review course"
                                    : count(c)
                                      ? `Resume · ${count(c)} of ${c.count} passed`
                                      : `Start · ${c.count} lessons`}
                                  <ChevronRight size={17} aria-hidden />
                                </div>
                              </Link>
                            ))}
                          </div>
                        </details>
                      );
                    })}
                </section>
              );
            })}
        </>
      )}
      {sector ? (
        <div className={s.resources}>
          <Link href={"/learn/sectors/" + sector} className="link">
            {active?.group} employer guide <ArrowRight size={16} />
          </Link>
          <Link href={"/learn/roles?career=" + career} className="link">
            Compare roles <ArrowRight size={16} />
          </Link>
          <Link href={"/plan?career=" + career} className="link">
            Build a career plan <ArrowRight size={16} />
          </Link>
        </div>
      ) : (
        <>
          <div className={s.resources}>
            <Link href="/learn/finance" className="link">
              Finance handbook <ArrowRight size={16} />
            </Link>
            <Link href="/technology" className="link">
              Technology · Work in progress
            </Link>
            {!active && (
              <>
                <Link href="/learn/sectors/law" className="link">
                  Law employer guide <ArrowRight size={16} />
                </Link>
                <Link href="/learn/sectors/engineering" className="link">
                  Engineering employer guide <ArrowRight size={16} />
                </Link>
              </>
            )}
          </div>
          <details>
            <summary>Further reading</summary>
            <p>
              Explore the{" "}
              <a href="https://www.sec.gov/investor/pubs/begfinstmtguide.htm">
                SEC guide to financial statements
              </a>
              ,{" "}
              <a href="https://www.investor.gov/introduction-investing">
                Investor.gov introduction to investing
              </a>
              ,{" "}
              <a href="https://docs.python.org/3/tutorial/">Python tutorial</a>{" "}
              and{" "}
              <a href="https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/">
                MIT Introduction to Algorithms
              </a>
              . Internity’s examples use fictional companies and figures.
            </p>
          </details>
        </>
      )}
    </main>
  );
}
