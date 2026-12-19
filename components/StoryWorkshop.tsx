"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Check, Clipboard, Download, PenLine } from "lucide-react";
import { byId } from "@/lib/studio";

const prompts = [
  [
    "Leadership",
    "behavioural-0",
    "Give an example of taking responsibility for a decision, even if you had no title.",
  ],
  [
    "Teamwork",
    "behavioural-8",
    "Think of a moment when you helped someone contribute to the team.",
  ],
  [
    "Priorities",
    "behavioural-4",
    "Choose a clash between two genuine commitments and explain what you protected.",
  ],
  [
    "Quality",
    "behavioural-5",
    "Pick an error that would have mattered if nobody had spotted it.",
  ],
];
const steps = [
  [
    "Situation",
    "What was happening and why did it matter?",
    "Our student film night had more sign-ups than seats two days before the event.",
  ],
  [
    "Task",
    "Which part were you responsible for?",
    "I was responsible for getting everyone a confirmed slot within our existing budget.",
  ],
  [
    "Action",
    "What did you do yourself, and why?",
    "I checked the booking sheet, found that the room was free later and agreed a second showing with the venue. I asked students to choose a slot so nobody made a wasted trip.",
  ],
  [
    "Result",
    "What changed, and what would you do next time?",
    "Everyone who replied received a seat. I added a capacity check to our next sign-up form.",
  ],
];
export default function StoryWorkshop() {
  const [choice, pick] = useState(0),
    [drafts, setDrafts] = useState(() => prompts.map(() => ["", "", "", ""])),
    [status, copyStatus] = useState("");
  const parts = drafts[choice];
  function write(next: string[]) {
    setDrafts((old) => old.map((p, i) => (i === choice ? next : p)));
  }
  const draft = parts.map((x) => x.trim()).filter(Boolean),
    answer = draft.join(" "),
    words = answer ? answer.split(/\s+/).length : 0;
  const [, id, tip] = prompts[choice],
    q = byId(id)!;
  const notes = [
    q.prompt,
    "",
    ...steps.map(([step], i) => step + "\n" + parts[i].trim()),
    "",
    answer,
  ].join("\n\n");
  return (
    <main className="wrap workspace stack">
      <div className="interviewIntro">
        <h1>STAR workshop</h1>
        <p>
          Choose a theme and build your answer in four parts. Each theme has its
          own draft. Download your notes before leaving.
        </p>
      </div>
      <div className="filters row">
        {prompts.map(([name], i) => (
          <button
            key={name}
            aria-pressed={choice === i}
            onClick={() => {
              pick(i);
              copyStatus("");
            }}
          >
            {name}
            {drafts[i].some((v) => v.trim()) ? " · Draft" : ""}
          </button>
        ))}
      </div>
      <div className="studioGrid">
        <div className="panel stack storyForm">
          <h2>{q.prompt}</h2>
          <p>{tip}</p>
          {steps.map(([name, help], i) => (
            <label key={name}>
              <span className="row spread">
                <b>
                  <span className="storyStep">{name[0]}</span> {name}
                </b>
                {parts[i].trim() && <Check className="good" size={18} />}
              </span>
              <textarea
                rows={i === 2 ? 4 : 2}
                maxLength={i === 2 ? 1600 : 700}
                value={parts[i]}
                onChange={(e) => {
                  write(parts.map((v, k) => (i === k ? e.target.value : v)));
                  copyStatus("");
                }}
                placeholder={help}
              />
            </label>
          ))}
          <button
            className="link error"
            disabled={!words}
            onClick={() => {
              if (confirm("Clear all four parts of this story?")) {
                write(["", "", "", ""]);
                copyStatus("");
              }
            }}
          >
            Clear draft
          </button>
        </div>
        <aside className="stack storySummary">
          <section className="panel stack">
            <h3 className="row">
              <PenLine size={18} />
              Your answer
            </h3>
            <div className="row spread">
              <b>{draft.length} / 4 parts</b>
              <small>
                {words} words · about {Math.ceil(words / 2)} seconds at 120 wpm
              </small>
            </div>
            <div className="progress">
              <div style={{ width: 25 * draft.length + "%" }} />
            </div>
            <p className="answerCopy">
              {answer ||
                "As you write, the four parts will come together here."}
            </p>
            {words > 0 && (
              <>
                <p className="notice">
                  {!parts[2].trim()
                    ? "Add a decision you made independently."
                    : !parts[3].trim()
                      ? "Finish with a result you can back up."
                      : words > 240
                        ? "This may run over two minutes. Try shortening the background."
                        : "Read it aloud. Check that someone outside your course would understand your contribution."}
                </p>
                <div className="row">
                  <button
                    className="btn alt"
                    onClick={async () => {
                      try {
                        await navigator.clipboard.writeText(answer);
                        copyStatus("Answer copied");
                      } catch {
                        copyStatus("Select the answer to copy manually.");
                      }
                    }}
                  >
                    <Clipboard size={16} />
                    Copy
                  </button>
                  <a
                    href={
                      "data:text/plain;charset=utf-8," +
                      encodeURIComponent(notes)
                    }
                    className="link"
                    download="story.txt"
                  >
                    <Download size={16} />
                    Download notes
                  </a>
                </div>
                {status && <small role="status">{status}</small>}
              </>
            )}
            <Link
              className="btn"
              href={"/interviews/studio?q=" + q.id}
              target="_blank"
              rel="noopener noreferrer"
            >
              Rehearse in a new tab <ArrowRight size={16} />
            </Link>
          </section>
          <details className="panel">
            <summary>Worked example · organising an event</summary>
            {steps.map(([name, , example]) => (
              <div key={name} style={{ marginTop: 12 }}>
                <b>{name}</b>
                <p>{example}</p>
              </div>
            ))}
            <p style={{ marginTop: 12 }}>
              This is a fictional example. Use your own experience and only
              include numbers you can explain.
            </p>
          </details>
        </aside>
      </div>
    </main>
  );
}
