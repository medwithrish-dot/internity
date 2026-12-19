"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, X } from "lucide-react";
const samples = [
  {
    topic: "Numerical",
    cat: 0,
    title: "How much did revenue grow?",
    context:
      "A campus café took £2,400 in September and £3,000 in October. What was the percentage increase?",
    options: ["20%", "25%", "30%", "60%"],
    answer: 1,
    why: "Revenue rose by £600. Divide by September’s £2,400 to get 0.25, or 25%. Using October as the base would give you 20%.",
  },
  {
    topic: "Verbal",
    cat: 2,
    title: "Does the statement follow?",
    context:
      "Every intern in the Leeds office has a mentor. Some interns with mentors work remotely. Statement - at least one Leeds intern works remotely.",
    options: ["True", "False", "Cannot determine"],
    answer: 2,
    why: "We know some interns work remotely, but we don’t know their office. They could all belong to another team outside Leeds.",
  },
  {
    topic: "Quant",
    cat: 1,
    title: "What are the odds?",
    context:
      "A team has three analysts and two designers. Two people are chosen uniformly at random without replacement. What is the chance both are analysts?",
    options: ["30%", "36%", "40%", "60%"],
    answer: 0,
    why: "The first person has a 3 in 5 chance of being an analyst. That leaves two analysts among four people. Multiply 3/5 by 2/4 to get 30%.",
  },
];
export default function Sampler() {
  const [index, select] = useState(0),
    [answers, set] = useState<Record<number, number>>({});
  const q = samples[index],
    picked = answers[index];
  return (
    <section className="sampler">
      <div>
        <span className="eyebrow">Free sample</span>
        <h2>Try a question</h2>
        <p>
          Choose a topic and get instant feedback. These examples don’t use your
          daily allowance.
        </p>
        <div className="row demoTopics">
          {samples.map((s, j) => (
            <button
              key={s.topic}
              aria-pressed={index === j}
              onClick={() => select(j)}
            >
              {s.topic}
            </button>
          ))}
        </div>
        <Link className="link" href={"/practice?cat=" + q.cat}>
          Practise this topic <ArrowRight size={17} />
        </Link>
      </div>
      <div className="panel">
        <h3>{q.title}</h3>
        <p>{q.context}</p>
        <div className="demoOptions">
          {q.options.map((o, i) => (
            <button
              key={o}
              className={
                picked === undefined
                  ? ""
                  : q.answer === i
                    ? "hit"
                    : picked === i
                      ? "miss"
                      : ""
              }
              disabled={picked !== undefined}
              onClick={() => set({ ...answers, [index]: i })}
            >
              {o}
              {picked !== undefined &&
                (i === q.answer ? (
                  <Check size={17} />
                ) : i === picked ? (
                  <X size={17} />
                ) : null)}
            </button>
          ))}
        </div>
        <div aria-live="polite">
          {picked !== undefined && (
            <div className="notice">
              <b>
                {picked === q.answer
                  ? "Correct"
                  : "Answer · " + q.options[q.answer]}
              </b>
              <p>{q.why}</p>
              <button
                className="link"
                onClick={() => {
                  const copy = { ...answers };
                  delete copy[index];
                  set(copy);
                }}
              >
                Try again
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
