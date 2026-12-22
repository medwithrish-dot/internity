import assert from "node:assert/strict";
import { test } from "node:test";
import {
  accounts,
  events,
  callValue,
  twoAssets,
  quote,
  initialBook,
} from "../lib/labs.ts";
test("every statement scenario balances across tax rates and magnitudes", () => {
  for (const event of events)
    for (let amount = 1; amount <= 100; amount++)
      for (const tax of [0, 12, 20, 33, 50]) {
        const a = accounts(event, amount, tax);
        assert.ok(Math.abs(a.assets - a.debt - a.net) < 1e-9);
        assert.ok(
          Math.abs(a.cash - a.operating - a.investing - a.financing) < 1e-9,
        );
      }
  assert.equal(accounts("Depreciation", 10, 20).cash, 2);
  assert.equal(accounts("Inventory paid in cash", 10, 20).cash, -10);
  assert.equal(accounts("Loan drawn", 10, 20).net, 0);
  assert.equal(accounts("Interest paid", 10, 20).cash, -8);
});
test("European call prices, sensitivities, dividends and risk controls", () => {
  const call = (s, q = 0) => callValue(s, 100, 12, 20, 5, q);
  const c = call(100);
  assert.equal(c.price.toFixed(4), "10.4506");
  assert.equal(c.delta.toFixed(4), "0.6368");
  assert.equal(c.gamma.toFixed(5), "0.01876");
  assert.ok(call(100, 3).price < c.price);
  assert.ok(
    Math.abs((call(100.01).price - call(99.99).price) / 0.02 - c.delta) <
      0.00001,
  );
  assert.ok(
    Math.abs((call(100.01).delta - call(99.99).delta) / 0.02 - c.gamma) <
      0.00001,
  );
  assert.equal(callValue(100, 100, 0, 20, 5, 0), null);
  assert.equal(twoAssets(50, -1, 20).volatility, 0);
  assert.equal(twoAssets(50, 1, 10).volatility, 15);
  assert.equal(twoAssets(50, 0.5, 10).beta, 1);
  assert.equal(twoAssets(50, 0.5, 0).beta, null);
});
test("two-sided quotes reconcile holdings, cash, adverse selection and no fills", () => {
  assert.equal(quote(initialBook, 100, 100, 0.4, 0.2), null);
  const short = quote(initialBook, 99, 101, 0.9, 0.1);
  assert.deepEqual(
    [short.mid, short.cash, short.holding, short.mark],
    [102, 101, -1, -1],
  );
  const flat = quote(short, 100, 104, 0.2, 0.65);
  assert.deepEqual(
    [flat.price, flat.cash, flat.holding, flat.mark],
    [100, 1, 0, 1],
  );
  assert.equal(quote(flat, 94, 111, 0.9, 0.1).price, null);
  assert.equal(quote(initialBook, 99, 101, 0.15, 0.96).mark, -1);
});
