"use client";
import { useState } from "react";
import { initialBook, quote, type Round } from "@/lib/labs";

export default function QuotePractice() {
  const [rounds, set] = useState<Round[]>([]),
    [bid, buy] = useState("99"),
    [ask, sell] = useState("101");
  const book = rounds.at(-1) ?? initialBook;
  const valid = quote(book, +bid, +ask, 0.5, 0.5) !== null;
  const complete = rounds.length >= 8;
  return (
    <details className="panel">
      <summary>
        <strong>Make a market · 8 practice rounds</strong>
      </summary>
      <div className="stack">
        <p>
          You quote a buying price (bid) and selling price (ask) for one
          fictional token. An incoming order may trade with you before the
          reference price updates. All values are virtual.
        </p>
        <div className="row spread notice" aria-live="polite">
          <strong>Reference {book.mid}</strong>
          <span>Inventory {book.holding}</span>
          <span>Cash {book.cash}</span>
          <span>P&amp;L {book.mark}</span>
        </div>
        {book.side && (
          <output>
            {book.side} arrived.{" "}
            {book.change === 0
              ? "No trade at these prices."
              : book.change === 1
                ? "You bought one at " + book.price + "."
                : "You sold one at " + book.price + "."}{" "}
            {book.holding < 0
              ? "You are short. A higher reference price hurts your position. Raise both quotes to encourage a purchase."
              : book.holding > 0
                ? "You are long. A lower reference price hurts your position. Lower both quotes to encourage a sale."
                : "You have no open position."}
          </output>
        )}
        {!complete && (
          <>
            <div className="fields">
              <label>
                Bid
                <input
                  type="number"
                  min={1}
                  max={199}
                  value={bid}
                  onChange={(e) => buy(e.target.value)}
                />
              </label>
              <label>
                Ask
                <input
                  type="number"
                  min={2}
                  max={200}
                  value={ask}
                  onChange={(e) => sell(e.target.value)}
                />
              </label>
            </div>
            <small>
              {valid
                ? "Spread " +
                  (+ask - +bid) +
                  " · Wider quotes can attract fewer trades."
                : "Use whole prices from 1 to 200 with the bid below the ask."}
            </small>
            <button
              className="btn"
              disabled={!valid}
              onClick={() => {
                const fill = quote(
                  book,
                  +bid,
                  +ask,
                  Math.random(),
                  Math.random(),
                );
                if (fill) set([...rounds, fill]);
              }}
            >
              Quote round {rounds.length + 1} of 8
            </button>
          </>
        )}
        {complete && (
          <strong>
            Final result including open inventory at {book.mid} · {book.mark}{" "}
            virtual units
          </strong>
        )}
        <small>
          Profit = cash + inventory × latest reference. Adverse selection means
          buyers tend to arrive before rises and sellers before falls. A
          positive spread alone does not guarantee a profit.
        </small>
        <details>
          <summary>Order rules and history</summary>
          <p>
            The reference can rise two units (30%), fall two (30%) or stay still
            (40%). The chance of a buyer is 82%, 18% or 50% respectively. A
            buyer accepts up to one unit above the new reference. A seller
            accepts down to one below it.
          </p>
          <ol>
            {rounds.map((r, i) => (
              <li key={i}>
                {r.side} ·{" "}
                {r.price === null ? "no trade" : "trade at " + r.price} · spread{" "}
                {r.spread} · reference {r.mid} · P&amp;L {r.mark}
              </li>
            ))}
          </ol>
        </details>
        <button
          className="link"
          onClick={() => {
            set([]);
            buy("99");
            sell("101");
          }}
        >
          Reset market
        </button>
      </div>
    </details>
  );
}
