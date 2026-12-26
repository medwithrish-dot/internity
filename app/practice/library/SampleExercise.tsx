"use client";

import { useState } from "react";
import {
  categories,
  practiceLevels,
  right,
  type Question as Item,
} from "@/lib/types";
import Question from "@/components/Question";

// This component receives only the public daily samples, never a test session.
export default function SampleExercise({ q }: { q: Item }) {
  const [answer, setAnswer] = useState("");
  const [checked, check] = useState(false);
  return (
    <article className="panel exercise stack" aria-label={q.skill}>
      <div className="row">
        <span className="eyebrow">{q.skill}</span>
        <small>
          {categories[q.cat]} · {practiceLevels[q.level]}
        </small>
      </div>
      <Question q={q} />
      <form
        className="stack"
        onSubmit={(event) => {
          event.preventDefault();
          if (answer.trim()) check(true);
        }}
      >
        {q.choices ? (
          <fieldset className="stack" disabled={checked}>
            <legend className="sr-only">Choose your answer</legend>
            {q.choices.map((choice) => (
              <label key={choice} className="sampleOption">
                <input
                  type="radio"
                  name="choice"
                  checked={choice === answer}
                  onChange={() => setAnswer(choice)}
                />
                {choice}
              </label>
            ))}
          </fieldset>
        ) : (
          <label>
            Answer {q.unit && "(" + q.unit + ")"}
            <input
              type="text"
              inputMode="decimal"
              maxLength={48}
              disabled={checked}
              value={answer}
              onChange={(event) => setAnswer(event.target.value)}
            />
          </label>
        )}
        {checked ? (
          <div className="notice" role="status">
            <b>
              {right(q, answer.trim())
                ? "Correct"
                : "Answer · " + q.key + (q.unit ? " " + q.unit : "")}
            </b>
            <p>{q.why}</p>
            <button
              type="button"
              className="link"
              onClick={() => {
                setAnswer("");
                check(false);
              }}
            >
              Try again
            </button>
          </div>
        ) : (
          <button className="btn" type="submit" disabled={!answer.trim()}>
            Check answer
          </button>
        )}
      </form>
    </article>
  );
}
