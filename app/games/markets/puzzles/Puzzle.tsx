"use client";

import { useId, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, RotateCcw, Undo2 } from "lucide-react";
import {
  codes,
  codePoints,
  combine,
  cargoPoints,
  describe,
  drills,
  makeYard,
  makeTarget,
  matches,
  operators,
  show,
  shuffle,
  token,
  traits,
  transfer,
  type Operator,
  type Drill,
  type Yard,
} from "./logic";
import s from "./puzzles.module.css";

type Review = { score: number; summary: string; solution: string };
type Props = { locked: boolean; done: (review: Review) => void };
const bays = "ABC";
function Undo({
  enabled,
  back,
}: {
  enabled: boolean;
  back: (reset: boolean) => void;
}) {
  return (
    <div className={s.actions}>
      <button disabled={!enabled} onClick={() => back(false)}>
        <Undo2 size={16} aria-hidden /> Undo
      </button>
      <button disabled={!enabled} onClick={() => back(true)}>
        <RotateCcw size={16} aria-hidden /> Reset
      </button>
    </div>
  );
}
function Stacks({
  yard,
  select,
  source = -1,
}: {
  yard: Yard;
  select?: (i: number) => void;
  source?: number;
}) {
  return (
    <div className={s.stacks}>
      {yard.map((bay, i) => {
        const label =
          "Bay " +
          bays[i] +
          (bay ? ", bottom to top " + bay.split("").join(", ") : ", empty");
        const pieces = (
          <>
            <span className={s.rack}>
              {bay.split("").map((n) => (
                <span key={n} data-crate={n}>
                  {n}
                </span>
              ))}
            </span>
            <b>{bays[i]}</b>
          </>
        );
        return select ? (
          <button
            key={i}
            aria-label={label}
            aria-pressed={i === source}
            onClick={() => select(i)}
          >
            {pieces}
          </button>
        ) : (
          <div key={i} role="img" aria-label={label}>
            {pieces}
          </div>
        );
      })}
    </div>
  );
}

function Cargo({
  task,
  locked,
  done,
}: Props & { task: ReturnType<typeof makeYard> }) {
  const [history, setHistory] = useState([task.start]);
  const [from, pick] = useState(-1);
  const [message, say] = useState("");
  const current = history[history.length - 1];
  function finish(moves: number, won: boolean) {
    const path = task.route
      .map(([a, b]) => bays[a] + "→" + bays[b])
      .join(" · ");
    done({
      score: won ? cargoPoints(moves, task.route.length) : 0,
      summary: (won ? "Solved in " : "Revealed after ") + moves + " moves",
      solution: "Shortest route (" + task.route.length + ") · " + path,
    });
  }
  function select(i: number) {
    if (locked) return;
    say("");
    if (from === i) return pick(-1);
    if (from < 0) return current[i] ? pick(i) : say("That bay is empty.");
    const next = transfer(current, from, i);
    if (!next) return say("That bay is full. Choose another.");
    pick(-1);
    setHistory([...history, next]);
    if (next.join("|") === task.goal.join("|")) finish(history.length, true);
  }
  return (
    <>
      <p>Move one top crate at a time. Each bay holds three.</p>
      <div className={s.board}>
        <div className={s.yard}>
          <div>
            <strong>Your bays</strong>
            <Stacks yard={current} select={select} source={from} />
          </div>
          <div>
            <strong>Target</strong>
            <Stacks yard={task.goal} />
          </div>
        </div>
        <div className={s.hint} role="status">
          {history.length - 1} moves · Best possible {task.route.length}
        </div>
      </div>
      {!locked && (
        <>
          <p role="status">
            {message ||
              (from < 0
                ? "Select a bay to lift its top crate."
                : "Crate " +
                  current[from].slice(-1) +
                  " selected. Choose a destination or tap the source again.")}
          </p>
          <div className={s.footer}>
            <Undo
              enabled={history.length > 1 || from !== -1}
              back={(reset) => {
                pick(-1);
                say("");
                setHistory(
                  history.slice(0, reset ? 1 : Math.max(history.length - 1, 1)),
                );
              }}
            />
            <button onClick={() => finish(history.length - 1, false)}>
              Reveal route · 0 pts
            </button>
          </div>
        </>
      )}
    </>
  );
}

function Forge({
  task,
  locked,
  done,
}: Props & { task: ReturnType<typeof makeTarget> }) {
  const [history, setHistory] = useState([task.numbers.map(token)]);
  const [left, pick] = useState(-1);
  const [op, choose] = useState<Operator | null>(null);
  const [error, say] = useState("");
  const list = history[history.length - 1];
  const example = task.solution.work + " = " + task.goal;
  function clear() {
    pick(-1);
    choose(null);
    say("");
  }
  function takeNumber(i: number) {
    if (locked || list.length === 1) return;
    if (left === i) return clear();
    if (!op) {
      pick(i);
      say("");
      return;
    }
    const result = combine(list[left], op, list[i]);
    if (!result)
      return say(
        "You cannot divide by zero. Change the operation or second number.",
      );
    const next = [
      ...list.filter((_, index) => index !== left && index !== i),
      result,
    ];
    setHistory([...history, next]);
    clear();
    if (next.length === 1 && result.n === task.goal * result.d)
      done({
        score: 20,
        summary: result.work + " = " + task.goal,
        solution: "Worked example · " + example,
      });
  }
  return (
    <>
      <p>
        Pick a token, an operation, then another token. Use all four numbers.
      </p>
      <div className={s.board}>
        <div className={s.goal}>
          Target <strong>{task.goal}</strong>
        </div>
        <div className={s.tokens}>
          {list.map((item, i) => (
            <button
              data-token={i}
              title={item.work}
              key={i}
              disabled={locked || list.length === 1}
              aria-pressed={left === i}
              onClick={() => takeNumber(i)}
            >
              {show(item)}
            </button>
          ))}
        </div>
        <div className={s.ops}>
          {operators.map((symbol) => (
            <button
              key={symbol}
              disabled={locked || left < 0}
              aria-pressed={op === symbol}
              onClick={() => {
                say("");
                choose(symbol);
              }}
            >
              {symbol}
            </button>
          ))}
        </div>
        <div className={s.hint} role="status">
          {error ||
            (left >= 0
              ? show(list[left]) + " " + (op ?? "…") + " ?"
              : list.length === 1
                ? locked
                  ? "Finished"
                  : "Off target. Undo or reset to try again."
                : "Choose a number to start.")}
        </div>
      </div>
      {history.length > 1 && (
        <div className={s.moves}>
          {history.slice(1).map((step, i) => {
            const t = step[step.length - 1];
            return (
              <span key={i}>
                {t.work} = {show(t)}
              </span>
            );
          })}
        </div>
      )}
      {!locked && (
        <div className={s.footer}>
          <Undo
            enabled={left >= 0 || history.length > 1}
            back={(reset) => {
              clear();
              setHistory(
                history.slice(0, reset ? 1 : Math.max(1, history.length - 1)),
              );
            }}
          />
          <button
            onClick={() =>
              done({
                score: 0,
                summary:
                  "Target " + task.goal + " · " + task.numbers.join(", "),
                solution: example,
              })
            }
          >
            Reveal solution · 0 pts
          </button>
        </div>
      )}
    </>
  );
}

function Stamp({ value }: { value: number[] }) {
  const id = useId();
  const [shape, colour, pattern] = value;
  const fill = ["#264ae2", "#008578", "#de4739"][colour];
  return (
    <svg viewBox="0 0 80 80" aria-hidden>
      <defs>
        <pattern width="10" height="10" patternUnits="userSpaceOnUse" id={id}>
          <rect width="10" height="10" fill={fill} />
          {pattern === 1 && <circle cx="5" cy="5" r="2.25" fill="white" />}
          {pattern === 2 && (
            <path
              d="M-2 2L2-2 M-2 12L12-2 M8 12L12 8"
              stroke="white"
              strokeWidth="3"
            />
          )}
        </pattern>
      </defs>
      <g fill={"url(#" + id + ")"} stroke={fill} strokeWidth="2">
        {shape === 0 ? (
          <circle cx="40" cy="40" r="31" />
        ) : shape === 1 ? (
          <path d="M40 4L76 40 40 76 4 40Z" />
        ) : (
          <rect x="11" y="11" width="58" height="58" rx="5" />
        )}
      </g>
    </svg>
  );
}
function Signal({ task, locked, done }: Props & { task: number[] }) {
  const [guess, change] = useState([0, 0, 0]);
  const [attempts, record] = useState<number[][]>([]);
  const duplicate = attempts.some((a) => matches(a, guess) === 3);
  const remaining = codes.filter((candidate) =>
    attempts.every((a) => matches(candidate, a) === matches(task, a)),
  ).length;
  function submit() {
    if (locked || duplicate) return;
    const next = [...attempts, guess];
    record(next);
    const won = matches(task, guess) === 3;
    if (won || next.length === 6)
      done({
        score: won ? codePoints(next.length) : 0,
        summary: won ? "Solved on guess " + next.length : "Six guesses used",
        solution: "Hidden code · " + describe(task),
      });
  }
  return (
    <>
      <p>
        Find the hidden code. Feedback counts matching traits, in any
        combination.
      </p>
      <div className={s.board}>
        <div className={s.compose}>
          <div className={s.preview}>
            <Stamp value={guess} />
          </div>
          <div className={s.picker}>
            {traits.map((options, i) => (
              <div
                key={i}
                role="group"
                aria-label={["Shape", "Colour", "Pattern"][i]}
              >
                {options.map((name, j) => (
                  <button
                    key={name}
                    disabled={locked}
                    aria-pressed={guess[i] === j}
                    onClick={() =>
                      change(guess.map((v, k) => (i === k ? j : v)))
                    }
                  >
                    {name}
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
        {!locked && (
          <div className={s.submit}>
            <span role="status">
              {duplicate
                ? "Change a trait to try again"
                : remaining +
                  " possible " +
                  (remaining === 1 ? "code" : "codes")}
            </span>
            <button className="btn" onClick={submit} disabled={duplicate}>
              Guess {attempts.length + 1} of 6
            </button>
          </div>
        )}
      </div>
      <ol className={s.log} aria-label="Guess history" aria-live="polite">
        {attempts.map((a, i) => (
          <li key={i}>
            <Stamp value={a} />
            <span>{describe(a)}</span>
            <b>{matches(a, task)}/3 match</b>
          </li>
        ))}
      </ol>
    </>
  );
}

export default function Puzzle({ mode }: { mode: Drill }) {
  const [session, start] = useState<ReturnType<typeof makeSession> | null>(
    null,
  );
  const [reviews, record] = useState<Review[]>([]);
  const [i, advance] = useState(0);
  const focus = useRef<HTMLDivElement>(null);
  const game = drills[mode];
  const latest = reviews[i];
  const total = reviews.reduce((a, b) => a + b.score, 0);
  function makeSession() {
    const order = Array.from({ length: 5 }, (_, i) => i);
    return {
      yards: mode === "stacks" ? order.map(makeYard) : [],
      numbers: mode === "target" ? order.map((n) => makeTarget(n)) : [],
      codes: shuffle(codes).slice(0, 5),
    };
  }
  function relocate() {
    requestAnimationFrame(() => {
      focus.current?.focus({ preventScroll: true });
      focus.current?.scrollIntoView({ block: "nearest" });
    });
  }
  function begin() {
    record([]);
    advance(0);
    start(makeSession());
    relocate();
  }
  const props = {
    locked: !!latest,
    done: (review: Review) => {
      record([...reviews, review]);
      relocate();
    },
  };
  const links = (
    <div className={s.links}>
      {(Object.keys(drills) as Drill[])
        .filter((id) => id !== mode)
        .map((id) => (
          <Link key={id} href={"/games/markets/puzzles?drill=" + id}>
            {drills[id].name} <ArrowRight size={15} aria-hidden />
          </Link>
        ))}
    </div>
  );
  if (!session)
    return (
      <>
        <div className={s.panel}>
          <div className={s.board}>
            {mode === "stacks" ? (
              <Stacks yard={["12", "345", "6"]} />
            ) : mode === "target" ? (
              <div className={s.demo}>
                {["3", "+", "7", "×", "?"].map((item) => (
                  <b key={item}>{item}</b>
                ))}
              </div>
            ) : (
              <div className={s.demo}>
                {[
                  [0, 0, 0],
                  [1, 1, 1],
                  [2, 2, 2],
                ].map((value, i) => (
                  <Stamp key={i} value={value} />
                ))}
              </div>
            )}
          </div>
          <h2>Five rounds · 100 points</h2>
          <p>
            {game.brief} {game.rule}
          </p>
          <p>{game.score}</p>
          <button className="btn" onClick={begin}>
            Start game <ArrowRight size={17} aria-hidden />
          </button>
        </div>
        {links}
      </>
    );
  if (i === 5)
    return (
      <>
        <div className={s.panel} ref={focus} tabIndex={-1}>
          <div className={s.goal}>
            Final score <strong>{total}/100</strong>
          </div>
          <h2>Round review</h2>
          {reviews.map((r, j) => (
            <div key={j} className={s.review}>
              <strong>
                {j + 1}. {r.summary} · {r.score}/20
              </strong>
              <p>{r.solution}</p>
            </div>
          ))}
          <button className="btn" onClick={begin}>
            Play again <RotateCcw size={17} aria-hidden />
          </button>
        </div>
        {links}
      </>
    );
  return (
    <div className={s.panel}>
      <div className={s.status} ref={!latest ? focus : undefined} tabIndex={-1}>
        <b>Round {i + 1} of 5</b>
        <progress max="5" value={reviews.length} aria-label="Rounds complete" />
        <b>{total}/100</b>
      </div>
      {mode === "stacks" ? (
        <Cargo key={i} task={session.yards[i]} {...props} />
      ) : mode === "target" ? (
        <Forge key={i} task={session.numbers[i]} {...props} />
      ) : (
        <Signal key={i} task={session.codes[i]} {...props} />
      )}
      {latest && (
        <div className={s.feedback} ref={focus} tabIndex={-1} role="status">
          <strong>
            {latest.score}/20 · {latest.summary}
          </strong>
          <p>{latest.solution}</p>
          <button
            className="btn"
            onClick={() => {
              advance(i + 1);
              relocate();
            }}
          >
            {i === 4 ? "Review results" : "Next round"}{" "}
            <ArrowRight size={16} aria-hidden />
          </button>
        </div>
      )}
    </div>
  );
}
