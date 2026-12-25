"use client";
import { useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  ArrowLeft,
  ArrowRight,
  GripVertical,
} from "lucide-react";
import s from "../mocks.module.css";
import f from "./papers.module.css";

const scenarios = [
  {
    title: "A new responsibility",
    prompt:
      "A fund is testing a dashboard that estimates clients’ exposure to currency movements. The team needs a volunteer to lead the pilot. You know the holdings data but have never led a pilot. Your regular report is also due this week.",
    responses: [
      "Volunteer and agree on scope, protected time and a review with an experienced colleague.",
      "Offer to own the test cases alongside a colleague who has led a pilot before.",
      "Ask to observe this pilot and take responsibility for a later one.",
      "Decline straight away so your usual schedule stays unchanged.",
      "Commit to the launch date and start building before checking how much work is involved.",
    ],
    rationale:
      "A strong response combines initiative with a realistic delivery plan. Sharing the pilot is a credible alternative. Observing offers less ownership. Declining protects the existing report but misses a chance to discuss capacity. An unchecked commitment puts both deadlines at risk.",
  },
  {
    title: "Two performance figures",
    prompt:
      "An investment committee pack reports a 6.8% return. The signed valuation report shows 5.9%. The meeting starts in 25 minutes. You are responsible for checking the pack, but only your manager can approve changes.",
    responses: [
      "Flag the discrepancy immediately, hold the slide and check dates and fee treatment with the report owner.",
      "Ask the manager to remove the slide pending a reconciliation and agree a follow-up time.",
      "Check the workbook alone for ten minutes before alerting anyone.",
      "Replace the figure yourself with the signed number without checking the reporting periods.",
      "Leave the slide in circulation and raise the issue only if someone asks.",
    ],
    rationale:
      "First prevent a disputed figure from influencing the meeting. Early escalation leaves time to reconcile. Removing the slide with approval is a useful fallback. A private check delays that warning. Editing without sign-off risks mixing definitions, and silence leaves the inconsistency unresolved.",
  },
];
const scales = [
  [
    "When a new deadline arrives, I prefer to…",
    "Take on the new request and reorganise",
    "Protect existing commitments first",
  ],
  [
    "When testing an idea, I prefer to…",
    "Draft a prototype alone",
    "Build the first version with a colleague",
  ],
  [
    "When a client asks a difficult question, I prefer to…",
    "Explain my initial thinking aloud",
    "Check my reasoning before responding",
  ],
  [
    "When I join a project, I prefer to…",
    "Learn an unfamiliar part of the work",
    "Use skills I already know well",
  ],
  [
    "When reviewing results, I prefer to…",
    "Start with the individual entries",
    "Start with the overall trend",
  ],
  [
    "When a plan changes, I prefer to…",
    "Test an alternative quickly",
    "Map the consequences before changing course",
  ],
];
function Ranking({ index, next }: { index: number; next: () => void }) {
  const item = scenarios[index];
  const [order, reorder] = useState([2, 4, 1, 3, 0]);
  const [review, compare] = useState(false);
  function move(from: number, to: number) {
    if (
      review ||
      !Number.isInteger(from) ||
      from === to ||
      from < 0 ||
      from >= order.length ||
      to < 0 ||
      to >= order.length
    )
      return;
    const update = [...order];
    const [id] = update.splice(from, 1);
    update.splice(to, 0, id);
    reorder(update);
  }
  return (
    <div className={s.card}>
      <span className={s.kicker}>
        Scenario {index + 1} of {scenarios.length}
      </span>
      <h2 className={f.title}>{item.title}</h2>
      <p>{item.prompt}</p>
      <p>
        Rank the actions from most to least appropriate. Drag a row or use the
        arrows.
      </p>
      <ol className={f.ranking}>
        {order.map((id, i) => (
          <li
            key={id}
            draggable={!review}
            onDragStart={(e) =>
              e.dataTransfer.setData("application/x-internity-rank", String(i))
            }
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              const from = e.dataTransfer.getData(
                "application/x-internity-rank",
              );
              if (from !== "") move(Number(from), i);
            }}
          >
            <b>{i + 1}</b>
            <div>
              {item.responses[id]}
              {review && <small>Suggested position {id + 1}</small>}
            </div>
            {!review && (
              <div className={f.movers}>
                <button
                  disabled={!i}
                  aria-label={"Move action " + (i + 1) + " up"}
                  onClick={() => move(i, i - 1)}
                >
                  <ArrowUp size={17} />
                </button>
                <GripVertical size={16} aria-hidden />
                <button
                  disabled={i === order.length - 1}
                  aria-label={"Move action " + (i + 1) + " down"}
                  onClick={() => move(i, i + 1)}
                >
                  <ArrowDown size={17} />
                </button>
              </div>
            )}
          </li>
        ))}
      </ol>
      {review && (
        <div className={f.feedback} role="status">
          <b>One defensible ranking</b>
          <p>{item.rationale}</p>
          <small>
            Use this reasoning to compare trade-offs. Employers may weigh them
            differently.
          </small>
        </div>
      )}
      <div className={s.buttons}>
        {review ? (
          <>
            <button className={s.primary} onClick={next}>
              {index === 0 ? "Next scenario" : "Work preferences"}{" "}
              <ArrowRight size={16} />
            </button>
            <button className={s.secondary} onClick={() => compare(false)}>
              Adjust order
            </button>
          </>
        ) : (
          <button className={s.primary} onClick={() => compare(true)}>
            Compare ranking
          </button>
        )}
      </div>
    </div>
  );
}
function Preferences({ exit }: { exit: () => void }) {
  const [ratings, setRatings] = useState(() => scales.map(() => 3));
  const [review, finish] = useState(false);
  function update(i: number, v: number) {
    setRatings(ratings.map((r, n) => (n === i ? v : r)));
  }
  return (
    <div className={s.card}>
      <h2>{review ? "Your work preferences" : "How do you prefer to work?"}</h2>
      <p>
        {review
          ? "For each preference, think of a time when the other approach would have helped. Choose one example to discuss in an interview."
          : "Choose a position between the two approaches. Leave the slider in the middle if it depends on the situation. There is no score for this exercise."}
      </p>
      {scales.map(([prompt, left, right], i) => (
        <div className={f.scale} key={prompt}>
          <b>{prompt}</b>
          {review ? (
            <p>
              {ratings[i] === 3
                ? "It depends on the situation"
                : (Math.abs(ratings[i] - 3) > 1
                    ? "Strong preference"
                    : "Slight preference") +
                  " · " +
                  (ratings[i] < 3 ? left : right)}
            </p>
          ) : (
            <>
              <input
                aria-label={prompt}
                type="range"
                min="1"
                max="5"
                step="1"
                value={ratings[i]}
                aria-valuetext={
                  ratings[i] === 3
                    ? "Depends on the situation"
                    : (Math.abs(ratings[i] - 3) > 1 ? "Strongly" : "Slightly") +
                      " towards " +
                      (ratings[i] < 3 ? left : right)
                }
                onChange={(e) => update(i, Number(e.target.value))}
              />
              <div>
                <span>{left}</span>
                <span>{right}</span>
              </div>
            </>
          )}
        </div>
      ))}
      <div className={s.buttons}>
        {review ? (
          <>
            <button className={s.primary} onClick={exit}>
              Back to finance papers
            </button>
            <button className={s.secondary} onClick={() => finish(false)}>
              Adjust preferences
            </button>
          </>
        ) : (
          <button
            className={s.primary}
            onClick={() => {
              finish(true);
              window.scrollTo(0, 0);
            }}
          >
            Review preferences
          </button>
        )}
      </div>
    </div>
  );
}
export default function WorkStyle({ exit }: { exit: () => void }) {
  const [index, setIndex] = useState(0);
  return (
    <section className={s.exam}>
      <button className={s.action} onClick={exit}>
        <ArrowLeft size={16} /> All finance papers
      </button>
      <h1>Workplace judgement</h1>
      {index < scenarios.length ? (
        <Ranking
          key={index}
          index={index}
          next={() => {
            setIndex(index + 1);
            window.scrollTo(0, 0);
          }}
        />
      ) : (
        <Preferences exit={exit} />
      )}
    </section>
  );
}
