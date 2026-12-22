// All monetary inputs are fictional and use the same reporting currency.
export const events = [
  "Depreciation",
  "Inventory paid in cash",
  "Cash sales",
  "Overhead paid",
  "Capital expenditure",
  "Loan drawn",
  "Interest paid",
] as const;
export function accounts(
  event: (typeof events)[number],
  amount: number,
  tax: number,
) {
  const delta = events.map((e) => (e === event ? amount : 0));
  const [dep, stock, sales, cost, capex, debt, interest] = delta;
  const pre = sales - cost - dep - interest;
  const taxPaid = (pre * tax) / 100,
    net = pre - taxPaid;
  const operating = net + dep - stock,
    investing = -capex,
    financing = debt;
  const cash = operating + investing + financing;
  const equipment = capex - dep;
  return {
    pre,
    taxPaid,
    net,
    operating,
    investing,
    financing,
    cash,
    stock,
    equipment,
    debt,
    assets: cash + stock + equipment,
  };
}

// Standard normal CDF via the five-term polynomial approximation (A&S 26.2.17).
const density = (x: number) => Math.exp((-x * x) / 2) / Math.sqrt(2 * Math.PI);
function normal(x: number) {
  const t = 1 / (1 + 0.2316419 * Math.abs(x));
  const tail =
    density(x) *
    t *
    (0.31938153 +
      t *
        (-0.356563782 +
          t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
  return x < 0 ? tail : 1 - tail;
}
export function callValue(
  spot: number,
  strike: number,
  months: number,
  vol: number,
  rate: number,
  yieldPct: number,
) {
  if (
    spot <= 0 ||
    strike <= 0 ||
    months <= 0 ||
    vol <= 0 ||
    ![spot, strike, months, vol, rate, yieldPct].every(Number.isFinite)
  )
    return null;
  const t = months / 12,
    r = rate / 100,
    q = yieldPct / 100,
    sigma = vol / 100;
  const width = sigma * Math.sqrt(t);
  const d1 =
    (Math.log(spot / strike) + (r - q + (sigma * sigma) / 2) * t) / width;
  const carry = Math.exp(-q * t);
  const delta = carry * normal(d1);
  return {
    price: Math.max(
      0,
      spot * delta - strike * Math.exp(-r * t) * normal(d1 - width),
    ),
    delta,
    gamma: (carry * density(d1)) / (spot * width),
  };
}
export function twoAssets(
  weight: number,
  correlation: number,
  benchmarkVol: number,
) {
  // Asset A is the benchmark. Asset B has fixed 20% volatility.
  const a = weight / 100,
    b = 1 - a;
  const x = a * benchmarkVol,
    y = b * 20;
  const volatility = Math.sqrt(
    Math.max(0, x * x + y * y + 2 * correlation * x * y),
  );
  const beta =
    benchmarkVol === 0 ? null : a + (b * correlation * 20) / benchmarkVol;
  return { volatility, beta };
}

export type Round = {
  mid: number;
  holding: number;
  cash: number;
  change: number;
  side: string;
  price: number | null;
  mark: number;
  spread: number;
};
export const initialBook: Round = {
  mid: 100,
  holding: 0,
  cash: 0,
  change: 0,
  side: "",
  price: null,
  mark: 0,
  spread: 0,
};
// A single synthetic order and repricing per round. Both random draws are injectable for tests.
export function quote(
  book: Round,
  bid: number,
  ask: number,
  move: number,
  order: number,
): Round | null {
  if (![bid, ask].every(Number.isInteger) || bid < 1 || ask > 200 || bid >= ask)
    return null;
  const signal = move < 0.3 ? -2 : move > 0.7 ? 2 : 0;
  const mid = book.mid + signal;
  const buyer = order < 0.5 + signal * 0.16;
  const fill = buyer ? ask <= mid + 1 : bid >= mid - 1;
  const change = fill ? (buyer ? -1 : 1) : 0;
  const price = fill ? (buyer ? ask : bid) : null;
  const holding = book.holding + change;
  const cash = book.cash - change * (price ?? 0);
  return {
    mid,
    holding,
    cash,
    change,
    side: buyer ? "Buyer" : "Seller",
    price,
    mark: cash + holding * mid,
    spread: ask - bid,
  };
}
