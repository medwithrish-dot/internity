"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { topics } from "./topics";
import s from "./teaching.module.css";

export default function Walkthrough({ available }: { available: string[] }) {
  const [index, select] = useState(0);
  const [answer, choose] = useState<number | null>(null);
  const item = topics[index];
  const correct = answer === item.answer;
  function open(i: number) {
    choose(null);
    select(i);
  }
  return (
    <section className={s.lesson} aria-label="Python walkthrough">
      <div className={s.head}>
        <label>
          Python walkthrough
          <select value={index} onChange={(e) => open(Number(e.target.value))}>
            {topics.map((t, i) => (
              <option key={t.title} value={i}>
                {i + 1}. {t.title}
              </option>
            ))}
          </select>
        </label>
        <p>{item.idea}</p>
        <pre>{item.python}</pre>
      </div>
      <div className={s.check}>
        <span>
          Lesson {index + 1} of {topics.length}
        </span>
        <h2>What gets printed?</h2>
        <div className={s.choices}>
          {item.choices.map((c, i) => (
            <button
              type="button"
              key={c}
              aria-pressed={i === answer}
              disabled={correct}
              onClick={() => choose(i)}
              data-right={i === item.answer && correct}
            >
              {c}
            </button>
          ))}
        </div>
        {answer === null ? (
          <p>
            Follow each line in order. Write down what changes, then pick the
            output.
          </p>
        ) : (
          <div role="status">
            <strong>{correct ? "Correct" : "Trace it once more"}</strong>
            <p>{item.explain}</p>
          </div>
        )}
        <div className={s.next}>
          <Link className="btn" href={"/coding/python/" + item.exercise}>
            {available.includes(item.exercise)
              ? "Write code"
              : "Preview Premium challenge"}{" "}
            <ArrowRight size={16} aria-hidden />
          </Link>
          {index < topics.length - 1 && (
            <button
              type="button"
              className="link"
              onClick={() => open(index + 1)}
            >
              Next lesson
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
