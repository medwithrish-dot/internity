"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock3,
  Pause,
  Play,
  RotateCcw,
  X,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  drills,
  count,
  makeSet,
  points,
  type Mode,
  type Question,
} from "./questions";
import s from "./markets.module.css";

type Attempt = {
  question: Question;
  response: string;
  elapsed: number;
  score: number;
};
type Session = {
  mode: Mode;
  questions: Question[];
  results: Attempt[];
  startedAt: number;
};
const average = (results: Attempt[]) =>
  Math.round(results.reduce((n, r) => n + r.score, 0) / results.length);
const seconds = (ms: number) => (ms / 1000).toFixed(1) + "s";
const modes: Mode[] = ["maths", "series", "market"];
const scoring =
  "Correct answers earn 60 points plus up to 40 for time left. A miss or timeout scores zero. Your score is the average across 12 questions.";

function Illustration({ mode }: { mode: Mode }) {
  return (
    <div className={s.sample} data-mode={mode} aria-hidden="true">
      {mode === "maths" ? (
        <div className={s.calc}>
          <b>3</b>
          <b>8</b>
          <span>× 160</span>
        </div>
      ) : mode === "series" ? (
        <div className={s.steps}>
          {[3, 6, 11, 18, "?"].map((n, i) => (
            <b key={n} style={{ height: 34 + i * 13 }}>
              {n}
            </b>
          ))}
        </div>
      ) : (
        <div className={s.percent}>
          <span>70%</span>
          <span>30%</span>
        </div>
      )}
    </div>
  );
}

function Board({ q }: { q: Question }) {
  const terms = q.terms,
    bet = q.contract;
  if (bet) {
    return (
      <div className={s.marketBoard}>
        <div className={s.outcomes}>
          <div>
            <strong>{bet.chance}%</strong>
            <span>Pays {bet.high} pts</span>
          </div>
          <div>
            <strong>{100 - bet.chance}%</strong>
            <span>Pays {bet.low} pts</span>
          </div>
        </div>
        <div className={s.odds} aria-hidden="true">
          <div style={{ width: bet.chance + "%" }} />
        </div>
        <div className={s.quote}>
          Quote <b>{bet.quote} pts</b>
        </div>
      </div>
    );
  }
  if (terms)
    return (
      <div className={s.terms}>
        {terms.map((n, i) => (
          <span key={i}>{n}</span>
        ))}
        <span>?</span>
      </div>
    );
  return <div className={s.equation}>{q.prompt}</div>;
}

function Round({
  session,
  save,
  quit,
}: {
  session: Session;
  save: (attempt: Attempt) => void;
  quit: () => void;
}) {
  const { mode, questions, results } = session;
  const q = questions[results.length];
  const { title, limit, tip } = drills[mode];
  const deadline = limit * 1000;
  const [started, setStarted] = useState(session.startedAt);
  const [clock, setClock] = useState(0);
  const [paused, setPaused] = useState(false);
  const [input, setInput] = useState("");
  const [review, setReview] = useState<Attempt | null>(null);
  const [invalid, setInvalid] = useState(false);
  const formInput = useRef<HTMLInputElement>(null);
  const advanceButton = useRef<HTMLButtonElement>(null);
  const playButton = useRef<HTMLButtonElement>(null);
  const stage = useRef<HTMLElement>(null);
  const locked = useRef(false);

  const answer = useCallback(
    (value: string) => {
      if (locked.current || paused) return;
      const elapsed = Math.min(
        deadline,
        Math.max(0, performance.now() - started),
      );
      const out = elapsed >= deadline;
      const clean = value.trim().replace(",", ".");
      if (!out && !q.contract && !/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(clean)) {
        setInvalid(true);
        formInput.current?.focus();
        return;
      }
      const correct =
        typeof q.answer === "number"
          ? Number(clean) === q.answer
          : clean === q.answer;
      locked.current = true;
      setClock(elapsed);
      setReview({
        question: q,
        response: out ? "Time up" : value,
        elapsed,
        score: points(correct, elapsed, deadline),
      });
    },
    [deadline, started, paused, q],
  );

  const pause = useCallback(() => {
    if (locked.current || paused) return;
    const elapsed = performance.now() - started;
    if (elapsed >= deadline) {
      answer("");
      return;
    }
    setClock(elapsed);
    setPaused(true);
  }, [started, deadline, paused, answer]);

  useEffect(() => {
    if (paused || review) return;
    const tick = window.setInterval(() => {
      const elapsed = performance.now() - started;
      if (elapsed >= deadline) answer("");
      else if (!locked.current) setClock(elapsed);
    }, 50);
    const hidden = () => {
      if (document.hidden) pause();
    };
    const keys = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.isComposing)
        return;
      if (event.repeat && (event.key === "Enter" || event.key === " ")) {
        event.preventDefault();
        return;
      }
      if (event.key === "Escape") {
        pause();
        return;
      }
      if (!q.contract || event.repeat) return;
      if (event.key === "1" || event.key === "0") {
        event.preventDefault();
        answer(event.key === "1" ? "Higher" : "Lower");
      }
    };
    document.addEventListener("visibilitychange", hidden);
    window.addEventListener("keydown", keys);
    return () => {
      clearInterval(tick);
      document.removeEventListener("visibilitychange", hidden);
      window.removeEventListener("keydown", keys);
    };
  }, [answer, deadline, pause, paused, q, review, started]);

  useEffect(() => {
    if (paused) playButton.current?.focus();
    else if (review) advanceButton.current?.focus({ preventScroll: true });
    else if (formInput.current)
      formInput.current.focus({ preventScroll: true });
    else stage.current?.focus({ preventScroll: true });
    stage.current?.scrollIntoView({ block: "nearest" });
  }, [paused, review]);

  const left = Math.max(0, deadline - clock);
  const final = results.length === count - 1;
  return (
    <section className={s.play} ref={stage} tabIndex={-1} aria-label={title}>
      <div className={s.roundTop}>
        <span>
          Question {results.length + 1} / {count}
        </span>
        <strong role="timer" data-urgent={!review && left < deadline * 0.25}>
          <Clock3 size={17} /> {seconds(left)}
        </strong>
        {!review && !paused ? (
          <button onClick={pause}>
            <Pause size={15} /> Pause
          </button>
        ) : (
          <button onClick={quit}>Exit drill</button>
        )}
      </div>
      <div className={s.meter} aria-hidden="true">
        <i
          data-urgent={!review && left < deadline * 0.25}
          style={{ transform: `scaleX(${left / deadline})` }}
        />
      </div>
      {paused ? (
        <div className={s.paused}>
          <h2>Drill paused</h2>
          <p>Resume with {seconds(left)} left on this question.</p>
          <button
            className="btn"
            ref={playButton}
            onClick={() => {
              setStarted(performance.now() - clock);
              setPaused(false);
            }}
          >
            <Play size={17} /> Resume
          </button>
        </div>
      ) : (
        <>
          <p className={s.prompt}>{tip}</p>
          <div className={s.board} aria-live="polite">
            <Board q={q} />
          </div>
          {review ? (
            <div className={s.review}>
              <div
                role="status"
                className={s.feedback}
                data-right={review.score > 0}
              >
                <b>
                  {review.score > 0 ? <Check size={18} /> : <X size={18} />}
                  {review.score > 0
                    ? "Correct"
                    : review.response === "Time up"
                      ? "Time up"
                      : "Incorrect"}{" "}
                  · {review.score}/100
                </b>
                <span>
                  Answer <strong>{q.answer}</strong>{" "}
                  {review.score > 0 || review.response === "Time up" ? null : (
                    <> · You chose {review.response}</>
                  )}
                </span>
                <p>{q.reason}</p>
              </div>
              <button
                ref={advanceButton}
                className="btn"
                onClick={() => save(review)}
              >
                {final ? "See results" : "Next question"}{" "}
                <ArrowRight size={16} />
              </button>
            </div>
          ) : mode === "market" ? (
            <div className={s.binary}>
              {(["Higher", "Lower"] as const).map((v, i) => (
                <button key={v} className="btn" onClick={() => answer(v)}>
                  <kbd>{i ? "0" : "1"}</kbd> {v}
                </button>
              ))}
            </div>
          ) : (
            <form
              className={s.numeric}
              onSubmit={(e) => {
                e.preventDefault();
                answer(input);
              }}
            >
              <input
                ref={formInput}
                aria-label="Your answer"
                value={input}
                inputMode="decimal"
                autoComplete="off"
                autoCapitalize="none"
                enterKeyHint="done"
                maxLength={16}
                onChange={(e) => {
                  setInput(e.target.value);
                  setInvalid(false);
                }}
                placeholder="Your answer"
                aria-invalid={invalid}
              />
              <button type="submit" className="btn">
                Check <ArrowRight size={16} />
              </button>
              {invalid && (
                <p role="alert">Enter a number, such as 12 or 0.5.</p>
              )}
            </form>
          )}
        </>
      )}
      <div className={s.dots} aria-label="Round progress">
        {questions.map((_, i) => (
          <span
            key={i}
            className={i === results.length ? s.current : ""}
            data-answer={i < results.length ? !!results[i].score : undefined}
          />
        ))}
      </div>
    </section>
  );
}

function Report({
  session,
  again,
  quit,
}: {
  session: Session;
  again: () => void;
  quit: () => void;
}) {
  const rows = session.results;
  const answered = rows.filter((row) => row.score > 0);
  const score = average(rows);
  const anchor = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    anchor.current?.focus();
  }, []);
  return (
    <section className={s.play}>
      <div className={s.headline}>
        <div>
          <h2 ref={anchor} tabIndex={-1}>
            Practice score
          </h2>
          <p>
            {answered.length} of {rows.length} correct
            {answered.length > 0 && (
              <>
                {" "}
                ·{" "}
                {seconds(
                  answered.reduce((acc, r) => acc + r.elapsed, 0) /
                    answered.length,
                )}{" "}
                average on correct answers
              </>
            )}
          </p>
        </div>
        <div className={s.total}>
          <strong>{score}</strong> /100
        </div>
      </div>
      <p>{scoring}</p>
      <div className={s.buttons}>
        <button className="btn" onClick={again}>
          <RotateCcw size={16} /> New set
        </button>
        <button className="btn alt" onClick={quit}>
          Other drills
        </button>
      </div>
      <div className={s.solutions}>
        <h2>Worked answers</h2>
        {rows.map((row, i) => (
          <details key={i}>
            <summary>
              <span>
                {i + 1}. {row.question.prompt}
              </span>
              <b data-right={!!row.score}>{row.score}/100</b>
            </summary>
            <p>
              You answered <strong>{row.response}</strong> ·{" "}
              {seconds(row.elapsed)} · Answer{" "}
              <strong>{row.question.answer}</strong>
            </p>
            <p>{row.question.reason}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export default function TradingPractice() {
  const [session, setSession] = useState<Session | null>(null);
  const start = (mode: Mode) =>
    setSession({
      mode,
      questions: makeSet(mode),
      results: [],
      startedAt: performance.now(),
    });
  const quit = () => setSession(null);
  return (
    <main className={s.page}>
      <Link href="/games" className="link">
        <ArrowLeft size={16} /> All games
      </Link>
      <h1>{session ? drills[session.mode].title : "Trading & quant"}</h1>
      {session ? (
        session.results.length === count ? (
          <Report
            session={session}
            again={() => start(session.mode)}
            quit={quit}
          />
        ) : (
          <Round
            key={session.results.length}
            session={session}
            quit={quit}
            save={(attempt) =>
              setSession({
                ...session,
                results: [...session.results, attempt],
                startedAt: performance.now(),
              })
            }
          />
        )
      ) : (
        <>
          <Link href="/games/markets/trader" className={s.trader}>
            <span>
              <b>Optiver skills practice</b>
              <small>
                Beat the Odds, Zap-N, 80 in 8, number logic and more
              </small>
            </span>
            <ArrowRight size={21} aria-hidden />
          </Link>
          <Link href="/games/markets/trader?drill=estimate" className="link">
            Three-factor estimation · Try 69 × 72 × 81{" "}
            <ArrowRight size={16} aria-hidden />
          </Link>
          <p>
            Choose a timed drill. Take as long as you like to review the working
            between questions.
          </p>
          <div className={s.drills}>
            {modes.map((mode) => (
              <article key={mode} className={s.card}>
                <Illustration mode={mode} />
                <div className={s.cardBody}>
                  <div className={s.meta}>
                    <Clock3 size={15} />
                    {drills[mode].limit}s each · {count} questions
                  </div>
                  <h2>{drills[mode].title}</h2>
                  <p>{drills[mode].tip}</p>
                  <small>
                    {mode === "market"
                      ? "1 Higher · 0 Lower"
                      : "Type your answer and press Enter."}
                  </small>
                  <button
                    className="btn"
                    aria-label={"Start " + drills[mode].title}
                    onClick={() => start(mode)}
                  >
                    Start drill <ArrowRight size={16} />
                  </button>
                </div>
              </article>
            ))}
          </div>
          <div className={s.notes}>
            <b>Scoring</b>
            <p>
              {scoring} These original drills use fictional points. Results stay
              on this page.
            </p>
          </div>
        </>
      )}
    </main>
  );
}
