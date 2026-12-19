"use client";
import PracticeNav from "./PracticeNav";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { categories, levels, focus, roles } from "@/lib/types";
import { post } from "@/lib/post";
import { ArrowRight } from "lucide-react";
import type { catalogue } from "@/lib/bank";
type Props = {
  catalogue: typeof catalogue;
  builtInCount?: number;
  weak?: { cat: number; skill: string; misses: number; total: number }[];
  exam: boolean;
  cat: number;
  role: number;
  skill: string;
  remaining: number;
  signedIn: boolean;
  local: boolean;
};
export default function Setup(p: Props) {
  const router = useRouter();
  const [cat, setCat] = useState(categories[p.cat] ? p.cat : -1),
    [role, setRole] = useState(roles[p.role] ? p.role : 0),
    [level, setLevel] = useState(-1),
    [skill, setSkill] = useState(
      p.catalogue.some((q) => q.cat === p.cat && q.skill === p.skill)
        ? p.skill
        : "",
    ),
    [count, setCount] = useState(p.exam ? 5 : 3),
    [seconds, setTime] = useState(p.exam ? 60 : 0),
    [calculator, calc] = useState(true),
    [mode, setMode] = useState(p.exam ? "Exam" : "Learn"),
    [targeted, target] = useState(false),
    [busy, setBusy] = useState(false),
    [error, err] = useState(""),
    [search, find] = useState("");
  const pool = p.catalogue.filter(
    (q) =>
      (cat < 0 ? focus[role].includes(q.cat) : q.cat === cat) &&
      (level < 0 || q.level === level),
  );
  const skills = Array.from(new Set(pool.map((q) => q.skill))).sort();
  const max = Math.max(
    0,
    Math.min(
      40,
      p.remaining,
      pool.filter((q) => !skill || skill === q.skill).length,
    ),
  );
  const length = Math.min(count, max);
  const weak = p.weak
    ?.filter((row) =>
      pool.some((q) => q.cat === row.cat && q.skill === row.skill),
    )
    .slice(0, 3);
  const canFocus = mode === "Exam" && !skill && !!weak?.length;

  async function start() {
    setBusy(true);
    err("");
    try {
      const s = await post({
        action: "start",
        targeted: targeted && canFocus,
        mode,
        seconds,
        calculator,
        count: length,
        cat,
        level,
        role,
        skill,
      });
      router.push("/session/" + s.id);
    } catch (e) {
      err((e as Error).message);
      setBusy(false);
    }
  }
  return (
    <>
      {p.exam && <PracticeNav active={3} />}
      <main className="page stack setupPage">
        <div className="row spread">
          <h1>{p.exam ? "Build a mock assessment" : "Build a custom set"}</h1>
          <Link href="/practice/library" className="btn alt">
            Browse {p.catalogue.length} exercises <ArrowRight size={16} />
          </Link>
        </div>
        <div className="grid2">
          <section className="panel stack">
            <h2>1. Choose your topics</h2>
            <label>
              Career pathway
              <select
                value={role}
                onChange={(e) => {
                  setRole(+e.target.value);
                  setSkill("");
                  setLevel(-1);
                  setCat(-1);
                }}
              >
                {roles.map((r, i) => (
                  <option key={r} value={i}>
                    {r}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Category
              <select
                value={cat}
                onChange={(e) => {
                  setCat(+e.target.value);
                  setSkill("");
                  setLevel(-1);
                }}
              >
                <option value={-1}>Mixed pathway pack</option>
                {categories.map((c, i) => (
                  <option value={i} key={c}>
                    {c} · {p.catalogue.filter((q) => q.cat === i).length}
                  </option>
                ))}
              </select>
            </label>
            {cat < 0 && (
              <small>{focus[role].map((i) => categories[i]).join(" · ")}</small>
            )}
            <label>
              Difficulty
              <select
                value={level}
                onChange={(e) => {
                  setLevel(+e.target.value);
                  setSkill("");
                  setLevel(-1);
                }}
              >
                <option value={-1}>All levels</option>
                {levels.map((c, i) => (
                  <option
                    disabled={
                      !p.catalogue.some(
                        (q) =>
                          q.level === i &&
                          (cat < 0
                            ? focus[role].includes(q.cat)
                            : q.cat === cat),
                      )
                    }
                    value={i}
                    key={c}
                  >
                    {c}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Skill
              <select value={skill} onChange={(e) => setSkill(e.target.value)}>
                <option value="">All matching skills</option>
                {skills.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
            <details>
              <summary>Search all skills</summary>
              <label>
                Skill name
                <input
                  type="search"
                  placeholder="Try probability or scheduling"
                  value={search}
                  onChange={(e) => find(e.target.value)}
                />
              </label>
              {search && (
                <div className="row">
                  {p.catalogue
                    .filter(
                      (q, i, all) =>
                        q.skill
                          .toLowerCase()
                          .includes(search.trim().toLowerCase()) &&
                        i ===
                          all.findIndex(
                            (t) => t.cat === q.cat && t.skill === q.skill,
                          ),
                    )
                    .map(({ cat: subject, skill: s }) => (
                      <button
                        key={subject + s}
                        className="link"
                        onClick={() => {
                          setCat(subject);
                          setLevel(-1);
                          setSkill(s);
                          find("");
                        }}
                      >
                        {s} · {categories[subject]}
                      </button>
                    ))}
                  {!p.catalogue.some((q) =>
                    q.skill.toLowerCase().includes(search.toLowerCase()),
                  ) && "No matching skills"}
                </div>
              )}
            </details>
          </section>
          <section className="panel stack">
            <h2>2. Set up your session</h2>
            <div className="fields">
              <label>
                Mode
                <select value={mode} onChange={(e) => setMode(e.target.value)}>
                  <option>Learn</option>
                  <option>Exam</option>
                </select>
              </label>
              <label>
                Questions
                <select
                  value={length}
                  onChange={(e) => setCount(+e.target.value)}
                >
                  {Array.from({ length: max }, (_, i) => (
                    <option key={i}>{i + 1}</option>
                  ))}
                </select>
              </label>
            </div>
            <label>
              Time allowance
              <select
                value={seconds}
                onChange={(e) => setTime(+e.target.value)}
              >
                {[0, 30, 60, 90, 120, 180, 240].map((t) => (
                  <option key={t} value={t}>
                    {t ? t + " seconds per question" : "Untimed"}
                  </option>
                ))}
              </select>
            </label>
            <label>
              <input
                type="checkbox"
                checked={calculator}
                onChange={(e) => calc(e.target.checked)}
              />
              Allow on-screen calculator
            </label>
            {p.exam && mode === "Exam" && (
              <div className="notice focusMock">
                {p.weak ? (
                  <>
                    <label>
                      <input
                        type="checkbox"
                        disabled={!canFocus}
                        checked={canFocus && targeted}
                        onChange={(e) => target(e.target.checked)}
                      />
                      Focus mock {p.local ? "· Local preview" : ""}
                    </label>
                    <small>
                      {skill
                        ? "Choose all matching skills to use focus mode."
                        : canFocus
                          ? "Prioritise recent mistakes in " +
                            weak?.map((w) => w.skill).join(", ") +
                            ". Around half the set can be reserved for these skills."
                          : "Finish a test to identify skills to revisit. No missed skills match your filters yet."}
                    </small>
                  </>
                ) : (
                  <>
                    <Link className="link" href="/pricing">
                      Focus mocks · Premium <ArrowRight size={14} />
                    </Link>
                    <small>
                      Build your next mock around skills you missed in past
                      tests.
                    </small>
                  </>
                )}
              </div>
            )}
            <div className="notice">
              {seconds
                ? (length * seconds) / 60 +
                  " minutes total. The clock continues if you leave. "
                : ""}
              {mode === "Exam"
                ? "Solutions appear after submission."
                : "Check each answer for feedback or use a hint."}{" "}
              One mark per correct answer. No negative marking.
            </div>
            <small>
              {length} {length === 1 ? "question" : "questions"} ·{" "}
              {skill || categories[cat] || roles[role]} ·{" "}
              {levels[level] || "All levels"}
            </small>
            {!max && (
              <p>
                {p.remaining ? (
                  "No questions match. Try another level."
                ) : (
                  <>
                    Daily allowance used.{" "}
                    <Link className="link" href="/dashboard">
                      Resume a session
                    </Link>{" "}
                    or{" "}
                    <Link className="link" href="/pricing">
                      compare plans
                    </Link>
                    .
                  </>
                )}
              </p>
            )}
            <button className="btn" disabled={!max || busy} onClick={start}>
              {busy
                ? "Starting…"
                : "Start " + (mode === "Exam" ? "assessment" : "practice")}
              <ArrowRight size={18} />
            </button>
            {error && (
              <p role="alert" className="error">
                {error}
              </p>
            )}
            <small>
              {Number.isFinite(p.remaining)
                ? p.remaining +
                  " questions left today (UTC). Reserved when you start."
                : "Unlimited questions."}{" "}
              {!p.signedIn && (
                <>
                  Guest history stays linked to this browser.{" "}
                  <Link className="link" href="/signup">
                    Create account
                  </Link>
                </>
              )}{" "}
              {p.local && "Local preview."}
            </small>
          </section>
        </div>
        <p>
          {p.builtInCount && (
            <>
              {p.builtInCount.toLocaleString("en-GB")} built-in prompts
              including number variations.{" "}
            </>
          )}
          Independent practice. Employers may use different timings and formats.{" "}
          <Link className="link" href="/learn">
            Read the starter guides
          </Link>
        </p>
      </main>
    </>
  );
}
