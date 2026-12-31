"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { methods, assessQuote } from "./drills";
import s from "./quant.module.css";

function Problem({ method, index }: { method: number; index: number }) {
  const { tip, problems } = methods[method];
  const [prompt, answer, reason] = problems[index];
  const [guess, enter] = useState("");
  const [checked, check] = useState(false);
  const [shown, reveal] = useState(false);
  const correct = Number(guess) === answer;
  return (
    <div className={s.problem}>
      <p>{prompt}</p>
      <form
        className="row"
        onSubmit={(e) => {
          e.preventDefault();
          check(true);
          if (correct) reveal(true);
        }}
      >
        <input
          aria-label="Your numerical answer"
          type="number"
          step="any"
          inputMode="decimal"
          required
          placeholder={
            prompt.includes("percent") ? "Percent, e.g. 42" : "Your answer"
          }
          value={guess}
          onChange={(e) => {
            enter(e.target.value);
            check(false);
          }}
        />
        <button className="btn">Check</button>
        <button
          type="button"
          className="link"
          aria-expanded={shown}
          onClick={() => reveal(!shown)}
        >
          {shown ? "Hide solution" : "Show solution"}
        </button>
      </form>
      <div role="status">
        {checked && (
          <p>
            {correct ? "Correct. Try explaining it without your notes." : tip}
          </p>
        )}
      </div>
      {shown && (
        <div className={s.work}>
          <strong>
            {answer}
            {prompt.includes("percent") ? "%" : ""}
          </strong>{" "}
          · {reason}
        </div>
      )}
    </div>
  );
}

function Probability({ day }: { day: number }) {
  const [method, select] = useState(day % methods.length);
  const { python, problems } = methods[method];
  const [index, move] = useState(
    Math.floor(day / methods.length) % problems.length,
  );
  return (
    <>
      <label>
        Method
        <select
          value={method}
          onChange={(e) => {
            select(Number(e.target.value));
            move(0);
          }}
        >
          {methods.map(({ name }, i) => (
            <option key={name} value={i}>
              {name}
            </option>
          ))}
        </select>
      </label>
      <div className={s.tabs}>
        {problems.map(([prompt], i) => (
          <button
            type="button"
            aria-pressed={index === i}
            key={prompt}
            onClick={() => move(i)}
          >
            Case {i + 1}
          </button>
        ))}
      </div>
      <Problem key={method + "-" + index} method={method} index={index} />
      <details key={method}>
        <summary>Check case 1 in Python</summary>
        <p>
          Run this in your Python editor. Compare 50,000 simulated outcomes with
          your calculation for the first case. Try a different seed and explain
          the small difference.
        </p>
        <pre>
          <code>{python}</code>
        </pre>
      </details>
    </>
  );
}

function Quote({ high }: { high: number }) {
  const [result, show] = useState<ReturnType<typeof assessQuote>>();
  return (
    <>
      <p>
        One of four tickets is drawn at random. A contract pays the number on
        that ticket. Everyone has the same information. Assume a customer buys
        from you or sells to you before the draw, independently of the payout.
      </p>
      <div className={s.tickets}>
        {Array.from({ length: 4 }, (_, i) => (
          <strong key={i}>{i < high ? 16 : 4} pts</strong>
        ))}
      </div>
      <p>
        Quote your buying price (bid) and selling price (ask) per contract. Aim
        for a positive average gain on either side and a maximum loss of 32
        points on one trade.
      </p>
      <form
        onChange={() => show(undefined)}
        onSubmit={(e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget);
          show(
            assessQuote(
              Number(f.get("bid")),
              Number(f.get("ask")),
              Number(f.get("size")),
              high,
            ),
          );
        }}
      >
        <div className={s.inputs}>
          {["Bid", "Ask", "Size"].map((label, i) => (
            <label key={label}>
              {label}
              <input
                name={label.toLowerCase()}
                type="number"
                required
                inputMode="numeric"
                step={1}
                min={i === 2 ? 1 : 0}
                max={i === 2 ? 100 : 20}
                placeholder={i === 2 ? "1–100" : "0–20"}
              />
            </label>
          ))}
        </div>
        <button className="btn">Review my quote</button>
      </form>
      <div aria-live="polite">
        {result === null && (
          <p>
            The bid must be below the ask. Use whole points and a whole number
            of contracts.
          </p>
        )}
        {result && (
          <div className={s.work}>
            <strong>
              Fair value {result.fair} · Spread {result.spread}
            </strong>
            <p>
              Each ticket has a one in four chance. The mean payout is ({high} ×
              16 + {4 - high} × 4) ÷ 4 = {result.fair}. Your spread is the ask
              minus the bid.
            </p>
            <p>
              Expected gain per contract when buying is fair value minus bid (
              {result.buy}). When selling it’s ask minus fair value (
              {result.sell}).
            </p>
            <p>
              Worst loss for the whole trade is{" "}
              <strong>{result.loss} points</strong>. Compare buying and
              receiving 4 with selling and owing 16, then multiply the larger
              loss by your size.
            </p>
            {result.loss > 32 && (
              <p>Over budget. Reduce the size or widen the spread.</p>
            )}
            {Math.min(result.buy, result.sell) <= 0 ? (
              <p>
                Put the bid below fair value and the ask above it. Which side
                needs adjusting?
              </p>
            ) : (
              result.loss <= 32 && (
                <p>
                  Both sides have an edge within budget. How much tighter could
                  you quote to attract a customer?
                </p>
              )
            )}
            <strong>Follow-up</strong> · A customer has seen the ticket before
            trading. Would you still use the same fair value?
            <details>
              <summary>Discuss the assumption</summary>
              <p>
                A customer who knows the payout can buy selectively when it’s
                high and sell when it’s low. The direction of their trade now
                gives you information. Reconsider the prices and how much you’re
                willing to trade.
              </p>
            </details>
          </div>
        )}
      </div>
    </>
  );
}

const tasks = [
  "Mental maths",
  "Probability",
  "Market making",
  "Market reading",
];
const today = () => Math.floor(Date.now() / 86400000);

export default function Routine() {
  const [state, update] = useState<{
    day: number;
    bits: number;
    temporary: boolean;
  }>();
  useEffect(() => {
    const load = () => {
      const day = today();
      let bits = 0,
        temporary = false;
      try {
        const saved = JSON.parse(
          localStorage.getItem("internity.quant.day") ?? "null",
        );
        if (saved?.day === day && Number.isInteger(saved.bits))
          bits = saved.bits & 15;
      } catch {
        temporary = true;
      }
      update((prev) =>
        prev?.day === day && prev.temporary ? prev : { day, bits, temporary },
      );
    };
    const id = requestAnimationFrame(load);
    const timer = setInterval(load, 60000);
    window.addEventListener("storage", load);
    return () => {
      cancelAnimationFrame(id);
      clearInterval(timer);
      window.removeEventListener("storage", load);
    };
  }, []);
  if (!state) return <p role="status">Preparing today’s practice…</p>;
  const { day, bits, temporary } = state;
  const count = tasks.filter((_, i) => bits & (1 << i)).length;
  function toggle(i: number) {
    const now = today();
    const next = {
      day: now,
      bits: (day === now ? bits : 0) ^ (1 << i),
      temporary: false,
    };
    try {
      localStorage.setItem("internity.quant.day", JSON.stringify(next));
    } catch {
      next.temporary = true;
    }
    update(next);
  }
  const activities = [
    <div key="maths">
      <p>
        Take eight minutes for arithmetic and two to retry your slowest
        calculations. For 48 × 25, try multiplying by 100 and dividing by four.
        Which shortcut would you use for 52 × 75?
      </p>
      <Link className="link" href="/games/markets/quant?drill=arithmetic">
        Start arithmetic sprint →
      </Link>
      <details>
        <summary>Check the shortcut</summary>75 is three quarters of 100. Divide
        5,200 by four and triple the result to get 3,900.
      </details>
    </div>,
    <Probability key={"prob" + day} day={day} />,
    <Quote key={"quote" + day} high={1 + (day % 3)} />,
    <p key="news">
      Spend ten minutes with one market story. Pick a figure, compare it with
      what people expected and describe the reaction. Give a second possible
      explanation for the move. What evidence would help you tell the two apart?
    </p>,
  ];
  return (
    <>
      <div className={s.progress}>
        <strong>
          {count === 4 ? "Finished for today" : "Today"} · {count} of 4
        </strong>
        <progress
          value={count}
          max={4}
          aria-label="Activities finished today"
        />
        <small>
          {temporary
            ? "Ticks stay on this page only."
            : "Optional ticks save in this browser and reset at midnight UTC."}
        </small>
      </div>
      {tasks.map((title, i) => (
        <section key={title}>
          <div className="row spread">
            <h2>
              {i + 1}. {title}
            </h2>
            <label className={s.tick}>
              <input
                type="checkbox"
                aria-label={"Mark " + title + " complete"}
                checked={!!(bits & (1 << i))}
                onChange={() => toggle(i)}
              />
              Done
            </label>
          </div>
          {activities[i]}
        </section>
      ))}
    </>
  );
}
