"use client";
import { Study } from "./Study";
import { studyTopic } from "@/lib/study";
import type { Concept } from "@/lib/concepts";
import { useEffect, useState, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Bookmark, Calculator } from "lucide-react";
import { format, practiceLevels as levels, type View } from "@/lib/types";
import { post } from "@/lib/post";
import Question from "./Question";
import GridBoard from "./GridBoard";
import { describeGrid } from "@/lib/types";
import Exhibits, { Scratchpad } from "./Exhibits";
function Calc() {
  const [a, A] = useState(""),
    [b, B] = useState(""),
    [op, O] = useState("+");
  const x = Number(a),
    y = Number(b);
  return (
    <details>
      <summary>
        <Calculator size={17} className="inline" /> Calculator
      </summary>
      <div className="fields">
        <input
          aria-label="First number"
          type="number"
          value={a}
          onChange={(e) => A(e.target.value)}
        />
        <select
          aria-label="Operation"
          value={op}
          onChange={(e) => O(e.target.value)}
        >
          {["+", "−", "×", "÷"].map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
        <input
          aria-label="Second number"
          type="number"
          value={b}
          onChange={(e) => B(e.target.value)}
        />
        <output>
          {a && b
            ? op === "+"
              ? x + y
              : op === "−"
                ? x - y
                : op === "×"
                  ? x * y
                  : y
                    ? x / y
                    : "Undefined"
            : "-"}
        </output>
      </div>
    </details>
  );
}
function notifyBank() {
  try {
    const key = "internity:bank-change";
    sessionStorage.setItem(key, "1");
    localStorage.setItem(key, String(Date.now()));
  } catch {
    /* Restricted browser storage does not affect saved answers. */
  }
}
export default function Player({
  initial,
  startIndex = 0,
  cards,
}: {
  initial: View;
  startIndex?: number;
  cards: Concept[];
}) {
  const [s, set] = useState(initial),
    [i, go] = useState(startIndex),
    [draft, edit] = useState(initial.answers[startIndex]),
    [left, tick] = useState(
      Math.max(0, Math.ceil((initial.deadline - initial.now) / 1000)),
    ),
    [error, err] = useState(""),
    [busy, wait] = useState(false),
    [confirm, ask] = useState(false);
  const router = useRouter(),
    lock = useRef(false);
  const [reading, read] = useState(false);
  const q = s.questions[i],
    total = s.questions.length,
    expired = !!s.deadline && !left;
  const send = useCallback(
    async (action: string, next?: number) => {
      if (lock.current) return;
      lock.current = true;
      wait(true);
      err("");
      try {
        let result = s;
        if (
          action !== "bookmark" &&
          action !== "assist" &&
          action !== "check" &&
          draft.trim() !== s.answers[i] &&
          !expired &&
          !q.key
        )
          result = await post({
            id: s.id,
            rev: s.rev,
            action: "answer",
            i,
            answer: draft.trim(),
          });
        set(result);
        if (!result.end && action === "leave") {
          notifyBank();
          router.push("/practice");
          return;
        }
        if (!result.end && action !== "move")
          result = await post({
            id: s.id,
            rev: result.rev,
            action,
            i,
            answer: draft.trim(),
          });
        set(result);
        if (result.end || action === "check") notifyBank();
        if (result.end) {
          router.replace("/reports/" + s.id);
          return;
        }
        if (next !== undefined) {
          window.history.replaceState(
            window.history.state,
            "",
            "?question=" + next,
          );
          read(false);
          go(next);
          edit(result.answers[next]);
          ask(false);
        }
      } catch (e) {
        err((e as Error).message);
      } finally {
        lock.current = false;
        wait(false);
      }
    },
    [draft, expired, i, router, s, q.key],
  );
  useEffect(() => {
    if (!initial.deadline) return;
    const start = performance.now(),
      update = () =>
        tick(
          Math.max(
            0,
            Math.ceil(
              (initial.deadline - initial.now - performance.now() + start) /
                1000,
            ),
          ),
        );
    const timer = setInterval(update, 250);
    return () => clearInterval(timer);
  }, [initial]);
  useEffect(() => {
    if (expired && !busy && !error && !s.end) {
      const id = setTimeout(() => void send("submit"), 0);
      return () => clearTimeout(id);
    }
  }, [expired, busy, error, send, s.end]);
  const choose = useCallback(
    async (answer: string) => {
      if (lock.current) return;
      lock.current = true;
      wait(true);
      err("");
      try {
        const result = await post({
          id: s.id,
          rev: s.rev,
          action: "answer",
          i,
          answer,
        });
        set(result);
        edit(result.answers[i]);
        if (result.end) {
          notifyBank();
          router.replace("/reports/" + s.id);
        }
      } catch (e) {
        err((e as Error).message);
      } finally {
        lock.current = false;
        wait(false);
      }
    },
    [i, router, s],
  );
  useEffect(() => {
    if (
      busy ||
      q.grid ||
      q.choices ||
      q.key ||
      error ||
      expired ||
      draft.trim() === s.answers[i] ||
      !/^-?(?:\d+\.?\d*|\.\d+)$/.test(draft.trim())
    )
      return;
    const id = setTimeout(() => void choose(draft.trim()), 600);
    return () => clearTimeout(id);
  }, [s, busy, q, error, expired, draft, i, choose]);
  return (
    <main className={q.exhibits ? "page stack" : "page narrow stack"}>
      <div className="row spread">
        <h2>{s.title}</h2>
        <b className="timer">{s.deadline ? format(left) : "Untimed"}</b>
      </div>
      <div className="row spread">
        <small>
          {s.answers.filter(Boolean).length} of {total} answered ·{" "}
          {s.mode === "Learn" && !s.deadline
            ? "Check answers as you go"
            : "Feedback after submission"}
        </small>
        {!s.deadline && (
          <button
            className="link"
            disabled={busy}
            onClick={() => send("leave")}
          >
            Save and exit
          </button>
        )}
      </div>
      <div className="progress">
        <div
          style={{
            width: (100 * s.answers.filter(Boolean).length) / total + "%",
          }}
        />
      </div>
      {q.exhibits && (
        <div className="dataSwitch">
          <button className="link" onClick={() => read(!reading)}>
            {reading ? "Answer" : "View data"}
          </button>
          <small>{q.text}</small>
        </div>
      )}
      <div
        className={
          q.exhibits ? "dataSession" + (reading ? " reading" : "") : ""
        }
      >
        {q.exhibits && (
          <aside className="panel stack">
            <b>{q.collection}</b>
            <Exhibits key={q.collection} tables={q.exhibits} cells={q.cells} />
          </aside>
        )}
        <section className="panel stack">
          <div className="row spread">
            <b>
              Question {i + 1} / {total} · {q.skill} · {levels[q.level]}
            </b>
            <button
              disabled={busy}
              onClick={() => send("bookmark")}
              className="link"
            >
              <Bookmark size={17} />
              {s.saved.includes(i) ? "Saved" : "Save question"}
            </button>
          </div>
          <Question q={q} />
          {cards.length > 0 && (
            <Study
              key={"study-" + i}
              id={q.concept || studyTopic(q.skill)}
              cards={cards}
              onOpen={() => {
                if (!q.key && !s.assisted?.includes(i)) void send("assist");
              }}
            />
          )}
          <fieldset className="stack" disabled={busy || !!q.key || expired}>
            {q.grid ? (
              <GridBoard
                key={q.id}
                id={s.id + q.id}
                grid={q.grid}
                answer={draft}
                learn={s.mode === "Learn" && !s.deadline}
                save={(a) => void choose(a)}
              />
            ) : q.choices ? (
              q.choices.map((a, j) => (
                <button
                  className={
                    "btn alt option " + (draft === a ? "selected" : "")
                  }
                  aria-pressed={draft === a}
                  onClick={() => choose(a)}
                  key={a}
                >
                  <b>{"ABCDE"[j]}</b>
                  {a}
                </button>
              ))
            ) : (
              <label>
                Answer ({q.unit}) · round to two decimal places if needed
                <input
                  inputMode="decimal"
                  value={draft}
                  onChange={(e) => edit(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") choose(draft.trim());
                  }}
                />
              </label>
            )}
            {!q.grid && !q.choices && (
              <button
                className="link"
                disabled={draft === s.answers[i]}
                onClick={() => choose(draft.trim())}
              >
                {draft === s.answers[i]
                  ? draft
                    ? "Answer saved"
                    : "Answers save automatically"
                  : "Save answer"}
              </button>
            )}
          </fieldset>
          {q.hint && !q.key && (
            <details
              key={"hint-" + i}
              onToggle={(e) => {
                if (e.currentTarget.open && !s.assisted?.includes(i))
                  void send("assist");
              }}
            >
              <summary>Show hint</summary>
              {q.hint}
            </details>
          )}
          {s.calculator && <Calc />}
          <Scratchpad key={i} id={"notes-" + s.id + "-" + i} />
          {q.key && (
            <div className="notice" role="status">
              <b>
                {(
                  q.choices || q.grid
                    ? q.key === s.answers[i]
                    : Number(q.key) === Number(s.answers[i])
                )
                  ? "Correct"
                  : "Incorrect"}{" "}
                · {q.grid ? describeGrid(q.grid, q.key) : q.key} {q.unit}
              </b>
              <p>{q.why}</p>
            </div>
          )}
          <div className="row spread">
            <button
              className="btn alt"
              disabled={!i || busy}
              onClick={() => send("move", i - 1)}
            >
              Previous
            </button>
            {s.mode === "Learn" && !s.deadline && !q.key && (
              <button
                className="btn"
                disabled={!draft || busy}
                onClick={() => send("check")}
              >
                Check answer
              </button>
            )}
            {i < total - 1 ? (
              <button
                className="btn alt"
                disabled={busy}
                onClick={() => send("move", i + 1)}
              >
                {draft ? "Next" : "Skip"}
              </button>
            ) : (
              <button className="btn" onClick={() => ask(true)}>
                Finish
              </button>
            )}
          </div>
        </section>
      </div>
      <div className="row">
        {s.answers.map((a, j) => (
          <button
            className={"btn alt " + (i === j ? "selected" : "")}
            key={j}
            aria-current={i === j ? "step" : undefined}
            aria-label={
              "Question " +
              (j + 1) +
              (a ? ", answered" : ", unanswered") +
              (s.saved.includes(j) ? ", saved" : "")
            }
            onClick={() => send("move", j)}
            disabled={busy}
          >
            {j + 1}
            {a ? " ✓" : ""}
            {s.saved.includes(j) ? " ★" : ""}
          </button>
        ))}
        <button className="link" onClick={() => ask(true)}>
          Submit session
        </button>
      </div>
      {(confirm || expired) && (
        <div className="notice row spread">
          {expired
            ? "Time is up. Only saved responses count."
            : "Submit now? " +
              s.answers.filter((a, j) => !(j === i ? draft.trim() : a)).length +
              " unanswered."}
          {!expired && (
            <button className="link" onClick={() => ask(false)}>
              Keep practising
            </button>
          )}
          <button
            className="btn"
            disabled={busy}
            onClick={() => send("submit")}
          >
            Confirm submission
          </button>
        </div>
      )}
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
    </main>
  );
}
