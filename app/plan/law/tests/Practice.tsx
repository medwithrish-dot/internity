"use client";
import { useState } from "react";
import s from "../stages.module.css";
const sets: [string, string, string[], number, string][][] = [
  [
    [
      "Deduction",
      "Every acquisition above £5m goes to committee. The committee reviewed North. Does it follow that North was above £5m?",
      ["Yes", "No"],
      1,
      "Other deals can reach committee too. A £4m transaction referred for its unusual terms is a counterexample.",
    ],
    [
      "Assumption",
      "‘Move the filing deadline forward a day so the team has time to fix errors before submission.’ Which assumption makes the proposed buffer useful?",
      [
        "The current process always produces errors",
        "Everyone works on site",
        "Corrections can be made in the extra time",
      ],
      2,
      "If no corrections can be made during that interval, the proposed buffer loses its purpose. Errors need only be possible.",
    ],
    [
      "Inference",
      "A survey of 80 trainees found that 50 preferred a secondment and 45 preferred an earlier qualification decision. Could exactly 12 have wanted both?",
      ["Yes", "No", "There is too little information"],
      1,
      "The two preferences total 95 selections. Even if all 80 trainees selected something, at least 15 must have selected both.",
    ],
    [
      "Evaluate an argument",
      "Should a firm pilot a shorter client update? Which fact most directly supports a pilot?",
      [
        "In a trial, more recipients identified the deadline correctly with the shorter draft",
        "The partner prefers short emails",
        "Three competitors have new branding",
      ],
      0,
      "The trial measures a client outcome. Check whether recipients and subjects were comparable before recommending a full rollout.",
    ],
  ],
  [
    [
      "Priorities",
      "At 10:00 a supervisor requests research by noon. You also find a missing signature on a document due at 10:30. Choose the best first move.",
      [
        "Finish research to protect the noon deadline",
        "Alert the signing lead with the missing item and deadline, then confirm the research plan",
        "Ask the client to sign a replacement yourself",
      ],
      1,
      "The signing lead can address the urgent dependency. Confirming the second commitment makes the trade-off visible without assuming authority.",
    ],
    [
      "Numerical insight",
      "A fixed fee of £18,000 covers 90 hours. The team has used 54 hours and completed 45% of the work. At the same pace, how many hours above budget will the team finish?",
      ["24", "36", "30"],
      2,
      "54 hours covers 45%, so the full job would take 120 hours. Deduct the 90 hours budgeted. The fee does not affect the hours.",
    ],
    [
      "Written precision",
      "A client asks if a transaction can close. One consent is unsigned. Which opening conveys the position most accurately?",
      [
        "We still need the landlord’s signed consent. We have asked for it by 3 pm and will update you then.",
        "Completion looks likely.",
        "Consent has been requested, so we can close.",
      ],
      0,
      "The first version distinguishes an outstanding condition from the action taken and commits to an update.",
    ],
    [
      "Adapting to feedback",
      "Your supervisor says your note buries the commercial risk. There are ten minutes left. What do you change first?",
      [
        "Add a glossary",
        "Move the decision, exposure and deadline to the top, then verify the figures",
        "Remove all qualifications",
      ],
      1,
      "Start with what the reader needs to decide and retain qualifications that affect that decision.",
    ],
  ],
  [
    [
      "Inbox triage",
      "The partner is unavailable. A draft attached to an unsent client email contains comments on another matter. What do you do first?",
      [
        "Remove visible comments and send",
        "Send a warning in a second email",
        "Hold the draft, alert the responsible team and check the clean version before release",
      ],
      2,
      "The material is still contained. A verified clean document matters more than preserving the original send time.",
    ],
    [
      "Resource planning",
      "Two reviewers each clear 12 files an hour. A third reviewer checks one in four files at three checks an hour. Starting with a large backlog, how many files per hour can the whole process sustain?",
      ["12", "24", "27"],
      0,
      "Three checks support 12 files. The initial reviewers can process 24, so unchecked work will accumulate at that pace.",
    ],
    [
      "Collaboration",
      "An overseas colleague flags a translation difference just before a call. You cannot read the original. What is the best response?",
      [
        "Use the last English draft without qualification",
        "Request the exact disputed text and its practical effect, and flag the open point to the call lead",
        "Cancel all meetings for the day",
      ],
      1,
      "The team needs a clear boundary between agreed points and those awaiting local confirmation.",
    ],
    [
      "Reviewing evidence",
      "Client complaints fell from 12 in 300 files to 9 in 180. Which update is accurate?",
      [
        "Frequency fell by 25% per file",
        "The rate rose by one percentage point",
        "The rate did not change",
      ],
      1,
      "The number fell, but the rates were 4% and 5%. Check whether the mix of work changed before attributing the increase to the team.",
    ],
  ],
];
export default function Practice({ id }: { id: number }) {
  const [answers, set] = useState<number[]>([]),
    [index, go] = useState(0),
    bank = sets[id],
    item = bank[index],
    chosen = answers[index];
  if (!item)
    return (
      <section className={s.card}>
        <h2>
          {answers.filter((a, i) => bank[i][3] === a).length} of {bank.length}{" "}
          correct
        </h2>
        {bank.map(([label, , , correct, why], i) => (
          <details key={label}>
            <summary>
              {label} · {answers[i] === correct ? "Correct" : "Review"}
            </summary>
            <p>{why}</p>
          </details>
        ))}
        <button
          onClick={() => {
            set([]);
            go(0);
          }}
        >
          Try again
        </button>
      </section>
    );
  const [topic, prompt, choices, right, why] = item;
  return (
    <section className={s.card}>
      <small>
        {index + 1} / {bank.length}
      </small>
      <h2 aria-live="polite">{topic}</h2>
      <p>{prompt}</p>
      {choices.map((choice, i) => (
        <button
          key={choice}
          aria-pressed={chosen === i}
          data-right={chosen !== undefined && i === right}
          disabled={chosen !== undefined}
          onClick={() => set([...answers, i])}
        >
          {choice}
        </button>
      ))}
      {chosen !== undefined && (
        <>
          <p role="status">
            <strong>{chosen === right ? "Correct. " : "Review this. "}</strong>
            {why}
          </p>
          <button onClick={() => go(index + 1)}>
            {index + 1 === bank.length ? "See results" : "Next question"} →
          </button>
        </>
      )}
    </section>
  );
}
