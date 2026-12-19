export const monthlyPence = 799;
export const monthlyPrice = "£" + (monthlyPence / 100).toFixed(2);
export function matchesPlan(price: {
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
}) {
  return (
    price.active &&
    price.currency === "gbp" &&
    price.unit_amount === monthlyPence &&
    price.billing_scheme === "per_unit" &&
    !price.transform_quantity &&
    price.recurring?.interval === "month" &&
    price.recurring.interval_count === 1 &&
    price.recurring.usage_type === "licensed"
  );
}
