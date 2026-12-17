"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { categories, levels, focus, roles } from "@/lib/types";
import { post } from "@/lib/post";
import { ArrowRight, Timer } from "lucide-react";
import type { catalogue } from "@/lib/bank";
type Props = {
  catalogue: typeof catalogue;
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
  async function start() {
    setBusy(true);
    err("");
    try {
      const s = await post({
        action: "start",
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
    <main className="page stack">
      <span className="eyebrow">
        {p.exam ? "Mock assessments" : "Practice library"}
      </span>
      <h1>{p.exam ? "Build a mock assessment" : "What will you practise?"}</h1>
      <div className="grid2">
        <section className="panel stack">
          <label>
            Career pathway
            <select
              value={role}
              onChange={(e) => {
                setRole(+e.target.value);
                setSkill("");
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
              }}
            >
              <option value={-1}>Mixed pathway pack</option>
              {categories.map((c, i) => (
                <option value={i} key={c}>
                  {c}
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
              }}
            >
              <option value={-1}>All levels</option>
              {levels.map((c, i) => (
                <option value={i} key={c}>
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
          <label>
            Find a skill across all categories
            <input
              type="search"
              placeholder="Try probability or scheduling"
              value={search}
              onChange={(e) => find(e.target.value)}
            />
          </label>
          {search && (
            <div className="row">
              {Array.from(new Set(p.catalogue.map((q) => q.skill)))
                .filter((s) => s.toLowerCase().includes(search.toLowerCase()))
                .map((s) => (
                  <button
                    key={s}
                    className="link"
                    onClick={() => {
                      setCat(p.catalogue.find((q) => q.skill === s)!.cat);
                      setLevel(-1);
                      setSkill(s);
                      find("");
                    }}
                  >
                    {s}
                  </button>
                ))}
              {!p.catalogue.some((q) =>
                q.skill.toLowerCase().includes(search.toLowerCase()),
              ) && "No matching skills"}
            </div>
          )}
        </section>
        <section className="panel stack">
          <h3 className="row">
            <Timer />
            Session settings
          </h3>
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
            <select value={seconds} onChange={(e) => setTime(+e.target.value)}>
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
          <details>
            <summary>See an example before you start</summary>
            <p>
              £80 rises to £100. Find the percentage increase. Divide the £20
              change by the starting £80 and multiply by 100. Enter 25 without a
              percent sign. Round non-integer results to two decimal places.
            </p>
          </details>
          {!max && (
            <p>
              {p.remaining
                ? "No questions match. Try another level."
                : "Daily allowance used. You can resume sessions on your dashboard."}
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
        Independent practice. Employers may use different timings and formats.{" "}
        <Link className="link" href="/learn">
          Read the starter guides
        </Link>
      </p>
    </main>
  );
}
