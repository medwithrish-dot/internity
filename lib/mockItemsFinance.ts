import { fmt, type Calculation, type Random } from "./mockItemsCore.ts";

// All firms and transactions are fictional. Each item states its own assumptions.
export function financeCases(role: string, r: Random): Calculation[] {
  const x = r(12, 44),
    y = r(5, 11),
    z = r(2, 4),
    a = r(50, 95),
    p = 5 * r(3, 9),
    b = 5 * r(11, 17);
  const gross = x * y,
    cash = y * z,
    rate = 100 + p;
  switch (role) {
    case "banking":
      return [
        [
          "Enterprise value",
          `A bidder offers £${gross}m for all ordinary shares. The target has £${a}m debt and £${cash}m cash. With no other adjustments, what enterprise value does this imply in £m?`,
          gross + a - cash,
          `Add debt and remove cash. ${gross} + ${a} − ${cash}`,
          [gross + a + cash, gross - a + cash, gross + a],
        ],
        [
          "Valuation multiples",
          `A target has £${x}m EBITDA and £${y}m net debt. The agreed EV/EBITDA multiple is ${z + 5}×. What equity value follows in £m?`,
          x * (z + 5) - y,
          `Multiply EBITDA by the multiple, then deduct net debt. ${x} × ${z + 5} − ${y}`,
          [x * (z + 5) + y, x * (z + 5)],
        ],
        [
          "Offer premium",
          `A buyer offers ${z * rate}p per share for a stock trading at ${z * 100}p before the bid. What percentage premium is offered?`,
          p,
          `Measure the increase relative to the unaffected price. 100 × (${z * rate} − ${z * 100}) ÷ ${z * 100}`,
          [rate, z * p],
        ],
        [
          "Advisory fee",
          `An M&A fee is £${z}m plus ${y * 10} basis points on consideration above £100m. Total consideration is £${100 + 10 * x}m. What is the fee in £m?`,
          z + (x * y) / 100,
          `Apply the variable fee to the excess only. ${z} + ${10 * x} × ${y * 10} ÷ 10,000`,
          [(x * y) / 100, z + ((x + 10) * y) / 100],
        ],
        [
          "Share exchange",
          `The buyer has ${a}m shares outstanding. It issues ${z} buyer shares for every 5 target shares to acquire all ${5 * x}m target shares. How many million buyer shares will then be outstanding?`,
          a + x * z,
          `Add the newly issued shares to existing shares. ${a} + ${5 * x} × ${z} ÷ 5`,
          [x * z, a + 5 * x],
        ],
        [
          "Financing mix",
          `An acquisition costs £${10 * x}m plus £${z}m in cash fees. New debt covers ${p}% of the purchase price alone. What cash equity contribution in £m funds the rest?`,
          (10 * x * (100 - p)) / 100 + z,
          `The equity funds all fees and ${100 - p}% of price. ${10 * x} × ${100 - p}% + ${z}`,
          [(10 * x * p) / 100 + z, (10 * x * (100 - p)) / 100],
        ],
        [
          "Run-rate synergies",
          `Buyer and target EBITDA are £${a}m and £${x}m. The deal removes £${y}m of annual costs but adds £${z}m of recurring support costs. What is combined annual EBITDA in £m?`,
          a + x + y - z,
          `Include only recurring net savings. ${a} + ${x} + ${y} − ${z}`,
          [a + x, a + x + y, a + x - y + z],
        ],
        [
          "Discounted cash flow",
          `A business will receive £${fmt((x * (100 + y)) / 100)}m in exactly one year. At a ${y}% annual discount rate, what is that cash flow worth today in £m?`,
          x,
          `Undo one year of growth. ${fmt((x * (100 + y)) / 100)} ÷ ${fmt(1 + y / 100)}`,
        ],
      ];
    case "markets":
      return [
        [
          "Bid–ask spread",
          `A market maker quotes ${a * 10}p bid and ${a * 10 + z}p ask. What is the immediate round-trip spread cost in pounds on ${x * 100} shares if quotes stay fixed?`,
          x * z,
          `Buy at ask and sell at bid. ${z}p × ${x * 100} ÷ 100`,
          [x * z * 100, (x * z) / 2],
        ],
        [
          "Futures P&L",
          `A trader is short ${x} contracts worth £${y} per tick. The market rises ${z} ticks. What is the signed P&L in pounds?`,
          -x * y * z,
          `A short position loses on a rise. −${x} × ${y} × ${z}`,
          [x * y * z, -x * z, -x * y],
        ],
        [
          "FX conversion",
          `One pound buys ${fmt(1 + x / 100)} dollars. How many dollars will £${a * 100} buy with no charges?`,
          a * (100 + x),
          `Multiply pounds by dollars per pound. ${a * 100} × ${fmt(1 + x / 100)}`,
        ],
        [
          "Order book",
          `An order buys ${5 * x} shares. The first ${2 * x} fill at ${a}p and the rest at ${a + y}p. What is the average execution price in pence?`,
          a + (3 * y) / 5,
          `Weight prices by shares. (2 × ${a} + 3 × ${a + y}) ÷ 5`,
          [a + y / 2, a + (2 * y) / 5, a + y],
        ],
        [
          "Call option",
          `A call with strike £${a} costs £${z}. At expiry the share is £${a + y}. What is net profit per share to the buyer, ignoring financing?`,
          y - z,
          `Deduct the premium from intrinsic value. ${a + y} − ${a} − ${z}`,
          [y, y + z],
        ],
        [
          "Bond repricing",
          `A position loses £${x} per basis point rise in yield. If the yield rises ${y} basis points, what is the approximate loss in pounds, stated as a positive amount?`,
          x * y,
          `Multiply the sensitivity by the move. ${x} × ${y}`,
          [(x * y) / 100, x * y * 100],
        ],
        [
          "Fair quote",
          `A contract pays ${a} points with probability ${p}% and ${x} otherwise. Ignoring discounting and risk adjustments, calculate the expected payout.`,
          (a * p + x * (100 - p)) / 100,
          `Weight each payout. ${p}% × ${a} + ${100 - p}% × ${x}`,
          [(a + x) / 2, (a * p) / 100],
        ],
        [
          "Hedge quantity",
          `A desk owns ${x * 1000} shares. Each short contract offsets exactly ${z * 100} shares. How many whole contracts can it sell without hedging more than the holding?`,
          Math.floor((10 * x) / z),
          `Discard any fractional contract. floor(${x * 1000} ÷ ${z * 100})`,
        ],
      ];
    case "quant":
      return [
        [
          "Indicator expectation",
          `Each of ${x * 20} signals has a ${p}% chance of firing. What is the expected count, even if signals are correlated?`,
          (x * p) / 5,
          `Sum individual probabilities. ${x * 20} × ${p}%`,
          [(x * 20 * (100 - p)) / 100, x * 20],
        ],
        [
          "Conditional probability",
          `Of ${a * 10} observations, 200 triggered a rule. Of these, ${p * 2} predicted a gain correctly. Given a trigger, what was the percentage chance of a correct gain prediction?`,
          p,
          `Restrict the denominator to triggers. 100 × ${p * 2} ÷ 200`,
          [p * 2, 100 - p],
        ],
        [
          "Pair features",
          `A model compares every distinct unordered pair of ${x} signals once, excluding self-pairs. How many comparisons are needed?`,
          (x * (x - 1)) / 2,
          `Correct double counting by dividing by two. ${x} × ${x - 1} ÷ 2`,
          [x * x, x * (x - 1), (x * (x + 1)) / 2],
        ],
        [
          "Independent events",
          `Two independent feeds are late with probabilities ${p}% and ${b}%. What is the percentage chance exactly one is late?`,
          (p * (100 - b) + b * (100 - p)) / 100,
          `Add the disjoint cases. (${p} × ${100 - b} + ${100 - p} × ${b}) ÷ 100`,
          [(p * b) / 100, ((100 - p) * (100 - b)) / 100],
        ],
        [
          "Linear model",
          `A signal model predicts ${x} + ${z}A − ${y}B. At A = ${a} and B = ${z}, what does it predict?`,
          x + z * a - y * z,
          `Insert the features with their signs. ${x} + ${z} × ${a} − ${y} × ${z}`,
          [x + z * a + y * z, z * a - y * z],
        ],
        [
          "Noise scaling",
          `Independent daily shocks have zero mean and standard deviation ${x} units. What is the standard deviation of their sum over ${z * z} days?`,
          x * z,
          `Variances add. Multiply the daily standard deviation by the square root of days. ${x} × ${z}`,
          [x * z * z, x / z],
        ],
        [
          "Strategy expectation",
          `A trade earns ${x} points with probability ${b}% and loses ${y} otherwise. Subtract a fixed ${z} points per trade. What is the expected net result?`,
          (b * x - (100 - b) * y) / 100 - z,
          `Weight the signed outcomes before costs. ${b}% × ${x} − ${100 - b}% × ${y} − ${z}`,
          [(b * x - (100 - b) * y) / 100, x - y - z],
        ],
        [
          "Rolling windows",
          `A series has ${a} daily returns. Use complete overlapping windows of length ${x}, moving one day at a time. How many window averages are available?`,
          a - x + 1,
          `Include the first complete window. ${a} − ${x} + 1`,
          [a - x, Math.floor(a / x)],
        ],
      ];
    case "asset":
      return [
        [
          "Portfolio return",
          `A portfolio starts with ${p}% in a fund returning ${x}% and the rest in cash returning ${z}%. Find the portfolio return as a percentage, with no rebalancing.`,
          (p * x + (100 - p) * z) / 100,
          `Weight by initial allocations. (${p} × ${x} + ${100 - p} × ${z}) ÷ 100`,
          [(x + z) / 2, (p * x) / 100],
        ],
        [
          "Fund flows",
          `A fund starts at £${10 * x}m, earns ${y}%, then receives £${a}m in subscriptions and pays £${z}m of redemptions. Find closing assets in £m.`,
          10 * x + (x * y) / 10 + a - z,
          `Apply the return before flows. ${x * 10} × ${fmt(1 + y / 100)} + ${a} − ${z}`,
          [x * 10 + a - z, x * 10 + (x * y) / 10],
        ],
        [
          "Net asset value",
          `A fund holds £${gross + z}m in assets and owes £${z}m. It has ${y}m units. What is each unit worth in pounds?`,
          x,
          `Net liabilities before dividing by units. (${gross + z} − ${z}) ÷ ${y}`,
        ],
        [
          "Active return",
          `The fund earned ${fmt(y + x / 100)}% and the benchmark earned ${y}%. How many basis points did the fund outperform by?`,
          x,
          `One percentage point is 100 basis points. (${fmt(y + x / 100)} − ${y}) × 100`,
          [x / 100, x / 10],
        ],
        [
          "Fund expenses",
          `Average assets are £${x}m. The annual fee is ${b} basis points. What fee accrues over one quarter in pounds on a straight-line basis?`,
          x * b * 25,
          `Charge a quarter of the annual fee. ${x},000,000 × ${b} ÷ 10,000 ÷ 4`,
          [x * b * 100, x * b],
        ],
        [
          "Allocation drift",
          `A £${a * 10}m fund now has ${p + z}% in credit. With total value fixed, how many £m of credit must it sell to return to ${p}%?`,
          (a * z) / 10,
          `Reduce exposure by ${z} percentage points. ${a * 10} × ${z}%`,
          [(a * p) / 10],
        ],
        [
          "Return contribution",
          `A holding gains ${y}% from a starting weight of ${x}%. How many percentage points does this add to portfolio return?`,
          (x * y) / 100,
          `Use the starting weight as a fraction. ${x}/100 × ${y}`,
          [x * y, x + y],
        ],
        [
          "Income yield",
          `A holding bought for £${x * 100} pays £${x * y} of income per year. Find its annual yield on cost as a percentage.`,
          y,
          `Divide income by cost. 100 × ${x * y} ÷ ${x * 100}`,
        ],
      ];
    case "private":
      return [
        [
          "Equity multiple",
          `A sponsor invested £${x}m. It receives £${z}m in dividends and exits for £${x * y - z}m. What is the gross multiple of invested capital?`,
          y,
          `Include every distribution. (${z} + ${x * y - z}) ÷ ${x}`,
        ],
        [
          "Debt paydown",
          `At entry a business has £${a}m net debt. Annual principal repayments of £${y}m run for ${z} years, with cash unchanged. Find exit net debt in £m.`,
          a - y * z,
          `Subtract scheduled repayments. ${a} − ${y} × ${z}`,
          [a - y, a + y * z],
        ],
        [
          "Exit bridge",
          `A sponsor owns all shares. Exit EBITDA is £${x}m and EV/EBITDA is ${y}×. Gross borrowings are £${a}m and cash is £${z}m. Find exit equity in £m.`,
          gross - a + z,
          `Deduct borrowing and add cash. ${x} × ${y} − ${a} + ${z}`,
          [gross, gross - a],
        ],
        [
          "Carry",
          `A fund distributes £${a + x}m after investing £${a}m. The manager earns ${p}% of profits above invested capital, without a hurdle. What carry is due in £m?`,
          (x * p) / 100,
          `Apply carry only to profit. (${a + x} − ${a}) × ${p}%`,
          [((a + x) * p) / 100, x],
        ],
        [
          "Committed capital",
          `LPs commit £${a * 10}m and ${p}% is called. With no recycling, how much remains uncalled in £m?`,
          (a * (100 - p)) / 10,
          `Use the uncalled share. ${a * 10} × ${100 - p}%`,
          [(a * p) / 10],
        ],
        [
          "Entry leverage",
          `A buyout permits ${z}× EBITDA in senior debt and ${y - z}× in junior debt. EBITDA is £${x}m. What is total debt capacity in £m?`,
          x * y,
          `Sum the two tranches. ${x} × (${z} + ${y - z})`,
          [x * z, x * (y - z)],
        ],
        [
          "Minority stake",
          `An investor pays £${(p * x) / 5}m for ${p}% of a company entirely via newly issued shares. What is the pre-money equity value in £m?`,
          20 * x - (p * x) / 5,
          `Divide the investment by the stake and subtract new cash. ${(p * x) / 5} ÷ ${p}% − ${(p * x) / 5}`,
          [20 * x],
        ],
        [
          "Value creation",
          `Entry EBITDA was £${x}m and it grows to £${x + z}m. With EV/EBITDA constant at ${y}×, how much does enterprise value grow in £m?`,
          z * y,
          `Only the EBITDA change contributes. (${x + z} − ${x}) × ${y}`,
          [(x + z) * y, x * y],
        ],
      ];

    case "accounting":
      return [
        [
          "Accruals",
          `A company pays £${12 * x}k for a year of cover in advance. After ${y} complete months, using straight-line recognition, how much remains prepaid in £k?`,
          x * (12 - y),
          `Recognise only the elapsed months. ${12 * x} ÷ 12 × ${12 - y}`,
          [x * y, x],
        ],
        [
          "Depreciation",
          `Equipment costs £${gross + z}k and its expected residual is £${z}k. What is the annual straight-line depreciation over ${y} years in £k?`,
          x,
          `Spread depreciable cost evenly. (${gross + z} − ${z}) ÷ ${y}`,
        ],
        [
          "Inventory",
          `Opening stock was £${x}k and net purchases £${a}k. Closing stock was £${y}k. Calculate cost of goods sold in £k.`,
          x + a - y,
          `Deduct stock held back. ${x} + ${a} − ${y}`,
          [x + a + y, a - y],
        ],
        [
          "Cash conversion",
          `Operating profit is £${a}k after £${z}k of depreciation. Receivables rise £${x}k and payables rise £${y}k. With no other adjustments, find operating cash before tax in £k.`,
          a + z - x + y,
          `Add back depreciation and changes in payables, deduct the increase in receivables. ${a} + ${z} − ${x} + ${y}`,
          [a - x + y, a + z + x - y],
        ],
        [
          "Deferred revenue",
          `Customers pay £${x * y}k up front for ${y} identical workshops. After ${z} workshops, how much revenue has been earned in £k if allocated equally?`,
          x * z,
          `Recognise only delivered sessions. ${x * y} ÷ ${y} × ${z}`,
          [x * (y - z), x * y],
        ],
        [
          "Receivables",
          `Opening trade debtors were £${x}k. Credit sales totalled £${a}k, closing debtors were £${y}k and write-offs £${z}k. With no other movements, what cash was collected in £k?`,
          x + a - y - z,
          `Opening balance plus sales equals collections, write-offs and closing balance. ${x} + ${a} − ${y} − ${z}`,
          [x + a - y, x + a - y + z],
        ],
        [
          "Gross margin",
          `Revenue is £${20 * x}k and direct cost is £${(x * (100 - p)) / 5}k. Calculate gross profit as a percentage of revenue.`,
          p,
          `Use sales as the denominator. 100 × (${20 * x} − ${(x * (100 - p)) / 5}) ÷ ${20 * x}`,
          [100 - p],
        ],
        [
          "Ledger balance",
          `Assets are £${a * 10}k and liabilities £${x * 10}k. New shares raise £${y}k in cash at no cost. Find the new equity balance in £k.`,
          10 * (a - x) + y,
          `Equity equals assets less liabilities. ${a * 10} + ${y} − ${x * 10}`,
          [10 * (a - x)],
        ],
      ];
    case "risk":
      return [
        [
          "Credit loss",
          `Exposure at default is £${x}m, one-year default probability ${z}% and recovery ${p}%. Under a simple one-period model, what is expected loss in £k?`,
          (x * z * (100 - p)) / 10,
          `Multiply exposure by default probability and loss severity. ${x * 1000} × ${z}% × ${100 - p}%`,
          [(x * z * p) / 10, x * z * 10],
        ],
        [
          "Risk limit",
          `A sector limit is ${p}% of a £${a * 10}m book. Current exposure is £${(a * p) / 10 - y}m. At a fixed book size, what headroom remains in £m?`,
          y,
          `Subtract use from the limit. ${a * 10} × ${p}% − ${(a * p) / 10 - y}`,
        ],
        [
          "Stress test",
          `A stress scenario cuts a £${x}m position by ${p}% while a £${a}m hedge gains ${z}%. What signed change follows in £m?`,
          (a * z - x * p) / 100,
          `Add the signed moves. ${a} × ${z}% − ${x} × ${p}%`,
          [(x * p + a * z) / 100, (x * p - a * z) / 100],
        ],
        [
          "Loss tail",
          `The largest three losses in 100 scenarios are £${a}k, £${x}k and £${y}k. Define tail loss as the mean of the worst two. What is it in £k?`,
          (a + x) / 2,
          `Only the two highest losses enter. (${a} + ${x}) ÷ 2`,
          [a, x, a + x],
        ],
        [
          "Collateral",
          `Collateral worth £${a}m receives a ${p}% haircut. How much recognised collateral in £m remains?`,
          (a * (100 - p)) / 100,
          `Keep the uncut portion. ${a} × ${100 - p}%`,
          [(a * p) / 100],
        ],
        [
          "Liquidity gap",
          `Cash is £${x}m, committed inflows £${y}m and required outflows £${a + z * 10}m. What minimum additional liquidity in £m covers the gap?`,
          a + z * 10 - x - y,
          `Subtract usable funds from outflows. ${a + z * 10} − ${x} − ${y}`,
          [a + z * 10 - x, a + z * 10 - y],
        ],
        [
          "Risk weights",
          `Exposure of £${x}m receives a ${b}% risk weight. Another £${y}m receives 100%. What is total weighted exposure in £m?`,
          (x * b) / 100 + y,
          `Weight each exposure separately. ${x} × ${b}% + ${y}`,
          [((x + y) * b) / 100, x + y],
        ],
        [
          "Limit breaches",
          `The contract permits at most ${z}% exceptions in ${100 * y} observations. There have been ${z * y + x} exceptions. How many exceed the allowance?`,
          x,
          `Subtract the allowed count. ${z * y + x} − ${100 * y} × ${z}%`,
        ],
      ];
    case "insurance":
      return [
        [
          "Claims frequency",
          `A portfolio recorded ${x * y} claims over ${y * 100} policy-years. What is the number of claims per 100 policy-years?`,
          x,
          `Scale exposure to 100 policy-years. ${x * y} ÷ ${100 * y} × 100`,
        ],
        [
          "Combined ratio",
          `On £100m earned premium the insurer records £${a}m claims and £${x}m expenses. With both ratios based on earned premium, what is the combined percentage?`,
          a + x,
          `Include both claims and expenses. 100 × (${a} + ${x}) ÷ 100`,
          [a, a - x],
        ],
        [
          "Deductible",
          `A covered loss of £${x * 100} has a £${y * 100} deductible. The insurer pays ${b}% of the remainder with no cap. How many pounds does it pay?`,
          (x - y) * b,
          `Apply the deductible first. (${x * 100} − ${y * 100}) × ${b}%`,
          [x * b, (x - y) * 100],
        ],
        [
          "Reinsurance layer",
          `A treaty pays the part of a single loss above £${x}m, capped at £${y}m of recovery. The loss is £${x + z * 3}m. What is recoverable in £m?`,
          Math.min(y, z * 3),
          `Limit the excess over attachment. min(${y}, ${x + z * 3} − ${x})`,
          [x + z * 3, x],
        ],
        [
          "Pure premium",
          `Expected claims per policy are ${fmt(p / 100)} a year. Expected cost per claim is £${x * 100}. Ignoring expenses, what annual claims cost in pounds is expected per policy?`,
          p * x,
          `Multiply frequency by severity. ${fmt(p / 100)} × ${x * 100}`,
        ],
        [
          "Reserve estimate",
          `Expected ultimate claims are £${a}m. Payments to date total £${x}m including £${z}m this month. What unpaid reserve in £m remains?`,
          a - x,
          `The current month is already included. ${a} − ${x}`,
          [a - x - z, a - x + z],
        ],
        [
          "Ceded premium",
          `A quota share transfers ${p}% of £${a}m written premium. Before commissions, what premium in £m does the insurer retain?`,
          (a * (100 - p)) / 100,
          `Keep the retained share. ${a} × ${100 - p}%`,
          [(a * p) / 100],
        ],
        [
          "Earned premium",
          `A 12-month policy earns its £${12 * x} premium evenly over the term. How much has been earned in pounds after ${y} months?`,
          x * y,
          `Allocate by completed months. ${12 * x} × ${y} ÷ 12`,
          [x * (12 - y), x],
        ],
      ];
    case "research":
      return [
        [
          "Earnings surprise",
          `Analysts expected EPS of ${x * 10}p. Actual EPS was ${fmt((x * rate) / 10)}p. What percentage above consensus was the result?`,
          p,
          `Use expected earnings as base. 100 × (${fmt((x * rate) / 10)} − ${x * 10}) ÷ ${x * 10}`,
        ],
        [
          "Target multiple",
          `Forecast EPS is ${x}p. Applying a target price-to-earnings ratio of ${y}×, what target price in pence follows?`,
          gross,
          `Price equals earnings times the multiple. ${x} × ${y}`,
        ],
        [
          "Forecast revision",
          `A company expects to sell ${a} thousand units at £${y} each. Volumes stay flat but the price rises £${z}. What is the increase in forecast sales in £k?`,
          a * z,
          `Only the price changes. ${a} × ${z}`,
          [a * y, a * (y + z)],
        ],
        [
          "Operating leverage",
          `A £${x}m increase in sales carries ${p}% contribution margin. Fixed costs rise £${z}m. What signed operating profit change in £m follows?`,
          (x * p) / 100 - z,
          `Deduct the incremental fixed cost. ${x} × ${p}% − ${z}`,
          [(x * p) / 100, (x * p) / 100 + z],
        ],
        [
          "Comparable companies",
          `Three peers trade at ${y + z}×, ${y - z}× and ${y}× earnings. Value a share earning ${x}p at the median multiple. What price in pence follows?`,
          gross,
          `The middle multiple is ${y}×. ${x} × ${y}`,
          [x * (y + z), x * (y - z)],
        ],
        [
          "Diluted EPS",
          `Profit available to ordinary shareholders is £${x * (y + z)}m. There are ${y}m basic shares plus ${z}m incremental dilutive shares. Ignoring numerator changes, find diluted EPS in pounds.`,
          x,
          `Divide by the expanded share count. ${x * (y + z)} ÷ (${y} + ${z})`,
        ],
        [
          "Dividend cover",
          `Earnings are ${x * z}p a share. Total annual dividends are ${x}p including a ${y}p interim payment. Find dividend cover as a multiple.`,
          z,
          `The interim is already included. ${x * z} ÷ ${x}`,
        ],
        [
          "Revenue mix",
          `A segment provides ${p}% of current sales and is forecast to grow ${y}%. Other segments are flat. Find total forecast revenue growth in percent.`,
          (p * y) / 100,
          `Weight growth by the initial sales share. ${p}% × ${y}`,
          [y, p + y],
        ],
      ];
    case "wealth":
      return [
        [
          "Cash buffer",
          `A household budgets £${x * 100} a month and wants ${y} months of spending in cash. It holds £${z * 1000} already. What extra amount in pounds meets its target?`,
          Math.max(0, 100 * x * y - 1000 * z),
          `The required top-up cannot be negative. max(0, ${x * 100} × ${y} − ${z * 1000})`,
        ],
        [
          "Portfolio rebalance",
          `A £${a * 1000} portfolio targets ${p}% in bonds but currently holds ${p - z}%. At fixed value, what sum in pounds moves into bonds?`,
          a * 10 * z,
          `Close the gap of ${z} percentage points. ${a * 1000} × ${z}%`,
        ],
        [
          "Withdrawal rate",
          `Annual withdrawals are £${x * z * 100} from a portfolio initially worth £${x * 10000}. What percentage of starting value is withdrawn?`,
          z,
          `Use initial capital. 100 × ${x * z * 100} ÷ ${x * 10000}`,
        ],
        [
          "Income planning",
          `A cashflow plan needs £${x * 100} a month. Annual dividends total £${y * 1000}. Ignoring taxes, what annual shortfall in pounds remains?`,
          x * 1200 - y * 1000,
          `Annualise spending before comparing. 12 × ${x * 100} − ${y * 1000}`,
        ],
        [
          "Advisory costs",
          `A fixed portfolio of £${a * 10000} incurs ${p} basis points for advice and ${y} basis points for custody annually. Calculate the combined annual charge in pounds.`,
          a * (p + y),
          `Combine fee rates before applying them. ${a * 10000} × ${p + y} ÷ 10,000`,
        ],
        [
          "Inflation planning",
          `A goal costs £${x * 1000} today. If its price rises by ${z}% each year, what will it cost in pounds after two compounded rises?`,
          (x * (100 + z) ** 2) / 10,
          `Apply the increase twice. ${x * 1000} × ${fmt(1 + z / 100)}²`,
        ],
        [
          "Monthly saving",
          `Starting from £${a * 100}, a saver aims for £${a * 100 + 12 * x * y} in ${y} years. With no growth, what monthly saving in pounds reaches the goal?`,
          x,
          `Spread the gap over all months. (${a * 100 + 12 * x * y} − ${a * 100}) ÷ ${y * 12}`,
          [12 * x],
        ],
        [
          "Concentration",
          `An employer holding is worth £${x * 1000} within a £${x * 10000} portfolio. The holding grows ${p}% while the rest is flat. How many pounds has the portfolio gained?`,
          x * 10 * p,
          `Only the employer holding rises. ${x * 1000} × ${p}%`,
        ],
      ];
    default:
      throw new RangeError("Unknown finance role");
  }
}
