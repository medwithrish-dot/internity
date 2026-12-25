"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, X } from "lucide-react";
const samples = [
  {
    topic: "Sequence",
    href: "/games/markets/quant?drill=sequences",
    title: "What comes next?",
    context: "Find the missing term without a calculator.",
    series: [0, 0, 2, 8, 22, 52, 114],
    options: ["236", "238", "240", "242"],
    answer: 2,
    why: "Double each term, then add the next even number, starting at zero. From 22, that gives 44 + 8 = 52, then 104 + 10 = 114. The next term is 228 + 12 = 240. Equivalently, term n is 2ⁿ − 2n, starting at n = 1.",
  },
  {
    topic: "Banking",
    href: "/games/banking?drill=maths",
    title: "What is the offer premium?",
    context:
      "A buyer values a company at 9× recurring EBITDA. Reported EBITDA of £52m includes a one-off £4m gain. The company has £72m of debt, £24m of cash and 40m shares trading at £8. What premium does the offer imply?",
    options: ["12.5%", "20%", "31.25%", "35%"],
    answer: 1,
    why: "Recurring EBITDA is £48m, so enterprise value is £432m. Deduct £48m of net debt to get £384m of equity. That’s £9.60 per share, 20% above £8.",
  },
  {
    topic: "Verbal",
    href: "/games/reasoning?drill=verbal",
    title: "Does the statement follow?",
    context:
      "The fund can invest in a private firm only if the committee approves it. No firm under investigation can receive approval. The fund invested in Marlow today. Must Marlow have been free of investigation when it received approval?",
    options: ["True", "False", "Cannot determine"],
    answer: 0,
    why: "Investment required approval, which rules out an investigation at the time of approval. The rules tell us nothing about Marlow’s status today.",
  },
  {
    topic: "Quant",
    href: "/games/markets/quant?drill=sequences",
    title: "Which value completes the cycle?",
    context: "The same four operations repeat in order.",
    series: [29.5, 28.5, 57, 60, 15, 14, 28, 31],
    options: ["6.75", "7.5", "8.25", "7.75"],
    answer: 3,
    why: "Subtract 1, multiply by 2, add 3, then divide by 4. The first cycle takes 29.5 to 15. The second ends at 31 ÷ 4 = 7.75.",
  },
];
export default function Sampler() {
  const [index, select] = useState(0),
    [answers, set] = useState<Record<number, number>>({});
  const q = samples[index],
    picked = answers[index];
  return (
    <section className="sampler" id="sample">
      <div>
        <span className="eyebrow">Free sample</span>
        <h2>Try a question</h2>
        <p>
          Pick an answer to see the reasoning. These samples are free and
          don’t count towards your daily question bank limit.
        </p>
        <p className="sampleLimit">
          <strong>Free question bank</strong><br />
          5 questions a day as a guest, or 7 with a free account.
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
        <Link className="link" href={q.href}>
          Practise this topic <ArrowRight size={17} />
        </Link>
      </div>
      <div className="panel">
        <h3>{q.title}</h3>
        <p>{q.context}</p>
        {q.series && (
          <div className="sampleSeries" aria-label="Sequence">
            {q.series.map((term, i) => (
              <span key={i}>{term}</span>
            ))}
            <strong>?</strong>
          </div>
        )}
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
