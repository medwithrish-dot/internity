import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import ts from "typescript";
import * as plans from "../lib/plans.ts";

const price = {
  active: true,
  currency: "gbp",
  unit_amount: 7999,
  billing_scheme: "per_unit",
  recurring: { interval: "year", interval_count: 1, usage_type: "licensed" },
};
test("Yearly price and period match the advertised terms", () => {
  assert.equal(plans.annualPrice, "£79.99");
  assert.ok(plans.matchesPlan(price, "year"));
  assert.ok(!plans.matchesPlan(price));
  for (const patch of [
    { unit_amount: 799 },
    { currency: "usd" },
    { active: false },
    { recurring: { ...price.recurring, interval: "month" } },
    { recurring: { ...price.recurring, interval_count: 2 } },
    { recurring: { ...price.recurring, trial_period_days: 7 } },
  ])
    assert.ok(!plans.matchesPlan({ ...price, ...patch }, "year"));
});
function load(path, dependencies, env) {
  const code = ts.transpileModule(
    readFileSync(new URL("../" + path, import.meta.url), "utf8"),
    {
      compilerOptions: {
        target: ts.ScriptTarget.ES2022,
        module: ts.ModuleKind.CommonJS,
      },
    },
  ).outputText;
  const exports = {};
  new Function("exports", "require", "process", code)(
    exports,
    (id) => dependencies[id],
    { env },
  );
  return exports;
}
test("Checkout and signed event reconciliation handle both periods with a simulated Stripe account", async () => {
  const site = "https://www.internityprep.com";
  const env = {
    STRIPE_PRICE_ID: "monthly",
    STRIPE_ANNUAL_PRICE_ID: "annual",
    STRIPE_SECRET_KEY: "stub",
    STRIPE_WEBHOOK_SECRET: "stub",
    INTERNITY_CHECKOUT: "enabled",
  };
  let subscriptions = [],
    pending = [],
    created,
    expired,
    update;
  const client = {
    prices: {
      retrieve: (id) =>
        id === "annual"
          ? price
          : {
              ...price,
              unit_amount: 799,
              recurring: { ...price.recurring, interval: "month" },
            },
    },
    subscriptions: { list: () => subscriptions },
    checkout: {
      sessions: {
        list: () => ({ data: pending }),
        expire: (id) => (expired = id),
        create: (s) => {
          created = s;
          return { url: "checkout" };
        },
      },
    },
    webhooks: {
      constructEvent: () => ({
        type: "customer.subscription.updated",
        data: { object: { customer: "c" } },
      }),
    },
  };
  class Issue extends Error {
    constructor(message, status) {
      super(message);
      this.status = status;
    }
  }
  const store = {
    Issue,
    viewer: () => ({ user: { email: "user@example.org", id: "u" } }),
    local: false,
    failure: (e) => {
      if (!(e instanceof Issue)) throw e;
      return new Response(null, { status: e.status });
    },
  };
  const db = {
    admin: () => ({
      from: () => ({
        select: () => ({
          eq: () => ({ single: () => ({ data: { stripe_customer_id: "c" } }) }),
        }),
        update: (row) => ({
          eq: () => {
            update = row;
            return {};
          },
        }),
      }),
    }),
  };
  const billing = load(
    "lib/billing.ts",
    {
      "./store": store,
      "./site": { configuredSite: () => site },
      "./plans": plans,
      "./supabase/admin": db,
      stripe: {
        default: class {
          constructor() {
            return client;
          }
        },
      },
    },
    env,
  );
  const webhook = load(
    "app/api/stripe/webhook/route.ts",
    {
      "@/lib/billing": billing,
      "@/lib/store": store,
      "@/lib/supabase/admin": db,
    },
    env,
  );
  const checkout = (body) =>
    billing.billing(
      new Request(site, {
        method: "POST",
        headers: { origin: site },
        body: JSON.stringify(body),
      }),
      true,
    );
  const sync = () =>
    webhook.POST(
      new Request(site, {
        method: "POST",
        headers: { "stripe-signature": "stub" },
      }),
    );
  assert.equal((await checkout({ period: "weekly" })).status, 400);
  assert.equal((await checkout({})).status, 200);
  assert.equal(created.line_items[0].price, "monthly");
  assert.equal(created.subscription_data?.trial_period_days, undefined);
  assert.equal(created.subscription_data?.trial_end, undefined);
  pending = [
    {
      id: "old",
      mode: "subscription",
      status: "open",
      url: "pending",
      metadata: created.metadata,
    },
  ];
  assert.equal(
    (await (await checkout({ period: "month" })).json()).url,
    "pending",
  );
  assert.equal((await checkout({ period: "year" })).status, 200);
  assert.equal(expired, "old");
  assert.equal(created.line_items[0].price, "annual");
  assert.equal(created.subscription_data?.trial_period_days, undefined);
  assert.equal(created.subscription_data?.trial_end, undefined);
  assert.ok(created.cancel_url.includes("billing=year"));
  const sub = (id, status) => ({
    id,
    status,
    items: { data: [{ price: { id } }] },
  });
  for (const id of ["monthly", "annual"]) {
    subscriptions = [sub(id, "trialing")];
    await sync();
    assert.deepEqual(update, { plan: "free", stripe_subscription_id: null });
  }
  subscriptions = [sub("monthly", "active")];
  await sync();
  assert.equal(update.plan, "premium");
  assert.equal((await checkout({ period: "year" })).status, 409);
  subscriptions = [sub("monthly", "canceled"), sub("annual", "active")];
  assert.equal((await checkout({ period: "month" })).status, 409);
  await sync();
  assert.deepEqual(update, {
    plan: "premium",
    stripe_subscription_id: "annual",
  });
  subscriptions = [sub("annual", "canceled"), sub("other", "active")];
  await sync();
  assert.equal(update.plan, "free");
  delete env.STRIPE_ANNUAL_PRICE_ID;
  assert.equal((await checkout({ period: "year" })).status, 409);
});
