export const monthlyPence = 799;
export const monthlyPrice = "£" + (monthlyPence / 100).toFixed(2);
export const maxPence = 9000;
export const maxPrice = "£" + maxPence / 100;
export type PaidTier = "premium" | "max";
export function reviewAllowance(base: number, max: boolean) {
  return Number.isSafeInteger(base) &&
    base > 0 &&
    base <= Math.floor(Number.MAX_SAFE_INTEGER / 5)
    ? base * (max ? 5 : 1)
    : 0;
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
  tier: PaidTier = "premium",
) {
  return (
    price.active &&
    price.currency === "gbp" &&
    price.unit_amount === (tier === "max" ? maxPence : monthlyPence) &&
    price.billing_scheme === "per_unit" &&
    !price.transform_quantity &&
    price.recurring?.interval === "month" &&
    price.recurring.interval_count === 1 &&
    price.recurring.usage_type === "licensed"
  );
}
