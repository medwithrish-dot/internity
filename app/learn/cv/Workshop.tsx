"use client";
import { useState, useRef } from "react";
import {
  Check,
  Clipboard,
  Lightbulb,
  PencilLine,
  Search,
  ShieldCheck,
} from "lucide-react";
import { reviewBullet, roles, type Role } from "./feedback";
import s from "./cv.module.css";
import Tailor, { type Options } from "./Tailor";

const examples = [
  {
    label: "Finance",
    topic: "Society budget",
    before: "Helped with finance for the economics society.",
    action: "Compared three venue quotes",
    method: "in Excel, including VAT and cancellation fees,",
    outcome: "so the committee could choose a venue within its £900 budget.",
    reason:
      "The £900 figure describes the spending limit. The comparison shows how financial judgement informed a decision without claiming a saving.",
  },
  {
    label: "Technology",
    topic: "Coursework project",
    before: "Worked on a Python group project and fixed bugs.",
    action: "Traced duplicate bookings",
    method: "to a missing date check in our Python app",
    outcome:
      "and added a regression test that fails if the same slot is booked twice.",
    reason:
      "The writer owns a particular fix and explains how they tested it. The word “our” credits the wider team.",
  },
  {
    label: "Part-time work",
    topic: "Weekend café shifts",
    before: "Responsible for customer service and teamwork.",
    action: "Designed a handover sheet",
    method: "with the shift supervisor to track uncollected orders,",
    outcome: "which the weekend team used at each shift change.",
    reason:
      "A change to a routine can show initiative. The team’s use of the sheet is observable evidence, even without a measured time saving.",
  },
  {
    label: "Leadership",
    topic: "Peer mentoring",
    before: "Developed leadership skills as a peer mentor.",
    action: "Paired first-year students with mentors",
    method: "by matching timetables and subject interests,",
    outcome:
      "then arranged a second session for students who missed induction.",
    reason:
      "The two actions show how the mentor organised people and spotted a gap. They make no assumption about how much anyone learnt.",
  },
];
const checks = [
  "I can distinguish my work from what the team did.",
  "I can explain the method and show an example if asked.",
  "Every claim is accurate, including any figures and dates.",
  "This bullet helps answer a requirement in the vacancy.",
];

export function Examples() {
  const [index, select] = useState(0);
  const ex = examples[index];
  return (
    <section className={s.examples} aria-label="Worked CV examples">
      <div className={s.switcher} role="group" aria-label="Example background">
        {examples.map((e, i) => (
          <button
            key={e.label}
            onClick={() => select(i)}
            aria-pressed={i === index}
          >
            {e.label}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <div className={s.before}>
          <span>Before · {ex.topic}</span>
          <p>{ex.before}</p>
        </div>
        <div className={s.after}>
          <span>After</span>
          <p>
            <mark>{ex.action}</mark> <mark>{ex.method}</mark>{" "}
            <mark>{ex.outcome}</mark>
          </p>
        </div>
        <div className={s.legend}>
          <span>Action</span>
          <span>Method</span>
          <span>Result or follow-up</span>
        </div>
        <p className={s.comment}>{ex.reason}</p>
      </div>
      <small>
        Illustrative examples. Use only facts from your own experience.
      </small>
    </section>
  );
}

export default function Workshop({
  options,
  children,
}: {
  options: Options;
  children: React.ReactNode;
}) {
  const [role, setRole] = useState<Role>(
    options.paths.find((p) => p.id === options.initialId)?.area ?? "Any role",
  );
  const [requirement, setRequirement] = useState("");
  const [draft, setDraft] = useState("");
  const [active, setActive] = useState(false);
  const [checksDone, setChecks] = useState<number[]>([]);
  const [copyState, copied] = useState("");
  const input = useRef<HTMLTextAreaElement>(null);
  const feedback = useRef<HTMLDivElement>(null);
  const { words, notes } = reviewBullet(draft, role, requirement);
  function revised() {
    setChecks([]);
    copied("");
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(draft.trim());
      copied("Bullet copied");
    } catch {
      input.current?.focus();
      input.current?.select();
      copied("Text selected. Use your device’s Copy command.");
    }
  }
  return (
    <>
      <section id="workshop" className={s.section}>
        <div className={s.sectionTitle}>
          <span>01</span>
          <div>
            <h2>Write one bullet</h2>
            <p>
              Pick one task you could explain in an interview. Start rough and
              revise as you go.
            </p>
          </div>
        </div>
        <div className={s.workshop}>
          <div>
            <div className={s.fields}>
              <label>
                Role area
                <select
                  value={role}
                  onChange={(e) => {
                    setRole(e.target.value as Role);
                    revised();
                  }}
                >
                  {Object.keys(roles).map((name) => (
                    <option key={name}>{name}</option>
                  ))}
                </select>
              </label>
              <label>
                Vacancy skill <small>Optional</small>
                <input
                  value={requirement}
                  placeholder={
                    role === "Finance"
                      ? "e.g. financial analysis"
                      : role === "Technology"
                        ? "e.g. software testing"
                        : "e.g. planning"
                  }
                  maxLength={70}
                  onChange={(e) => {
                    setRequirement(e.target.value);
                    revised();
                  }}
                />
              </label>
            </div>
            <label className={s.draft}>
              Your bullet
              <textarea
                ref={input}
                rows={5}
                autoComplete="off"
                spellCheck={false}
                placeholder="What did you do? How did you do it? What happened next?"
                value={draft}
                maxLength={700}
                onChange={(e) => {
                  setDraft(e.target.value);
                  if (!e.target.value.trim()) setActive(false);
                  revised();
                }}
              />
            </label>
            <div className={s.meta}>
              <span>
                {words} {words === 1 ? "word" : "words"}
              </span>
              <span>{draft.length} / 700 characters</span>
            </div>
            <div className={s.actions}>
              <button
                className="btn"
                disabled={!words}
                onClick={() => {
                  setActive(!active);
                  if (!active && window.matchMedia("(max-width:900px)").matches)
                    requestAnimationFrame(() => {
                      feedback.current?.focus({ preventScroll: true });
                      feedback.current?.scrollIntoView({ block: "start" });
                    });
                }}
                aria-controls="feedback"
                aria-expanded={active && !!words}
              >
                <Search size={17} />
                {active ? "Hide feedback" : "Review bullet"}
              </button>
              <button className="btn alt" onClick={copy} disabled={!words}>
                <Clipboard size={17} />
                Copy bullet
              </button>
            </div>
            <div role="status" className={s.status}>
              {copyState}
            </div>
            <p className={s.privacy}>
              <ShieldCheck size={17} />
              The workshop checks text on this page. It does not send or save
              your draft. Leave out names, contact details and confidential
              figures. Copy your work before leaving.
            </p>
          </div>
          <div
            id="feedback"
            ref={feedback}
            tabIndex={-1}
            className={s.feedback}
          >
            {active && words > 0 ? (
              <>
                <h3>
                  <PencilLine size={19} /> Editing notes
                </h3>
                <p role="status">
                  These writing prompts update as you edit. They cannot verify
                  facts or predict a recruiter’s decision.
                </p>
                <details>
                  <summary>Preview your bullet on a CV</summary>
                  <article className={s.sheet}>
                    <b>Work experience</b>
                    <header>
                      <strong>Organisation</strong>
                      <time>Start – End</time>
                    </header>
                    <footer>
                      <em>Your role</em>
                      <em>Location</em>
                    </footer>
                    <ul>
                      <li>{draft.trim()}</li>
                    </ul>
                  </article>
                  <a href="#template" className="link">
                    View the full layout →
                  </a>
                </details>
                {notes.map(({ topic, detail, kind }) => (
                  <div key={topic} data-kind={kind}>
                    <b>{topic}</b>
                    <p>{detail}</p>
                  </div>
                ))}
              </>
            ) : (
              <>
                <h3>
                  <Lightbulb size={20} /> Find the evidence
                </h3>
                <p>
                  Imagine an interviewer asking how you did the work. Use the
                  answers to draft your first line.
                </p>
                <ol>
                  <li>
                    <b>What did you own?</b>
                    {roles[role].action}
                  </li>
                  <li>
                    <b>How did you do it?</b>
                    {roles[role].method}
                  </li>
                  <li>
                    <b>What changed?</b>
                    {roles[role].result}
                  </li>
                </ol>
              </>
            )}
          </div>
        </div>
        <fieldset className={s.checks}>
          <legend>
            Can you stand behind this bullet?{" "}
            <span aria-live="polite">{checksDone.length} of 4 checked</span>
          </legend>
          <div>
            {checks.map((label, i) => (
              <label key={label}>
                <input
                  type="checkbox"
                  checked={checksDone.includes(i)}
                  disabled={!words}
                  onChange={(e) =>
                    setChecks(
                      e.target.checked
                        ? [...checksDone, i]
                        : checksDone.filter((v) => v !== i),
                    )
                  }
                />
                {label}
              </label>
            ))}
          </div>
          <p>
            {checksDone.length === checks.length ? (
              <>
                <Check size={17} /> Ready to practise. Explain the details aloud
                without reading your bullet.
              </>
            ) : words ? (
              "Editing your bullet or role details resets these checks."
            ) : (
              "Add a bullet above to start your self-check."
            )}
          </p>
        </fieldset>
      </section>
      {children}
      <Tailor
        options={options}
        changeArea={(area) => {
          setRole(area);
          revised();
        }}
      />
    </>
  );
}
