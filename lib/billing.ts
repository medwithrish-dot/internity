import { billingPeriod, matchesPlan } from "./plans";
import Stripe from "stripe";
import { viewer, local, Issue, failure } from "./store";
import { admin } from "./supabase/admin";
import { configuredSite } from "./site";
export function stripe() {
  const key = process.env.STRIPE_SECRET_KEY;
  if (local || !key) throw new Issue("Billing is unavailable.", 503);
  return new Stripe(key);
}
export function priceIds() {
  return {
    month: process.env.STRIPE_PRICE_ID,
    year: process.env.STRIPE_ANNUAL_PRICE_ID,
  };
}
export async function billing(req: Request, checkout: boolean) {
  try {
    const site = configuredSite();
    if (!site || req.headers.get("origin") !== site)
      throw new Issue("Invalid origin.", 403);
    const { user, premium } = await viewer();
    if (!user?.email) throw new Issue("Log in to continue.", 401);
    const client = stripe(),
      db = admin();
    const { data, error } = await db
      .from("profiles")
      .select("stripe_customer_id")
      .eq("id", user.id)
      .single();
    if (error) throw new Issue("Unable to find profile.", 409);
    let customer = data.stripe_customer_id;
    if (checkout) {
      const period = billingPeriod(await req.json().catch(() => null));
      if (!period) throw new Issue("Choose monthly or yearly billing.", 400);
      const ids = priceIds(),
        price = ids[period];
      if (
        process.env.INTERNITY_CHECKOUT !== "enabled" ||
        !price ||
        !process.env.STRIPE_WEBHOOK_SECRET ||
        premium
      )
        throw new Issue("Checkout is unavailable.", 409);
      if (!matchesPlan(await client.prices.retrieve(price), period))
        throw new Issue(
          "This billing option is unavailable. No payment was taken.",
          409,
        );
      if (!customer) {
        customer = (
          await client.customers.create(
            { email: user.email, metadata: { supabase_user_id: user.id } },
            { idempotencyKey: "customer-" + user.id },
          )
        ).id;
        const result = await db
          .from("profiles")
          .update({ stripe_customer_id: customer })
          .eq("id", user.id)
          .is("stripe_customer_id", null)
          .select("id")
          .single();
        if (result.error)
          throw new Issue("Could not link customer. Please retry.", 409);
      }
      // Avoid buying a subscription twice during webhook delays.
      const existing = client.subscriptions.list({
        customer,
        status: "all",
        limit: 100,
      });
      for await (const s of existing)
        if (
          !["canceled", "incomplete_expired"].includes(s.status) &&
          s.items.data.some((item) =>
            Object.values(ids).includes(item.price.id),
          )
        )
          throw new Issue(
            "Manage your existing subscription in your account.",
            409,
          );
      const pending = await client.checkout.sessions.list({
        customer,

        limit: 100,
      });
      const pendingPlan = pending.data.find(
        (s) => s.mode === "subscription" && s.status === "open",
      );
      if (pendingPlan) {
        if (pendingPlan.metadata?.price === price && pendingPlan.url)
          return Response.json({ url: pendingPlan.url });
        if (
          pendingPlan.metadata?.supabase_user_id !== user.id ||
          !pendingPlan.metadata.price ||
          !Object.values(ids).includes(pendingPlan.metadata.price)
        )
          throw new Issue(
            "Another checkout is open. Please close it before continuing.",
            409,
          );
        // Only expire this user's unfinished checkout when switching billing periods.
        await client.checkout.sessions.expire(pendingPlan.id);
      }
      const session = await client.checkout.sessions.create(
        {
          mode: "subscription",
          customer,
          line_items: [{ price, quantity: 1 }],
          metadata: { supabase_user_id: user.id, price },
          success_url: site + "/dashboard?checkout=success",
          cancel_url: site + "/pricing?billing=" + period + "#premium",
        },
        {
          idempotencyKey:
            "plan-" + user.id + "-" + (pending.data[0]?.id ?? "first"),
        },
      );
      return Response.json({ url: session.url });
    }
    if (!customer) throw new Issue("No billing account linked.", 404);
    return Response.json({
      url: (
        await client.billingPortal.sessions.create({
          customer,
          return_url: site + "/account",
        })
      ).url,
    });
  } catch (e) {
    return failure(e);
  }
}
