"use client";
import { useState, type ReactNode } from "react";
import { accounts, events, callValue, twoAssets } from "@/lib/labs";
import { compound, perpetuity } from "@/lib/study";
const fmt = (n: number) => Number(n.toFixed(2)).toLocaleString("en-GB");
type Setting = [string, number, number, number, number?, (readonly string[])?];
function Experiment({
  settings,
  children,
}: {
  settings: Setting[];
  children: (...values: number[]) => ReactNode;
}) {
  const defaults = settings.map((s) => s[1]);
  const [values, set] = useState(defaults);
  function field(i: number) {
    const [label, , min, max, step = 1, options] = settings[i];
    if (options)
      return (
        <label key={label}>
          {label}
          <select
            value={values[i]}
            onChange={(e) =>
              set(values.map((v, j) => (i === j ? Number(e.target.value) : v)))
            }
          >
            {options.map((name, i) => (
              <option key={name} value={i + 1}>
                {name}
              </option>
            ))}
          </select>
        </label>
      );
    return (
      <label key={label}>
        {label} · {values[i]}
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={values[i]}
          onChange={(e) =>
            set(values.map((v, j) => (i === j ? Number(e.target.value) : v)))
          }
        />
      </label>
    );
  }
  return (
    <div className="stack notice">
      {field(0)}
      <output className="stack" aria-live="polite">
        {children(...values)}
      </output>
      <details>
        <summary>More assumptions</summary>
        <div className="stack">
          {settings.slice(1).map((_, i) => field(i + 1))}
        </div>
      </details>
      <button className="link" type="button" onClick={() => set(defaults)}>
        Reset example
      </button>
    </div>
  );
}
export function FinanceLab({ id }: { id: string }) {
  if (["statements", "depreciation", "stock", "capex", "cash"].includes(id))
    return (
      <Experiment
        settings={[
          ["Extra amount (£)", 10, 1, 100],
          [
            "Transaction",
            id === "stock" ? 2 : id === "capex" ? 5 : 1,
            1,
            events.length,
            1,
            events,
          ],
          ["Tax rate (%)", 20, 0, 50],
        ]}
      >
        {(amount, n, rate) => {
          const event = events[n - 1],
            a = accounts(event, amount, rate);
          return (
            <>
              <strong>{event} · changes from the starting accounts</strong>
              <span>
                Profit before tax £{fmt(a.pre)}. Tax paid £{fmt(a.taxPaid)}. Net
                income £{fmt(a.net)}.
              </span>
              <span>
                Operating £{fmt(a.operating)} + investing £{fmt(a.investing)} +
                financing £{fmt(a.financing)} gives a cash change of £
                {fmt(a.cash)}.
              </span>
              <span>
                Cash + inventory (£{fmt(a.stock)}) + equipment (£
                {fmt(a.equipment)}) changes assets by £{fmt(a.assets)}. Debt (£
                {fmt(a.debt)}) plus retained earnings (£{fmt(a.net)}) matches.
              </span>
              <small>
                Assume immediate tax relief, interest in operations, no
                dividends or same-period depreciation on new purchases. Sales
                have no extra costs. Negative changes are decreases.
              </small>
            </>
          );
        }}
      </Experiment>
    );
  if (["dcf", "fcff", "wacc"].includes(id))
    return (
      <Experiment
        settings={[
          ["WACC (%)", 10, 1, 20],
          ["Long-run growth (%)", 3, 0, 8],
          ["Operating margin (%)", 15, 5, 35],
          ["Capital expenditure (£m)", 6, 0, 10],
          ["Increase in working capital (£m)", 3, 0, 5],
        ]}
      >
        {(rate, growth, margin, capex, working) => {
          const cash = margin * 0.8 + 2 - capex - working,
            value = perpetuity(cash, rate, growth);
          return (
            <>
              <strong>
                Next year’s free cash flow to the firm · £{fmt(cash)}m
              </strong>
              <span>
                £100m sales at {margin}% operating margin, taxed at 20%. Add £2m
                depreciation, deduct £{capex}m investment and £{working}m
                working capital.
              </span>
              <span>
                {value === null
                  ? "No finite growing perpetuity. Growth must be below WACC so future discounted cash flows shrink."
                  : cash <= 0
                    ? "A non-positive cash flow forever does not give a meaningful going-concern value in this example."
                    : "Value of operations today is £" +
                      fmt(value) +
                      "m. Divide the first annual flow by " +
                      fmt(rate - growth) +
                      "% because the same flow grows at " +
                      growth +
                      "% each year."}
              </span>
              <small>
                Use WACC with pre-financing cash flows. No debt payments have
                been deducted.
              </small>
            </>
          );
        }}
      </Experiment>
    );
  if (["irr", "lbo", "exit"].includes(id))
    return (
      <Experiment
        settings={[
          ["Years held", 4, 1, 12],
          ["Initial payment (£)", 100, 50, 250],
          ["Proceeds (£)", 200, 10, 500],
        ]}
      >
        {(years, cost, exit) => (
          <>
            <strong>
              £{cost} → £{exit} · {fmt(exit / cost)}× capital
            </strong>
            <span>
              {fmt(compound(cost, exit, years)!)}% compounded annually over{" "}
              {years} years. Total return is {fmt(100 * (exit / cost - 1))}%.
            </span>
            <small>
              {exit === 2 * cost
                ? "Rule of 72 estimate for doubling · " +
                  fmt(72 / years) +
                  "%. It is less reliable at high rates. "
                : ""}
              Only two payments on whole-year dates. Use actual date intervals
              for irregular payments. Several sign changes can give more than
              one IRR. For example −£100, £230, −£132 a year apart gives both
              10% and 20%.
            </small>
          </>
        )}
      </Experiment>
    );
  if (["call", "delta", "volatility", "theta", "parity"].includes(id))
    return (
      <Experiment
        settings={[
          ["Share price today (£)", 100, 50, 150],
          ["Strike (£)", 100, 50, 150],
          ["Months to expiry", 12, 1, 36],
          ["Volatility (% per year)", 20, 5, 80],
          ["Interest rate (% per year)", 5, 0, 12],
          ["Dividend yield (% per year)", 0, 0, 10],
          ["Price at expiry (£)", 110, 50, 150],
          ["Premium paid (£)", 8, 0, 60],
        ]}
      >
        {(spot, k, t, vol, r, q, end, paid) => {
          const c = callValue(spot, k, t, vol, r, q)!,
            payoff = Math.max(0, end - k);
          return (
            <>
              <strong>
                European call · model price today £{fmt(c.price)} per share
              </strong>
              <span>
                Delta {c.delta.toFixed(3)} per £1 move in the share. Gamma{" "}
                {c.gamma.toFixed(4)} per £1 measures how delta changes. These
                sensitivities are local.
              </span>
              <span>
                At expiry with the share at £{end}, the right to buy at £{k}{" "}
                pays £{payoff}. After the £{paid} premium, profit per share is £
                {payoff - paid}.
              </span>
              <small>
                Black–Scholes with constant volatility, continuous rates and
                dividend yield. The expiry scenario and premium are separate
                inputs. Ignore financing costs and fees.
              </small>
            </>
          );
        }}
      </Experiment>
    );
  if (["beta", "alpha", "diversification"].includes(id))
    return (
      <Experiment
        settings={[
          ["Benchmark weight (%)", 60, 0, 100],
          ["Return correlation", 0.4, -1, 1, 0.05],
          ["Benchmark volatility (%)", 10, 0, 40],
          ["Benchmark return (%)", 8, -20, 20],
          ["Second asset return (%)", 12, -20, 20],
          ["Cash return (%)", 2, 0, 8],
        ]}
      >
        {(w, corr, bv, br, sr, rf) => {
          const { volatility, beta } = twoAssets(w, corr, bv),
            actual = (w * br + (100 - w) * sr) / 100;
          const expected = beta === null ? null : rf + beta * (br - rf);
          return (
            <>
              <strong>
                Annual volatility {fmt(volatility)}% · return {fmt(actual)}%
              </strong>
              <span>
                {w}% in the benchmark and {100 - w}% in a second asset with 20%
                volatility. Correlation {corr} affects how much the risks
                offset.
              </span>
              <span>
                {beta === null || expected === null
                  ? "Beta and model alpha are undefined when the benchmark has zero variance."
                  : "Portfolio beta is " +
                    fmt(beta) +
                    ". Cash plus beta times the benchmark’s excess return gives " +
                    fmt(expected) +
                    "%. The difference is " +
                    fmt(actual - expected) +
                    " percentage points."}
              </span>
              <small>
                These are assumed risk inputs. One year’s excess over the model
                does not establish persistent skill.
              </small>
            </>
          );
        }}
      </Experiment>
    );
  return null;
}
