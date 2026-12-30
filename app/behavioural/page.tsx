"use client";
import Link from "next/link";
import { useState } from "react";
import { forms, profile } from "@/lib/workStyles";
import s from "./style.module.css";
const anchors = [
  "Strongly left",
  "Mostly left",
  "Slightly left",
  "Both equally",
  "Slightly right",
  "Mostly right",
  "Strongly right",
];
export default function Behavioural() {
  const [form, choose] = useState(0),
    [i, move] = useState(0),
    [answers, mark] = useState<number[]>([]),
    [done, finish] = useState(false);
  const { pairs, name } = forms[form],
    value = answers[i];
  function reset(f: number) {
    choose(f);
    move(0);
    mark([]);
    finish(false);
    window.scrollTo(0, 0);
  }
  return (
    <main className={s.page}>
      <Link href="/mocks" className="link">
        ← Mock library
      </Link>
      <h1>{done ? "Your work preferences" : "Behavioural assessments"}</h1>
      {!done ? (
        <>
          <p>
            Choose the statement that sounds more like you at work and how
            strongly you prefer it. Think of a recent example. There’s no ideal
            score.
          </p>
          <label className={s.select}>
            Practice set{" "}
            <select
              value={form}
              onChange={(e) => reset(Number(e.target.value))}
            >
              {forms.map((f, j) => (
                <option value={j} key={f.name}>
                  {j + 1}. {f.name}
                </option>
              ))}
            </select>
          </label>
          <section className={s.paper}>
            <p aria-live="polite">
              Pair {i + 1} of {pairs.length} · {name}
            </p>
            <progress
              value={answers.length}
              max={pairs.length}
              aria-label="Answered"
            />
            <fieldset key={i}>
              <legend className="sr-only">{pairs[i].join(" or ")}</legend>
              <div className={s.ends}>
                <strong>{pairs[i][0]}</strong>
                <strong>{pairs[i][1]}</strong>
              </div>
              <div className={s.scale}>
                {anchors.map((a, j) => (
                  <label key={a} title={a}>
                    <input
                      type="radio"
                      aria-label={a}
                      name="preference"
                      checked={value === j + 1}
                      onChange={() =>
                        mark((old) => {
                          const copy = old.slice();
                          copy[i] = j + 1;
                          return copy;
                        })
                      }
                    />
                  </label>
                ))}
              </div>
              <div className={s.caps}>
                <span>Left</span>
                <span>Both equally</span>
                <span>Right</span>
              </div>
              <p className={s.chosen} aria-live="polite">
                {value ? anchors[value - 1] : "Select a point on the scale"}
              </p>
            </fieldset>
            <div className={s.row}>
              <button disabled={!i} onClick={() => move(i - 1)}>
                Back
              </button>
              <button
                className="btn"
                disabled={!value}
                onClick={() => {
                  if (i + 1 < pairs.length) move(i + 1);
                  else {
                    finish(true);
                    window.scrollTo(0, 0);
                  }
                }}
              >
                {i + 1 === pairs.length ? "See feedback" : "Next pair →"}
              </button>
            </div>
          </section>
          <p>
            Each set has 12 pairs. Switching sets clears this attempt. Responses
            stay in this tab.
          </p>
        </>
      ) : (
        <>
          <p>
            {name} · Each preference combines two answers. Use the prompts to
            prepare interview examples. This is a practice reflection, not an
            employer rating.
          </p>
          {profile(answers).map((p, j) => (
            <section key={p.title} className={s.result}>
              <h2>
                {p.title} · {p.lean}
              </h2>
              <p>
                {p.split
                  ? "Your preference changed with the situation. What made the difference?"
                  : p.mean === 0
                    ? "Think of a time when one approach worked better than the other."
                    : p.ask}
              </p>
              <details>
                <summary>Review both answers</summary>
                {[j, j + 6].map((k) => (
                  <p key={k}>
                    {pairs[k][0]} / {pairs[k][1]}
                    <br />
                    <b>{anchors[answers[k] - 1]}</b>
                  </p>
                ))}
              </details>
            </section>
          ))}
          <div className={s.row}>
            <button onClick={() => reset(form)}>Retake</button>
            <button
              className="btn"
              onClick={() => reset((form + 1) % forms.length)}
            >
              Next set →
            </button>
          </div>
        </>
      )}
    </main>
  );
}
