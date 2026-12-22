"use client";
import { Study } from "./Study";
import QuotePractice from "./QuotePractice";
import { studyTopic } from "@/lib/study";
import type { Concept } from "@/lib/concepts";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  ChevronRight,
  RotateCcw,
  Search,
  ChartNoAxesCombined,
  Dices,
  BookOpenText,
  MessagesSquare,
  Shapes,
  Workflow,
  Users,
  CodeXml,
  Shuffle,
  Play,
  Check,
  X,
} from "lucide-react";
import { categories, roles } from "@/lib/types";
import { post } from "@/lib/post";
const topics = [
  [
    ChartNoAxesCombined,
    "#2559df",
    "Read tables and work out changes, rates and ratios.",
  ],
  [Dices, "#8340c5", "Solve probability, counting and algebra problems."],
  [BookOpenText, "#00776b", "Decide which claims a short passage supports."],
  [
    MessagesSquare,
    "#b24c18",
    "Spot assumptions and weigh competing arguments.",
  ],
  [Shapes, "#c33773", "Find the rule in a sequence or a grid of shapes."],
  [Workflow, "#205da6", "Use clues to work out orders and schedules."],
  [Users, "#00756c", "Choose how to handle a situation at work."],
  [CodeXml, "#624ac8", "Apply finance, data and software concepts."],
] as const;
type Props = {
  cards: Concept[];
  items: { cat: number; skill: string; result?: boolean; saved: boolean }[];
  role: number;
  topic: number;
  initialSkill: string;
  remaining: number;
  resume?: { id: string; title: string; answered: number; total: number };
};
export default function PracticeHome({
  cards,
  items,
  role,
  topic,
  initialSkill,
  remaining,
  resume,
}: Props) {
  const router = useRouter();
  const [query, search] = useState(""),
    [skill, choose] = useState(initialSkill),
    [size, resize] = useState(3),
    [busy, wait] = useState(false),
    [error, fail] = useState("");
  const detail = !!categories[topic],
    subject = items.filter((q) => q.cat === topic),
    skills = [...new Set(subject.map((q) => q.skill))].sort();
  const available = Math.min(
    remaining,
    detail
      ? subject.filter((q) => !skill || q.skill === skill).length
      : Infinity,
  );
  const count = Math.min(available, size);
  const match = (s: string) =>
    s.toLowerCase().includes(query.trim().toLowerCase());
  const visible = categories
    .map((name, i) => ({ name, i, list: items.filter((q) => q.cat === i) }))
    .filter(
      ({ name, list, i }) =>
        match(name) || match(topics[i][2]) || list.some((q) => match(q.skill)),
    );
  async function start() {
    wait(true);
    fail("");
    try {
      const s = await post({
        action: "start",
        mode: "Learn",
        seconds: 0,
        count,
        cat: topic,
        role,
        skill,
        level: -1,
        calculator: true,
      });
      router.push("/session/" + s.id);
    } catch (e) {
      fail((e as Error).message);
      wait(false);
    }
  }
  const launch = count ? (
    <button disabled={busy} onClick={start} className="btn">
      {busy ? "Starting…" : detail ? "Start practice" : "Start mixed set"}
      <ArrowRight size={17} />
    </button>
  ) : (
    <Link href="/pricing" className="btn">
      View plans
    </Link>
  );
  const balance = Number.isFinite(remaining)
    ? remaining + " left today · reserved on start"
    : "Unlimited practice";
  return (
    <main className="wrap prepHome stack">
      {detail ? (
        <>
          <Link className="link prepBack" href="/practice">
            <ArrowLeft size={15} />
            All topics
          </Link>
          <div>
            <h1>{categories[topic]}</h1>
            <p>{topics[topic][2]}</p>
            <Study
              key={skill}
              cards={cards}
              id={
                studyTopic(skill) ||
                ["weighted", "probability", "", "", "", "", "", "ebitda"][topic]
              }
              label="Learn the basics"
            />
            {topic === 0 && skills.includes("Estimation") && (
              <Link className="link" href="/practice?cat=0&skill=Estimation">
                Try an estimation sprint
              </Link>
            )}
          </div>
          {topic === 1 && cards.some((c) => c.id === "quote") && (
            <QuotePractice />
          )}
          <div className="prepDetail">
            <section className="panel stack">
              <div className="row spread">
                <h2>Choose a skill</h2>
                <small>{subject.length} exercises</small>
              </div>
              <div className="prepSkills">
                {[
                  "",
                  ...skills.filter((name) => name === initialSkill),
                  ...skills.filter((name) => name !== initialSkill),
                ].map((name) => {
                  const subset = subject.filter(
                    (q) => !name || q.skill === name,
                  );
                  return (
                    <button
                      key={name}
                      disabled={busy}
                      aria-pressed={skill === name}
                      onClick={() => choose(name)}
                    >
                      <span>
                        {name || "Mix all skills"}
                        <small>
                          {subset.length}{" "}
                          {subset.length === 1 ? "exercise" : "exercises"} ·{" "}
                          {subset.filter((q) => q.result !== undefined).length}{" "}
                          tried
                        </small>
                      </span>
                      {skill === name && <Check size={17} />}
                    </button>
                  );
                })}
              </div>
            </section>
            <section className="panel stack prepPlan">
              <span className="eyebrow">Your session</span>
              <h2>{skill || categories[topic]}</h2>
              <p>
                Untimed with hints. Check each answer to see the explanation.
              </p>
              {remaining > 0 && (
                <fieldset>
                  <legend>Number of questions</legend>
                  <div className="row">
                    {[
                      ...new Set(
                        [1, 3, 5, 10].map((n) => Math.min(n, available)),
                      ),
                    ].map((n) => (
                      <button
                        key={n}
                        className={"btn alt " + (count === n ? "selected" : "")}
                        disabled={busy}
                        aria-pressed={count === n}
                        onClick={() => resize(n)}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                </fieldset>
              )}
              {launch}
              <small>{balance}</small>
              {error && <p role="alert">{error}</p>}
              <Link
                className="link"
                href={
                  "/practice/library?cat=" +
                  topic +
                  "&skill=" +
                  encodeURIComponent(skill)
                }
              >
                Browse questions <ChevronRight size={15} />
              </Link>
              <Link
                className="link"
                href={
                  "/practice?cat=" +
                  topic +
                  "&skill=" +
                  encodeURIComponent(skill)
                }
              >
                Set a timer or difficulty <ChevronRight size={15} />
              </Link>
            </section>
          </div>
        </>
      ) : (
        <>
          <div className="row spread prepTitle">
            <h1>Practice</h1>
            <small>{balance}</small>
          </div>
          {resume && (
            <Link
              href={"/session/" + resume.id}
              className="panel row spread prepResume"
            >
              <span className="row">
                <Play size={16} />
                Continue {resume.title}
              </span>
              <span className="row">
                {resume.answered} of {resume.total} answered{" "}
                <ChevronRight size={16} />
              </span>
            </Link>
          )}
          <div className="prepIntro">
            <section className="prepMix">
              <div>
                <span className="row">
                  <Shuffle size={16} /> Quick start · {roles[role]}
                </span>
                <h2>
                  {count
                    ? count +
                      (count === 1 ? " question" : " questions") +
                      " across your pathway"
                    : "You've used today’s questions"}
                </h2>
                <p>
                  {count
                    ? "Untimed · Hints and explanations included"
                    : "Browse the bank now or start again at midnight UTC."}
                </p>
              </div>
              {launch}
            </section>
            <div className="prepReview panel">
              {(
                [
                  [
                    "review",
                    "My mistakes",
                    RotateCcw,
                    items.filter((q) => q.result === false).length,
                  ],
                  [
                    "saved",
                    "Saved questions",
                    Bookmark,
                    items.filter((q) => q.saved).length,
                  ],
                ] as const
              ).map(([key, name, Icon, n]) => (
                <Link href={"/practice/library?filter=" + key} key={key}>
                  <Icon size={17} />
                  {name}
                  <b>{n}</b>
                  <ChevronRight size={15} />
                </Link>
              ))}
            </div>
          </div>
          {error && (
            <p role="alert" className="error">
              {error}
            </p>
          )}
          <div className="row spread prepFind">
            <h2>Practise by topic</h2>
            <label>
              <Search size={16} />
              <input
                type="search"
                placeholder="Find a topic or skill"
                aria-label="Find a topic or skill"
                value={query}
                onChange={(e) => search(e.target.value)}
              />
            </label>
          </div>
          <div className="prepTopics">
            {visible.map(({ name, i, list }) => {
              const [Icon, colour, desc] = topics[i],
                tried = list.filter((q) => q.result !== undefined).length;
              const hits = [
                ...new Set(
                  list.filter((q) => match(q.skill)).map((q) => q.skill),
                ),
              ];
              return (
                <Link
                  className="panel"
                  key={name}
                  href={
                    "/practice?topic=" +
                    i +
                    (query.trim() && hits.length === 1
                      ? "&skill=" + encodeURIComponent(hits[0])
                      : "")
                  }
                >
                  <div className="row spread">
                    <span
                      style={{ color: colour, backgroundColor: colour + "12" }}
                    >
                      <Icon size={22} />
                    </span>
                    <ChevronRight size={17} />
                  </div>
                  <h3>{name}</h3>
                  <p>{query.trim() && hits.length ? hits.join(" · ") : desc}</p>
                  <small>
                    {list.length} exercises{" "}
                    <span>
                      {tried
                        ? tried + " tried"
                        : new Set(list.map((q) => q.skill)).size + " skills"}
                    </span>
                  </small>
                  <div className="prepTrack">
                    <div
                      style={{
                        width: (100 * tried) / list.length + "%",
                        backgroundColor: colour,
                      }}
                    />
                  </div>
                </Link>
              );
            })}
          </div>
          {!visible.length && (
            <div className="panel row spread">
              No matching topics. Try a word like “rates” or “data”.{" "}
              <button className="link" onClick={() => search("")}>
                <X size={14} />
                Clear search
              </button>
            </div>
          )}
          <div className="row spread">
            <small>
              Progress includes checked and submitted answers across your
              sessions.
            </small>
            <Link href="/practice/library" className="link">
              Browse all {items.length} exercises <ArrowRight size={15} />
            </Link>
          </div>
        </>
      )}
    </main>
  );
}
