"use client";
import Link from "next/link";
import { useEffect, useState, useRef, useCallback } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Timer,
  Check,
  X,
  Undo2,
  RotateCcw,
  Gauge,
  Table2,
  Sigma,
  Dices,
} from "lucide-react";
import { generate, modes, type Item, type Mode } from "./engine";
import s from "./quant.module.css";

type Run = {
  mode: Mode;
  full: boolean;
  questions: Item[];
  answers: string[];
  deadline: number;
  now: number;
  feedback: boolean;
};
const icon = {
  odds: Dices,
  likelihood: Table2,
  arithmetic: Gauge,
  sequences: Sigma,
};
const clock = (ms: number) => {
  const n = Math.ceil(Math.max(0, ms) / 1000);
  return Math.floor(n / 60) + ":" + String(n % 60).padStart(2, "0");
};
const completed = (run: Run) =>
  run.answers.length === run.questions.length && !run.feedback;

// Account for every elapsed slot after a background tab resumes. A late click
// belongs to the expired question, never the next one.
function step(run: Run, now: number, value?: string): Run {
  if (completed(run) || run.feedback) return run;
  const drill = modes[run.mode],
    duration = drill.seconds * 1000;
  const answers = run.answers.slice();
  let deadline = run.deadline;
  if (run.full && now >= deadline) {
    const missed = drill.perItem
      ? 1 + Math.floor((now - deadline) / duration)
      : run.questions.length;
    for (let i = 0; i < missed && answers.length < run.questions.length; i++)
      answers.push("Timed out");
    return { ...run, answers, now, deadline: deadline + duration * missed };
  }
  if (!value) return { ...run, now };
  answers.push(value);
  if (drill.perItem) deadline = now + duration;
  return { ...run, now, answers, deadline, feedback: !run.full };
}

function DataTable({
  q,
  rank = [],
  toggle,
}: {
  q: Item;
  rank?: string[];
  toggle?: (choice: string) => void;
}) {
  if (!q.rows) return null;
  return (
    <table className={s.data}>
      <thead>
        <tr>
          <th scope="col">Event</th>
          {q.columns?.map((col) => (
            <th key={col} scope="col">
              {col}
            </th>
          ))}
          {toggle && <th scope="col">Rank</th>}
        </tr>
      </thead>
      <tbody>
        {q.rows.map(([a, b], i) => {
          const label = q.choices[i],
            order = rank.indexOf(label) + 1;
          return (
            <tr key={label} data-on={!!order}>
              <th scope="row">
                {toggle ? (
                  <button
                    type="button"
                    aria-pressed={order > 0}
                    onClick={() => toggle(label)}
                    aria-label={
                      "Event " + label + (order ? ", rank " + order : "")
                    }
                  >
                    <kbd>{i + 1}</kbd> {label}
                  </button>
                ) : (
                  label
                )}
              </th>
              <td>{a}</td>
              <td>{b}</td>
              {toggle && <td>{order || "+"}</td>}
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

function Working({ q, pick }: { q: Item; pick: string }) {
  const yes = pick === q.answer;
  return (
    <div role="status" className={s.working} data-ok={yes}>
      <strong>
        {yes ? <Check size={18} /> : <X size={18} />}
        {yes ? "Correct" : "Answer " + q.answer}
      </strong>
      <span>{yes ? "Your answer " + pick : "Your response · " + pick}</span>
      <p>{q.work}</p>
    </div>
  );
}

function Task({
  q,
  index,
  answer,
}: {
  q: Item;
  index: number;
  answer: (value: string) => void;
}) {
  const [rank, setRank] = useState<string[]>([]);
  const panel = useRef<HTMLDivElement>(null);
  const locked = useRef(false);
  const toggle = useCallback(
    (choice: string) =>
      setRank((prev) =>
        prev.includes(choice)
          ? prev.filter((x) => x !== choice)
          : [...prev, choice],
      ),
    [],
  );
  const choose = useCallback(
    (value: string) => {
      if (!locked.current) {
        locked.current = true;
        answer(value);
      }
    },
    [answer],
  );
  useEffect(() => {
    panel.current?.focus({ preventScroll: true });
    panel.current?.scrollIntoView({ block: "nearest" });
  }, []);
  useEffect(() => {
    function press(e: KeyboardEvent) {
      if (e.ctrlKey || e.metaKey || e.altKey || e.isComposing || e.repeat)
        return;
      const v = q.choices[Number(e.key) - 1];
      if (v) {
        e.preventDefault();
        if (q.rows) toggle(v);
        else choose(v);
      } else if (q.rows && e.key === "Backspace") {
        e.preventDefault();
        setRank((old) => old.slice(0, -1));
      } else if (
        e.key === "Enter" &&
        rank.length === 3 &&
        !(e.target instanceof HTMLButtonElement)
      ) {
        e.preventDefault();
        choose(rank.join(" → "));
      }
    }
    window.addEventListener("keydown", press);
    return () => window.removeEventListener("keydown", press);
  }, [q, rank, choose, toggle]);
  return (
    <div
      ref={panel}
      tabIndex={-1}
      className={s.task}
      aria-label={"Question " + (index + 1)}
    >
      <div className={s.stimulus} aria-live="polite">
        {q.series ? (
          <>
            <p>Which number comes next?</p>
            <div className={s.terms}>
              {q.series.map((v, j) => (
                <span key={j}>{v}</span>
              ))}
              <span>?</span>
            </div>
          </>
        ) : (
          <h2 data-compact={q.question.length > 35}>{q.question}</h2>
        )}
      </div>
      {q.rows ? (
        <>
          <p className={s.guide}>
            Tap rows from most to least likely. Tap again to remove.
          </p>
          <DataTable q={q} rank={rank} toggle={toggle} />
          <div className={s.rank}>
            <b aria-live="polite">
              {rank.join(" → ") || "Select three events"}
            </b>
            <button
              type="button"
              disabled={!rank.length}
              className="link"
              onClick={() => setRank(rank.slice(0, -1))}
            >
              <Undo2 size={16} /> Undo
            </button>
            <button
              type="button"
              className="btn"
              disabled={rank.length !== 3}
              onClick={() => choose(rank.join(" → "))}
            >
              Confirm <ArrowRight size={16} />
            </button>
          </div>
        </>
      ) : (
        <div className={s.choices}>
          {q.choices.map((v, i) => (
            <button key={v} type="button" onClick={() => choose(v)}>
              <kbd>{i + 1}</kbd>
              <b>{v}</b>
            </button>
          ))}
        </div>
      )}
      <div className={s.bottom}>
        <small>
          {q.rows
            ? "Keys 1–3 · Enter to confirm"
            : "Choose an answer or use keys 1–4"}
        </small>
        <button className="link" onClick={() => choose("Skipped")}>
          Skip <ArrowRight size={15} />
        </button>
      </div>
    </div>
  );
}

function Results({
  run,
  start,
  quit,
}: {
  run: Run;
  start: (full: boolean, questions?: Item[]) => void;
  quit: () => void;
}) {
  const missed = run.questions.filter((q, i) => q.answer !== run.answers[i]);
  const [onlyMissed, filter] = useState(false);
  const right = run.questions.length - missed.length,
    score = Math.round((100 * right) / run.questions.length);
  const title = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    title.current?.focus();
  }, []);
  return (
    <div className={s.box}>
      <div className={s.head}>
        <div>
          <h2 ref={title} tabIndex={-1}>
            Your score
          </h2>
          <p>
            {right} of {run.questions.length} correct ·{" "}
            {run.answers.filter((x) => x === "Timed out").length} timed out ·{" "}
            {run.answers.filter((x) => x === "Skipped").length} skipped
          </p>
        </div>
        <div className={s.score}>
          <strong>{score}</strong>/100
        </div>
      </div>
      <div className={s.buttons}>
        <button className="btn" onClick={() => start(run.full)}>
          New set <ArrowRight size={16} />
        </button>
        {!!missed.length && (
          <button className="btn alt" onClick={() => start(false, missed)}>
            <RotateCcw size={16} />
            Retry misses untimed
          </button>
        )}
        <button className="btn alt" onClick={quit}>
          Choose drill
        </button>
      </div>
      <div className={s.head}>
        <h2>Worked answers</h2>
        {!!missed.length && (
          <label>
            <input
              type="checkbox"
              checked={onlyMissed}
              onChange={() => filter(!onlyMissed)}
            />{" "}
            Misses only
          </label>
        )}
      </div>
      {run.questions.map((q, i) => {
        const pick = run.answers[i],
          ok = q.answer === pick;
        if (ok && onlyMissed) return null;
        return (
          <details key={i} className={s.review}>
            <summary>
              <span>
                {i + 1}. {q.question}
              </span>
              <b data-ok={ok}>{ok ? "Correct" : "Review"}</b>
            </summary>
            <DataTable q={q} />
            <Working q={q} pick={pick} />
          </details>
        );
      })}
    </div>
  );
}

export default function Quant({ mode }: { mode: Mode }) {
  const [run, setRun] = useState<Run | null>(null);
  const [ending, setEnding] = useState(false);
  const drill = modes[mode];
  const nextButton = useRef<HTMLButtonElement>(null);
  const start = (full: boolean, questions?: Item[]) => {
    const set = questions || generate(mode, !full);
    const now = performance.now();
    setEnding(false);
    setRun({
      mode,
      full,
      questions: set,
      answers: [],
      deadline: now + drill.seconds * 1000,
      now,
      feedback: false,
    });
  };
  const answer = useCallback((value: string) => {
    const now = performance.now();
    setRun((current) => (current ? step(current, now, value) : current));
  }, []);
  const live = !!run && run.full && !completed(run);
  useEffect(() => {
    if (!live) return;
    const tick = () => {
      const now = performance.now();
      setRun((current) => (current ? step(current, now) : current));
    };
    const id = window.setInterval(tick, 100);
    document.addEventListener("visibilitychange", tick);
    return () => {
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", tick);
    };
  }, [live]);
  useEffect(() => {
    if (run?.feedback) nextButton.current?.focus();
  }, [run?.feedback]);
  const i = run ? run.answers.length - (run.feedback ? 1 : 0) : 0;
  return (
    <main className={s.page}>
      <Link className="link" href="/games/markets/trader">
        <ArrowLeft size={16} /> Trading & quant
      </Link>
      <h1>{drill.name}</h1>
      {!run ? (
        <>
          <p className={s.intro}>{drill.intro}</p>
          <div className={s.nav} aria-label="Quant drills">
            {(Object.keys(modes) as Mode[]).map((key) => {
              const Icon = icon[key];
              return (
                <Link
                  key={key}
                  href={"/games/markets/quant?drill=" + key}
                  aria-current={key === mode ? "page" : undefined}
                >
                  <Icon size={22} />
                  {modes[key].name}
                </Link>
              );
            })}
          </div>
          <div className={s.menu}>
            <article>
              <span className={s.tag}>5 questions · No timer</span>
              <h2>Warm-up</h2>
              <p>
                Try a short selection. See the working after every answer and
                advance at your pace.
              </p>
              <button className="btn alt" onClick={() => start(false)}>
                Start practice <ArrowRight size={16} />
              </button>
            </article>
            <article>
              <span className={s.tag}>
                <Timer size={16} />
                {drill.count} questions ·{" "}
                {drill.perItem ? "90s each" : drill.seconds / 60 + " min total"}
              </span>
              <h2>Timed run</h2>
              <p>
                {drill.perItem
                  ? "A fresh clock starts for every question. Expired questions advance automatically."
                  : "One clock covers the whole set. Skip a question to save time."}{" "}
                Review at the end.
              </p>
              <button className="btn" onClick={() => start(true)}>
                Start timed run <ArrowRight size={16} />
              </button>
            </article>
          </div>
          <p className={s.note}>
            <strong>Scoring</strong> · Percentage correct out of 100. Skips and
            timeouts count as misses. The timer keeps running in the background.
            Results stay on this page.
          </p>
        </>
      ) : completed(run) ? (
        <Results run={run} start={start} quit={() => setRun(null)} />
      ) : (
        <div className={s.box}>
          <div className={s.head}>
            <b>
              Question {i + 1} / {run.questions.length}
            </b>
            {run.full ? (
              <strong
                className={s.timer}
                role="timer"
                data-urgent={run.deadline - run.now < 11000}
              >
                <Timer size={18} />
                {clock(run.deadline - run.now)}{" "}
                {drill.perItem ? "this question" : "left"}
              </strong>
            ) : (
              <span>Untimed</span>
            )}
          </div>
          <div className={s.meter}>
            <i
              style={{
                width: (100 * run.answers.length) / run.questions.length + "%",
              }}
            />
          </div>
          {run.feedback ? (
            <div className={s.feedback}>
              <h2>{run.questions[i].question}</h2>
              <DataTable q={run.questions[i]} />
              <Working q={run.questions[i]} pick={run.answers[i]} />
              <button
                ref={nextButton}
                className="btn"
                onClick={() => setRun({ ...run, feedback: false })}
              >
                {i + 1 === run.questions.length
                  ? "See results"
                  : "Next question"}
                <ArrowRight size={16} />
              </button>
            </div>
          ) : (
            <Task key={i} q={run.questions[i]} index={i} answer={answer} />
          )}
          <div className={s.leave}>
            {ending ? (
              <>
                <span>End this set and discard its results?</span>
                <button className="link" onClick={() => setEnding(false)}>
                  Keep going
                </button>
                <button className="link" onClick={() => setRun(null)}>
                  Discard
                </button>
              </>
            ) : (
              <button onClick={() => setEnding(true)}>Exit set</button>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
