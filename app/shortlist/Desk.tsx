"use client";
import Link from "next/link";
import { useState } from "react";
import { careers, planQuery, type Career } from "@/lib/careerPaths";
import {
  comparison,
  criteria,
  employer,
  tradeoffs,
  type Employer,
} from "@/lib/compareEmployers";
import s from "./shortlist.module.css";
type Data = {
  list: Employer[];
  weights: number[];
  scores: Record<string, string>;
};
export default function Desk({
  career,
  company,
  account,
  sets,
}: {
  career: Career;
  company: string;
  account: string;
  sets: number[];
}) {
  const key =
    "internity.shortlist.v1:" +
    account +
    ":" +
    career.id +
    ":" +
    company.toLowerCase();
  const initial: Data = {
    list: [employer(company), employer()],
    weights: [5, 4, 3, 2, 2, 3],
    scores: {},
  };
  const [saved, setSaved] = useState(true);
  const [data, change] = useState<Data>(initial);
  const [ready, load] = useState(false);
  function setup(el: HTMLDivElement | null) {
    if (!el || ready) return;
    try {
      const stored = JSON.parse(localStorage.getItem(key) || "null");
      if (
        stored &&
        Array.isArray(stored.list) &&
        stored.list.length <= 5 &&
        stored.list.length >= 2 &&
        stored.list.every(
          (e: Employer) =>
            typeof e.name === "string" &&
            Array.isArray(e.scores) &&
            typeof e.notes === "string",
        ) &&
        stored.weights?.length === criteria.length &&
        stored.scores
      )
        change(stored);
    } catch {
      setSaved(false);
    }
    load(true);
  }
  function save(part: Partial<Data>) {
    const next = { ...data, ...part };
    change(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
      setSaved(true);
    } catch {
      setSaved(false);
    }
  }
  const { list, weights, scores } = data;
  function update(index: number, props: Partial<Employer>) {
    save({ list: list.map((e, i) => (i === index ? { ...e, ...props } : e)) });
  }
  const ranked = comparison(list, weights),
    t = tradeoffs(list, weights);
  const marks = sets
    .map((n) => scores["oa" + n])
    .filter(Boolean)
    .map(Number);
  const done =
    sets.slice(0, 5).filter((n) => scores["video" + n]).length + marks.length;
  const delta = marks.length > 1 ? marks.at(-1)! - marks[0] : null;
  function drill(index: number, video = false) {
    const n = sets[index],
      id = (video ? "video" : "oa") + n;
    const url = new URLSearchParams({
      role: career.role,
      company,
      fromPlan: career.id,
      set: String(n),
      mode: video ? "video" : "test",
    });
    const label = video ? "Interview" : "Paper";
    const out = video ? 10 : 12;
    return (
      <div className={s.drill}>
        <Link className="link" href={"/mocks?" + url}>
          {label} {n}
        </Link>
        <label>
          {video ? "Self-rating" : "Mark"}
          <select
            aria-label={label + " " + n + " result"}
            value={scores[id] ?? ""}
            onChange={(e) =>
              save({ scores: { ...scores, [id]: e.target.value } })
            }
          >
            <option value="">—</option>
            {Array.from({ length: out + 1 }, (_, i) => (
              <option key={i} value={i}>
                {i}/{out}
              </option>
            ))}
          </select>
        </label>
      </div>
    );
  }
  return (
    <main className={"wrap stack " + s.desk}>
      <div ref={setup} className="row spread">
        <span className="eyebrow">
          Premium · {career.name}
          {company && " · " + company}
        </span>
        <button className="btn alt" onClick={() => window.print()}>
          Print or save as PDF
        </button>
      </div>
      <h1>Your shortlist</h1>
      <form action="/shortlist" className={s.form}>
        <label>
          Career
          <select name="career" defaultValue={career.id}>
            {careers.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Target company
          <input
            name="company"
            defaultValue={company}
            placeholder="Optional"
            maxLength={64}
          />
        </label>
        <button className="btn">Open workspace</button>
      </form>
      <small role="status">
        {saved
          ? "Saved in this browser for this account, career and target. Use a private device and leave out confidential details."
          : "Saving is blocked. Print before leaving."}
      </small>
      <section className="panel stack">
        <h2>What matters most?</h2>
        <p>
          Weight each priority from 0 (ignore) to 5 (essential). Then rate each
          employer from 1 to 5 using your research.
        </p>
        <div className={s.weights}>
          {criteria.map((name, i) => (
            <label key={name}>
              {name} · {weights[i]}
              <input
                type="range"
                min={0}
                max={5}
                value={weights[i]}
                onChange={(e) =>
                  save({
                    weights: weights.map((w, j) =>
                      j === i ? +e.target.value : w,
                    ),
                  })
                }
              />
            </label>
          ))}
        </div>
      </section>
      <div className={s.list}>
        {list.map((item, i) => (
          <section className="panel stack" key={i}>
            <label>
              Employer {i + 1}
              <input
                value={item.name}
                maxLength={60}
                placeholder={career.firms[i % career.firms.length]}
                onChange={(e) => update(i, { name: e.target.value })}
              />
            </label>
            {criteria.map(
              (name, k) =>
                weights[k] > 0 && (
                  <label className={s.score} key={name}>
                    {name}
                    <select
                      value={item.scores[k]}
                      onChange={(e) =>
                        update(i, {
                          scores: item.scores.map((v, j) =>
                            j === k ? +e.target.value : v,
                          ),
                        })
                      }
                    >
                      {[0, 1, 2, 3, 4, 5].map((x) => (
                        <option key={x} value={x}>
                          {x || "—"}
                        </option>
                      ))}
                    </select>
                  </label>
                ),
            )}
            <label>
              Evidence or question for the team
              <textarea
                value={item.notes}
                maxLength={500}
                onChange={(e) => update(i, { notes: e.target.value })}
              />
            </label>
            {list.length > 2 && (
              <button
                className="link"
                onClick={() => save({ list: list.filter((_, j) => j !== i) })}
              >
                Remove employer {i + 1}
              </button>
            )}
          </section>
        ))}
      </div>
      {list.length < 5 && (
        <button
          className="btn alt"
          onClick={() => save({ list: [...list, employer()] })}
        >
          Add employer
        </button>
      )}
      <section className="panel stack" aria-live="polite">
        <h2>How they compare</h2>
        {!weights.some(Boolean) ? (
          <p>Choose at least one priority.</p>
        ) : ranked.length < 2 ? (
          <p>Complete two employers to compare scores.</p>
        ) : (
          <p>
            Each score is the weighted total divided by the best possible total.
            Only complete entries are ranked. These scores reflect your
            preferences.
          </p>
        )}
        {ranked.map((c, i) => (
          <div key={i} className="row spread">
            <strong>
              {c.name} · {c.score}%
            </strong>
            <Link
              className="link"
              href={"/plan" + planQuery(career.id, c.name)}
            >
              Open plan
            </Link>
          </div>
        ))}
        {t && (
          <p>
            {t.a.points === t.b.points
              ? "The top two are tied."
              : t.a.name + " leads on your current priorities."}{" "}
            {t.plus &&
              "The biggest advantage for " +
                t.a.name +
                " is " +
                t.plus.toLowerCase() +
                ". "}{" "}
            {t.minus && t.b.name + " leads on " + t.minus.toLowerCase() + ". "}{" "}
            {t.swing.length > 0 &&
              "Ignoring " +
                t.swing[0].toLowerCase() +
                " would put " +
                t.b.name +
                " above " +
                t.a.name +
                ". Check that evidence first."}
          </p>
        )}
      </section>
      <h2>Five weeks of practice</h2>
      <p>
        {done} of 15 results logged.{" "}
        {delta !== null &&
          "First to latest paper in plan order " +
            (delta > 0 ? "+" : "") +
            delta +
            " / 12. "}
        {!marks.length
          ? "Enter your results after each session."
          : marks.at(-1)! < 9
            ? "Redo missed questions untimed and explain each error before moving on."
            : "Keep the same accuracy and aim to finish a minute sooner."}{" "}
        Rate interviews for structure, evidence and clarity.
      </p>
      <progress value={done} max={15} aria-label="Results logged" />
      {[
        "Establish your starting point",
        "Check your working",
        "Reduce time lost",
        "Rehearse under pressure",
        "Test consistency",
      ].map((goal, i) => (
        <section className="panel stack" key={goal}>
          <h3>
            Week {i + 1} · {goal}
          </h3>
          <div className={s.week}>
            {drill(2 * i)}
            {drill(2 * i + 1)}
            {drill(i, true)}
          </div>
        </section>
      ))}
    </main>
  );
}
