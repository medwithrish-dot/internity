"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { topics } from "./topics";
import s from "./teaching.module.css";

export default function Walkthrough({
  javascript = false,
}: {
  javascript?: boolean;
}) {
  const [index, select] = useState(0);
  const [answer, choose] = useState<number | null>(null);
  const language = javascript ? "JavaScript" : "Python";
  const item = topics[index];
  const correct = answer === item.answer;
  function open(i: number) {
    choose(null);
    select(i);
  }
  return (
    <section className={s.lesson} aria-label={language + " walkthrough"}>
      <div className={s.head}>
        <label>
          {language} walkthrough
          <select value={index} onChange={(e) => open(Number(e.target.value))}>
            {topics.map((t, i) => (
              <option key={t.title} value={i}>
                {i + 1}. {t.title}
              </option>
            ))}
          </select>
        </label>
        <p>{item.idea}</p>
        <pre>{javascript ? item.javascript : item.python}</pre>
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
          <Link
            className="btn"
            href={
              (javascript ? "/coding/challenges/" : "/coding/python/") +
              item.exercise
            }
          >
            Write code <ArrowRight size={16} aria-hidden />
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
