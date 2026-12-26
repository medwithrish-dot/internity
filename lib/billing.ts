import { matchesPlan } from "./plans";
import Stripe from "stripe";
import { viewer, local, Issue, failure } from "./store";
import { admin } from "./supabase/admin";
import { configuredSite } from "./site";
export function stripe() {
  const key = process.env.STRIPE_SECRET_KEY;
  if (local || !key) throw new Issue("Billing is unavailable.", 503);
  return new Stripe(key);
}
export async function billing(req: Request, checkout: boolean) {
  try {
    const site = configuredSite();
    if (!site || req.headers.get("origin") !== site)
      throw new Issue("Invalid origin.", 403);
    const { user, premium, complimentary } = await viewer();
    if (!user?.email) throw new Issue("Log in to continue.", 401);
    const tier =
      checkout && new URL(req.url).searchParams.get("tier") === "max"
        ? "max"
        : "premium";
    const client = stripe(),
      db = admin(),
      price =
        tier === "max"
          ? process.env.STRIPE_MAX_PRICE_ID
          : process.env.STRIPE_PRICE_ID;
    const { data, error } = await db
      .from("profiles")
      .select("stripe_customer_id")
      .eq("id", user.id)
      .single();
    if (error) throw new Issue("Unable to find profile.", 409);
    let customer = data.stripe_customer_id;
    if (checkout) {
      if (
        process.env.INTERNITY_CHECKOUT !== "enabled" ||
        !price ||
        !process.env.STRIPE_PRICE_ID ||
        !process.env.STRIPE_WEBHOOK_SECRET ||
        (premium && !(tier === "max" && complimentary)) ||
        (tier === "max" &&
          (price === process.env.STRIPE_PRICE_ID ||
            process.env.INTERNITY_SESSION_LIMITS !== "1"))
      )
        throw new Issue("Checkout is unavailable.", 409);
      if (!matchesPlan(await client.prices.retrieve(price), tier))
        throw new Issue(
          "This monthly plan is unavailable. No payment was taken.",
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
      // A subscriber changes tiers through the portal instead of buying twice.
      const existing = await client.subscriptions.list({
        customer,
        status: "all",
        limit: 100,
      });
      if (
        existing.data.some(
          (s) =>
            !["canceled", "incomplete_expired"].includes(s.status) &&
            s.items.data.some((item) =>
              [
                process.env.STRIPE_PRICE_ID,
                process.env.STRIPE_MAX_PRICE_ID,
              ].includes(item.price.id),
            ),
        )
      )
        throw new Issue(
          "Manage your existing subscription before changing plans.",
          409,
        );
      const pending = await client.checkout.sessions.list({
        customer,
        status: "open",
        limit: 100,
      });
      const pendingPlan = pending.data.find((s) => s.mode === "subscription");
      if (pendingPlan) {
        if (pendingPlan.metadata?.price === price && pendingPlan.url)
          return Response.json({ url: pendingPlan.url });
        throw new Issue(
          "Another subscription checkout is open. Complete it or let it expire before switching plans.",
          409,
        );
      }
      const session = await client.checkout.sessions.create(
        {
          mode: "subscription",
          customer,
          line_items: [{ price, quantity: 1 }],
          metadata: { supabase_user_id: user.id, price },
          success_url: site + "/dashboard?checkout=success",
          cancel_url: site + "/pricing",
        },
        {
          idempotencyKey:
            "plan-" + user.id + "-" + Math.floor(Date.now() / 1800000),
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
