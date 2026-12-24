"use client";
import { useRef, useState } from "react";
import { ArrowRight, Check, RotateCcw, X } from "lucide-react";
import { interviews, calculations, judgement } from "./cases";
import s from "./banking.module.css";

export default function Practice({
  track,
}: {
  track: "interview" | "maths" | "judgement";
}) {
  const cases =
    track === "interview"
      ? interviews
      : track === "maths"
        ? calculations
        : judgement;
  const [results, record] = useState<number[]>([]);
  const [choice, select] = useState(-1);
  const [draft, write] = useState("");
  const [review, show] = useState(false);
  const [ticks, tick] = useState([false, false]);
  const [missed, repeat] = useState<number[] | null>(null);
  const title = useRef<HTMLHeadingElement>(null),
    feedback = useRef<HTMLDivElement>(null);
  const order = missed ?? cases.map((_, i) => i);
  const n = results.length;
  const q = cases[order[n]];
  const percent = Math.round(
    (100 * results.reduce((a, b) => a + b, 0)) / (2 * order.length),
  );
  const retry = order.filter((_, i) => results[i] < 2);
  const score =
    q && "answer" in q
      ? q.answer === choice
        ? 2
        : 0
      : ticks.filter(Boolean).length;
  function advance(values: number[], subset: number[] | null) {
    record(values);
    repeat(subset);
    select(-1);
    write("");
    tick([false, false]);
    show(false);
    requestAnimationFrame(() => title.current?.focus());
  }
  return (
    <>
      <section className={s.sheet}>
        <div className={s.progress}>
          <b>
            {q
              ? (missed ? "Retry " : "Question ") +
                (n + 1) +
                " of " +
                order.length
              : "Set complete"}
          </b>
          <progress
            aria-label="Questions completed"
            max={order.length}
            value={n}
          />
          <span>{track === "interview" ? "Self-review" : "Practice"}</span>
        </div>
        {q ? (
          <div className={s.body}>
            <div className={s.topic}>{q.topic}</div>
            <h2 tabIndex={-1} ref={title}>
              {q.prompt}
            </h2>
            {"options" in q ? (
              <div className={s.options}>
                {q.options.map((text, i) => (
                  <button
                    type="button"
                    key={i}
                    aria-pressed={choice === i}
                    onClick={() => select(i)}
                    disabled={review}
                    data-outcome={
                      review
                        ? q.answer === i
                          ? "correct"
                          : choice === i
                            ? "miss"
                            : undefined
                        : undefined
                    }
                  >
                    <b>
                      {review && q.answer === i ? (
                        <Check size={18} />
                      ) : review && choice === i ? (
                        <X size={18} />
                      ) : (
                        "ABCD"[i]
                      )}
                    </b>
                    {text}
                  </button>
                ))}
              </div>
            ) : (
              <>
                <p className={s.follow}>
                  <b>Follow-up</b> {q.follow}
                </p>
                <label className={s.notes}>
                  Your notes (optional)
                  <textarea
                    rows={4}
                    readOnly={review}
                    value={draft}
                    maxLength={3000}
                    onChange={(e) => write(e.target.value)}
                    placeholder="Try answering aloud or jot down your main points here."
                  />
                </label>
              </>
            )}
            {review && (
              <div className={s.review} ref={feedback} tabIndex={-1}>
                <h3>
                  {"options" in q
                    ? score
                      ? "Correct"
                      : "Answer · " + q.options[q.answer]
                    : "Compare your answer"}
                </h3>
                <p>{q.reference}</p>
                {"checks" in q && (
                  <fieldset>
                    <legend>Tick each point you covered</legend>
                    {q.checks.map((text, i) => (
                      <label key={text}>
                        <input
                          type="checkbox"
                          checked={ticks[i]}
                          onChange={() =>
                            tick(ticks.map((b, j) => (i === j ? !b : b)))
                          }
                        />
                        {text}
                      </label>
                    ))}
                  </fieldset>
                )}
              </div>
            )}
            <div className={s.actions}>
              <span>
                {review
                  ? score + " / 2 points"
                  : track === "interview"
                    ? "Two checks per answer"
                    : "Two points per correct answer"}
              </span>
              {review ? (
                <button
                  className="btn"
                  onClick={() => advance([...results, score], missed)}
                >
                  {n === order.length - 1 ? "View results" : "Next question"}
                  <ArrowRight size={17} />
                </button>
              ) : (
                <button
                  className="btn"
                  disabled={"options" in q && choice < 0}
                  onClick={() => {
                    show(true);
                    requestAnimationFrame(() => feedback.current?.focus());
                  }}
                >
                  {track === "interview" ? "Review answer" : "Check answer"}
                  <ArrowRight size={17} />
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className={s.body}>
            <div className={s.topic}>
              {missed
                ? "Retry score"
                : track === "interview"
                  ? "Self-review score"
                  : "Practice score"}
            </div>
            <h2 tabIndex={-1} ref={title}>
              {percent} / 100
            </h2>
            <p>
              {order.length - retry.length} of {order.length} answers earned
              full marks.
            </p>
            <ul className={s.results}>
              {order.map((idx, i) => (
                <li key={idx}>
                  {cases[idx].topic}
                  <b>{results[i]} / 2</b>
                </li>
              ))}
            </ul>
            <div className={s.actions}>
              <button className="btn alt" onClick={() => advance([], null)}>
                <RotateCcw size={16} /> Replay set
              </button>
              {!!retry.length && (
                <button className="btn" onClick={() => advance([], retry)}>
                  Retry missed ({retry.length})<ArrowRight size={17} />
                </button>
              )}
            </div>
          </div>
        )}
      </section>
      <p className={s.footer}>
        {track === "interview"
          ? "No recording or automatic grading. Notes clear when you move on. "
          : ""}
        Switching sets resets this practice. Scores are for this set only.
      </p>
    </>
  );
}
