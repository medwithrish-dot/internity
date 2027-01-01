"use client";
import { useState } from "react";
import { profile } from "@/lib/workStyles";
import s from "./style.module.css";

// Paired observations use opposite polarity six questions apart.
export const tradeoffs = [
  [
    "I ask a teammate to challenge my plan before I commit.",
    "I take responsibility for making a first decision the team can build on.",
  ],
  [
    "I compare earlier cases to find out what we might miss.",
    "I run a small trial to learn what the records cannot show.",
  ],
  [
    "I protect time for the work I have promised another team.",
    "I move time to a new issue before it becomes urgent.",
  ],
  [
    "I write down my objection so I can explain it precisely.",
    "I raise my objection in the meeting so others can build on it.",
  ],
  [
    "I trace an unusual figure back to the original record.",
    "I check whether that figure could change our recommendation.",
  ],
  [
    "I improve the team’s existing process so everyone can reuse it.",
    "I compare a different process against the team’s current one.",
  ],
  [
    "I sometimes spend too long solving a problem on my own.",
    "I sometimes wait for agreement when I could decide myself.",
  ],
  [
    "I sometimes begin testing before I have read enough background.",
    "I sometimes keep researching when a trial would settle the question.",
  ],
  [
    "I sometimes change priorities before others finish their work.",
    "I sometimes stick to a schedule after its purpose has changed.",
  ],
  [
    "I sometimes talk through an idea before I have found the main point.",
    "I sometimes wait to speak until the discussion has moved on.",
  ],
  [
    "I sometimes miss an exception because I see the overall pattern first.",
    "I sometimes lose sight of the decision while I check details.",
  ],
  [
    "I sometimes switch methods before the current one has had a fair test.",
    "I sometimes reuse a familiar approach when a fresh one would help.",
  ],
];
const anchors = [
  "Strongly left",
  "Mostly left",
  "Slightly left",
  "Both equally",
  "Slightly right",
  "Mostly right",
  "Strongly right",
];
export default function AfterMock() {
  const [i, move] = useState(0),
    [answers, set] = useState<number[]>([]);
  const pair = tradeoffs[i],
    value = answers[i];
  return (
    <details className={s.after}>
      <summary>
        Next · Work preferences <small>12 pairs · Unscored</small>
      </summary>
      {pair ? (
        <div className={s.paper}>
          <p>
            {i + 1} of 12 · Which sounds more like you?{" "}
            {i >= 6
              ? "Think about a habit you can overdo."
              : "Think of what you usually do under pressure."}
          </p>
          <progress
            max={12}
            value={answers.length}
            aria-label="Pairs answered"
          />
          <fieldset key={i}>
            <legend className="sr-only">{pair.join(" or ")}</legend>
            <div className={s.ends}>
              <strong>{pair[0]}</strong>
              <strong>{pair[1]}</strong>
            </div>
            <div className={s.scale}>
              {anchors.map((a, j) => (
                <label key={a}>
                  <input
                    type="radio"
                    aria-label={a}
                    name="after-mock"
                    checked={value === j + 1}
                    onChange={() => {
                      const copy = answers.slice();
                      copy[i] = j + 1;
                      set(copy);
                    }}
                  />
                </label>
              ))}
            </div>
            <div className={s.caps}>
              <span>Left</span>
              <span>Equal</span>
              <span>Right</span>
            </div>
            <p aria-live="polite">
              {anchors[value - 1] ?? "Choose a point on the scale"}
            </p>
          </fieldset>
          <div className={s.row}>
            <button className="link" disabled={!i} onClick={() => move(i - 1)}>
              Back
            </button>
            <button
              className="btn"
              disabled={!value}
              onClick={() => move(i + 1)}
            >
              {i === 11 ? "See preferences" : "Next pair"}
            </button>
          </div>
        </div>
      ) : (
        <div className={s.paper}>
          <h3>Your work preferences</h3>
          <p>
            Each reflection pairs a useful habit with a possible downside. Your
            mock score stays the same. Treat these as prompts for examples, not
            a personality diagnosis.
          </p>
          {profile(answers).map((row, j) => (
            <details className={s.result} key={j}>
              <summary>
                {row.title} ·{" "}
                {row.split ? "Depends on the situation" : row.lean}
              </summary>
              {[j, j + 6].map((k) => (
                <p key={k}>
                  <strong>{anchors[answers[k] - 1]}</strong> ·{" "}
                  {answers[k] === 4
                    ? tradeoffs[k].join(" / ")
                    : tradeoffs[k][Number(answers[k] > 4)]}
                </p>
              ))}
              <p>
                {row.split
                  ? "What changed between the two situations?"
                  : !row.mean
                    ? "When did one approach work better than the other?"
                    : row.ask}
              </p>
            </details>
          ))}
          <button className="link" onClick={() => move(0)}>
            Review choices
          </button>
        </div>
      )}
    </details>
  );
}
