"use client";
import PracticeNav from "./PracticeNav";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  categories,
  practiceLevels as levels,
  focus,
  roles,
} from "@/lib/types";
import { post } from "@/lib/post";
import Exhibits from "./Exhibits";
import { ArrowRight } from "lucide-react";
import type { catalogue } from "@/lib/bank";
type Props = {
  catalogue: ((typeof catalogue)[number] &
    Pick<import("@/lib/types").Prompt, "collection" | "exhibits">)[];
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
    [search, find] = useState(""),
    [pack, pick] = useState(""),
    [duration, adjust] = useState(0);
  const pool = p.catalogue.filter(
    (q) =>
      (cat < 0 ? focus[role].includes(q.cat) : q.cat === cat) &&
      (level < 0 || q.level === level),
  );
  const skills = Array.from(new Set(pool.map((q) => q.skill))).sort();
  const cases = pool.filter((q) => q.collection && q.skill === skill);
  const chosenCase = cases.find((q) => q.collection === pack);
  const max = Math.max(
    0,
    Math.min(
      40,
      p.remaining,
      pool.filter(
        (q) =>
          (!skill || skill === q.skill) &&
          (!chosenCase || chosenCase.collection === q.collection),
      ).length,
    ),
  );
  const length = Math.min(count, max);
  const weak = p.weak
    ?.filter((row) =>
      pool.some((q) => q.cat === row.cat && q.skill === row.skill),
    )
    .slice(0, 3);
  const canFocus = mode === "Exam" && !skill && !!weak?.length;
  function timing(total: number) {
    setTime(0);
    adjust(total);
    setMode(total ? "Exam" : "Learn");
  }

  async function start() {
    setBusy(true);
    err("");
    try {
      const s = await post({
        action: "start",
        targeted: targeted && canFocus,
        mode,
        seconds: duration ? 0 : seconds,
        duration: duration || undefined,
        collection: chosenCase?.collection,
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
        {p.exam && (
          <>
            <Link href="/behavioural" className="link">
              Behavioural assessments · 4 sets of 12 work preference scales →
            </Link>
            <Link
              className="link"
              style={{ justifySelf: "start" }}
              href="/mocks"
            >
              Try a free assessment or video interview · 100 sets per track with
              Premium <ArrowRight size={16} />
            </Link>
          </>
        )}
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
                }}
              >
                <option value={-1}>All levels</option>
                {levels.map((c, i) => (
                  <option
                    disabled={
                      !p.catalogue.some(
                        (q) =>
                          q.level === i &&
                          (!skill || q.skill === skill) &&
                          (!chosenCase ||
                            q.collection === chosenCase.collection) &&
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
            <small>
              Easy uses one step. Medium combines facts. Hard links several
              decisions. Expert needs a new strategy.
            </small>
            <label>
              Skill
              <select
                value={skill}
                onChange={(e) => {
                  pick("");
                  setSkill(e.target.value);
                }}
              >
                <option value="">All matching skills</option>
                {skills.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
            {!!cases.length && (
              <>
                <label>
                  Case collection
                  <select
                    value={chosenCase?.collection ?? ""}
                    onChange={(e) => pick(e.target.value)}
                  >
                    <option value="">Across cases</option>
                    {[...new Set(cases.map((q) => q.collection))].map(
                      (name) => (
                        <option key={name}>{name}</option>
                      ),
                    )}
                  </select>
                </label>
                {chosenCase?.exhibits && (
                  <details>
                    <summary>Explore data before starting</summary>
                    <Exhibits key={pack} tables={chosenCase.exhibits} />
                  </details>
                )}
              </>
            )}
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
                <select
                  value={mode}
                  onChange={(e) => {
                    if (e.target.value === "Learn") timing(0);
                    else setMode("Exam");
                  }}
                >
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
            {skill === "Estimation" && (
              <div className="stack notice">
                <strong>Estimation sprint</strong>
                <small>
                  Choose a total time for the set. Work mentally without the
                  on-screen calculator.
                </small>
                <div className="row">
                  {[30, 60, 120, 0].map((t) => (
                    <button
                      type="button"
                      className="btn alt"
                      key={t}
                      onClick={() => {
                        timing(t);
                        calc(false);
                      }}
                    >
                      {t ? t + "s sprint" : "Untimed accuracy"}
                    </button>
                  ))}
                </div>
              </div>
            )}
            <label>
              Time allowance
              <select
                value={seconds}
                onChange={(e) => {
                  setTime(+e.target.value);
                  adjust(0);
                  if (+e.target.value) setMode("Exam");
                }}
              >
                {[0, 30, 60, 90, 120, 180, 240].map((t) => (
                  <option key={t} value={t}>
                    {t ? t + " seconds per question" : "Untimed"}
                  </option>
                ))}
              </select>
            </label>
            <div className="row">
              {[
                [10, 10],
                [20, 15],
                [30, 20],
              ]
                .filter(([n]) => max >= n)
                .map(([n, m]) => (
                  <button
                    key={n}
                    className="link"
                    onClick={() => {
                      setCount(n);
                      setTime(0);
                      adjust(m * 60);
                      setMode("Exam");
                    }}
                  >
                    {n} in {m} min
                  </button>
                ))}
              <label>
                Custom total seconds (0 uses allowance)
                <input
                  type="number"
                  min="0"
                  max="14400"
                  value={duration}
                  onChange={(e) => {
                    adjust(+e.target.value);
                    setTime(0);
                    if (+e.target.value) setMode("Exam");
                  }}
                />
              </label>
              {[1.25, 1.5, 2].map((k) => (
                <button
                  key={k}
                  className="link"
                  disabled={!(duration || seconds * length)}
                  onClick={() => {
                    adjust(Math.round((duration || seconds * length) * k));
                    setTime(0);
                  }}
                >
                  +{100 * (k - 1)}%
                </button>
              ))}
            </div>
            <small aria-live="polite">
              {mode === "Learn"
                ? "Untimed practice with hints and feedback."
                : (duration || seconds
                    ? (duration || seconds * length) + " seconds total"
                    : "Untimed exam") +
                  " · Answers and explanations appear after submission."}
            </small>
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
              {duration || seconds
                ? +((duration || length * seconds) / 60).toFixed(2) +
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
            {!!duration &&
              (duration < 30 ||
                duration > 14400 ||
                !Number.isInteger(duration)) && (
                <p role="alert">Use 30 to 14,400 whole seconds.</p>
              )}
            <button
              className="btn"
              disabled={
                !max ||
                busy ||
                (!!duration &&
                  (duration < 30 ||
                    duration > 14400 ||
                    !Number.isInteger(duration)))
              }
              onClick={start}
            >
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
