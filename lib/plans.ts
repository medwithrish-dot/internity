export const monthlyPence = 799;
export const monthlyPrice = "£" + (monthlyPence / 100).toFixed(2);
export const annualPence = 7999;
export const annualPrice = "£" + (annualPence / 100).toFixed(2);
export const annualSaving =
  "£" + ((monthlyPence * 12 - annualPence) / 100).toFixed(2);
export type BillingPeriod = "month" | "year";
export function billingPeriod(body: unknown): BillingPeriod | null {
  if (!body || typeof body !== "object" || Array.isArray(body)) return null;
  if (!("period" in body))
    return Object.keys(body).length === 0 ? "month" : null;
  return body.period === "month" || body.period === "year" ? body.period : null;
}
export function matchesPlan(
  price: {
    active: boolean;
    unit_amount: number | null;
    currency: string;
    billing_scheme: string;
    recurring: {
      interval: string;
      interval_count: number;
      usage_type: string;
    } | null;
    transform_quantity?: unknown;
  },
  period: BillingPeriod = "month",
) {
  return (
    price.active &&
    price.currency === "gbp" &&
    price.unit_amount === (period === "year" ? annualPence : monthlyPence) &&
    price.billing_scheme === "per_unit" &&
    !price.transform_quantity &&
    price.recurring?.interval === period &&
    price.recurring.interval_count === 1 &&
    price.recurring.usage_type === "licensed"
  );
}
