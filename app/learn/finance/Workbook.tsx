"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { desks } from "./desks";
import { steps } from "./lessons";
import s from "./finance.module.css";

export function Compare() {
  const [pair, setPair] = useState([0, 6]);
  return (
    <div className={s.twins}>
      {pair.map((selected, i) => {
        const item = desks[selected];
        return (
          <section className={s.desk} key={i}>
            <label>
              Role {i + 1}
              <select
                value={selected}
                onChange={(e) =>
                  setPair(
                    pair.map((old, j) =>
                      i === j ? Number(e.target.value) : old,
                    ),
                  )
                }
              >
                {desks.map(({ name }, j) => (
                  <option value={j} key={name} disabled={pair[1 - i] === j}>
                    {name}
                  </option>
                ))}
              </select>
            </label>
            <dl>
              <dt>What’s in this role?</dt>
              <dd>{item.work}</dd>
              <dt>A day as a junior</dt>
              <dd>{item.routine}</dd>
              <dt>Mathematics and tools</dt>
              <dd>{item.maths}</dd>
            </dl>
            <div className={s.example}>
              <b>A typical problem</b>
              <p>{item.example}</p>
            </div>
            <dl>
              <dt>What you might enjoy</dt>
              <dd>{item.upside}</dd>
              <dt>What gets difficult</dt>
              <dd>{item.challenge}</dd>
              <dt>Try the work</dt>
              <dd>{item.task}</dd>
            </dl>
            <details className={s.solution} key={item.name}>
              <summary>Check your approach</summary>
              <p>{item.walkthrough}</p>
            </details>
            <div className={s.practiceLinks}>
              <Link className="link" href={"/mocks?role=" + item.track}>
                Try a related mock →
              </Link>
              <Link
                className="link"
                prefetch={false}
                href={"/plan?career=" + item.career}
              >
                Build a preparation plan →
              </Link>
            </div>
          </section>
        );
      })}
    </div>
  );
}

const storageKey = "internity.spring.actions.v1";
export function Checklist() {
  const [done, mark] = useState<string[]>([]);
  const [temporary, warn] = useState(false);
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        const saved = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
        if (Array.isArray(saved))
          mark(steps.map(([t]) => t).filter((t) => saved.includes(t)));
      } catch {
        warn(true);
      }
    });
    return () => cancelAnimationFrame(frame);
  }, []);
  function toggle(name: string) {
    const next = done.includes(name)
      ? done.filter((t) => t !== name)
      : [...done, name];
    mark(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      warn(true);
    }
  }
  return (
    <>
      <div className={s.meter}>
        <b aria-live="polite">
          {done.length} of {steps.length} actions complete
        </b>
        <progress
          value={done.length}
          max={steps.length}
          aria-label="Application preparation"
        />
        <small>
          {temporary ? "Kept in this tab only" : "Saved in this browser"}
        </small>
      </div>
      {steps.map(([title, text, task], i) => (
        <details key={title} className={s.entry}>
          <summary>
            <span>
              {done.includes(title) ? "✓" : String(i + 1).padStart(2, "0")}
            </span>
            {title}
          </summary>
          <div>
            <p>{text}</p>
            <p>
              <b>Your task. </b>
              {task}
            </p>
            <label className={s.check}>
              <input
                type="checkbox"
                checked={done.includes(title)}
                onChange={() => toggle(title)}
              />
              I’ve done this
            </label>
          </div>
        </details>
      ))}
    </>
  );
}
