import { matchesPlan } from "@/lib/plans";
import { stripe } from "@/lib/billing";
import { admin } from "@/lib/supabase/admin";
import { failure } from "@/lib/store";
export async function POST(req: Request) {
  const sig = req.headers.get("stripe-signature"),
    secret = process.env.STRIPE_WEBHOOK_SECRET,
    price = process.env.STRIPE_PRICE_ID;
  if (!sig || !secret || !price) return new Response(null, { status: 400 });
  try {
    const client = stripe();
    let event;
    try {
      event = client.webhooks.constructEvent(await req.text(), sig, secret);
    } catch {
      return new Response(null, { status: 400 });
    }
    if (
      [
        "customer.subscription.created",
        "customer.subscription.updated",
        "customer.subscription.deleted",
        "checkout.session.completed",
      ].includes(event.type)
    ) {
      const item = event.data.object;
      if (
        "customer" in item &&
        typeof item.customer === "string" &&
        (!("mode" in item) || item.mode === "subscription")
      ) {
        const customer = item.customer;
        // Read the current state so delayed and duplicate events converge.
        const maxPrice = process.env.STRIPE_MAX_PRICE_ID;
        let plan: "free" | "premium" | "max" = "free";
        let subscriptionId: string | null = null;
        for (const [tier, id] of [
          ["max", maxPrice],
          ["premium", price],
        ] as const) {
          if (!id || (tier === "max" && id === price)) continue;
          const subs = await client.subscriptions.list({
            customer,
            price: id,
            status: "all",
            limit: 100,
          });
          const active = subs.data.find(
            (s) =>
              ["active", "trialing"].includes(s.status) &&
              s.items.data.some(
                (item) =>
                  item.price.id === id &&
                  (tier === "premium" ||
                    matchesPlan({ ...item.price, active: true }, tier)),
              ),
          );
          if (active) {
            plan = tier;
            subscriptionId = active.id;
            break;
          }
        }
        const { error } = await admin()
          .from("profiles")
          .update({
            plan,
            stripe_subscription_id: subscriptionId,
          })
          .eq("stripe_customer_id", customer);
        if (error) throw error;
      }
    }
    return Response.json({ received: true });
  } catch (e) {
    return failure(e);
  }
}
