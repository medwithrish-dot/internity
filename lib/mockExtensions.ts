import type { Calculation, Random } from "./mockItemsCore.ts";

// Each role has four additional problems so three successive forms in a
// block can cover twelve different technical skills. Figures are fictional.
export function extensions(role: string, r: Random): Calculation[] {
  const a = r(11, 36),
    b = r(4, 9),
    c = r(2, 5),
    p = 5 * r(2, 7);
  const base = 100 * a,
    fee = 10 * b;
  switch (role) {
    case "banking":
      return [
        [
          "Accretion",
          `A buyer earns £${base}m on ${a * 10}m shares. A deal adds £${fee}m of annual earnings after costs and issues ${c}m shares. What is the signed percentage change in EPS?`,
          100 * ((base + fee) / (10 * a + c) / 10 - 1),
          `Old EPS is £10. Compare post-deal EPS to that base. 100 × ((${base + fee} ÷ ${10 * a + c}) ÷ 10 − 1)`,
        ],
        [
          "Sources and uses",
          `A buyer pays £${base}m for equity, repays £${fee}m debt and pays £${c}m fees. It uses £${a * 30}m of new debt and £${a}m of target cash. How much equity funding is needed in £m?`,
          base + fee + c - 31 * a,
          `Deduct available financing from total uses. ${base} + ${fee} + ${c} − ${30 * a} − ${a}`,
        ],
        [
          "Working capital adjustment",
          `A £${base}m equity offer assumes £${fee}m working capital. Closing inventory is £${a}m, receivables £${fee}m and payables £${a + c}m. The price adjusts pound for pound for any difference. What is paid in £m?`,
          base - c,
          `Closing working capital less target is −£${c}m. ${base} + (${a} + ${fee} − ${a + c}) − ${fee}`,
        ],
        [
          "Tax shield",
          `An acquisition loan of £${base}m costs ${b}% a year. Interest is fully deductible and taxable profit exceeds interest. At ${p}% tax, find the annual tax saving in £m.`,
          (a * b * p) / 100,
          `Multiply deductible interest by the tax rate. ${base} × ${b}% × ${p}%`,
        ],
      ];
    case "markets":
      return [
        [
          "Cash-secured put",
          `A cash-secured put is sold for ${c}p. Its strike is ${base}p and the underlying closes ${b + c}p below strike at expiry. What is the writer’s loss per share in pence, net of premium?`,
          b,
          `Assignment costs the shortfall. Subtract premium received. ${b + c} − ${c}`,
        ],
        [
          "VWAP",
          `A desk pays ${base}p for ${b} lots and ${base + 10}p for ${c} equal-sized lots. What is the volume-weighted average in pence?`,
          base + (10 * c) / (b + c),
          `Only ${c} lots pay the extra 10p. ${base} + 10 × ${c} ÷ ${b + c}`,
          [base + 2, base + 4, base + 6, base + 8],
        ],
        [
          "Short sale",
          `A trader shorts ${base} shares at £${a} and buys them back at £${a - c}. Total borrow fees are £${fee}. Find net profit in pounds.`,
          base * c - fee,
          `Profit is the price fall times shares less fees. ${base} × ${c} − ${fee}`,
        ],
        [
          "Index weighting",
          `A stock with ${p}% index weight gains ${b}%. All other constituents lose ${c}%. What is the signed index return in percent using starting weights?`,
          (p * b - (100 - p) * c) / 100,
          `Add weighted changes. (${p} × ${b} − ${100 - p} × ${c}) ÷ 100`,
        ],
      ];
    case "quant":
      return [
        [
          "First success",
          `Each independent trial succeeds with probability ${p}%. What is the percentage chance the first success occurs exactly on trial three?`,
          p * (1 - p / 100) ** 2,
          `Two failures then a success. 100 × (${100 - p}%)² × ${p}%`,
        ],
        [
          "Sampling without replacement",
          `A bag contains ${a} white and ${b} blue tokens. Draw two without replacement. What is the percentage chance of one of each?`,
          (200 * a * b) / ((a + b) * (a + b - 1)),
          `Count both orders over all ordered draws. 200 × ${a} × ${b} ÷ (${a + b} × ${a + b - 1})`,
        ],
        [
          "Stopping rule",
          `Draw an integer uniformly from 1 to ${2 * a}. Keep it if it exceeds ${a}, otherwise draw once more independently and keep that result. What is the expected value of the retained number?`,
          (5 * a + 2) / 4,
          `Each branch has probability ½. Average the upper-half mean and the unrestricted mean. (${3 * a + 1} + ${2 * a + 1}) ÷ 4`,
        ],
        [
          "Variance of a sum",
          `Two returns have standard deviations ${b} and ${c} in the same units. Correlation is −0.5. What is the variance of their sum?`,
          b * b + c * c - b * c,
          `Include twice the covariance. ${b}² + ${c}² − ${b} × ${c}`,
        ],
      ];
    case "asset":
      return [
        [
          "Geometric return",
          `A fund gains ${p}% and then loses ${b}%. Find the cumulative percentage return with no flows.`,
          p - b - (p * b) / 100,
          `Apply the loss to the increased balance. 100 × ((1 + ${p}%) × (1 − ${b}%) − 1)`,
        ],
        [
          "Expense drag",
          `An index gains ${b}%. A tracker matches it before a ${a} basis point fee charged on the ending balance. Find the net percentage return.`,
          b - ((100 + b) * a) / 10000,
          `On £100 the fee applies to £${100 + b}. ${b} − ${100 + b} × ${a} ÷ 10,000`,
        ],
        [
          "Drawdown recovery",
          `A fund drops ${p}% from its peak. By what percentage must it now rise to regain the peak?`,
          (100 * p) / (100 - p),
          `Use the reduced base. 100 × ${p} ÷ ${100 - p}`,
        ],
        [
          "Tracking error",
          `In two equally likely states, active return is +${b}% or −${c}%. Find its population standard deviation in percentage points.`,
          (b + c) / 2,
          `The mean is the midpoint. Each deviation has magnitude half the gap. (${b} + ${c}) ÷ 2`,
        ],
      ];
    case "private":
      return [
        [
          "Cash sweep",
          `A company generates £${base}m cash before £${fee}m interest and £${a}m capex. It pays ${p}% of residual cash to lenders. How much principal is repaid in £m?`,
          ((base - fee - a) * p) / 100,
          `Subtract interest and investment before applying the sweep. (${base} − ${fee} − ${a}) × ${p}%`,
        ],
        [
          "Fund distributions",
          `A fund has called £${base}m. It distributes £${a * b}m and later £${fee}m. Remaining assets are £${a * 40}m. Find distributions divided by paid-in capital, as a multiple.`,
          (a * b + fee) / base,
          `Exclude unrealised assets from cash distributions. (${a * b} + ${fee}) ÷ ${base}`,
        ],
        [
          "Rollover",
          `A founder sells a business for £${base}m and reinvests ${p}% of proceeds. A sponsor contributes £${fee}m. What percentage of the new equity is the founder’s at equal pricing?`,
          (100 * a * p) / (a * p + fee),
          `Divide rollover equity by total equity. 100 × ${a * p} ÷ (${a * p} + ${fee})`,
        ],
        [
          "Exit fees",
          `An exit at ${b}× EBITDA of £${a}m incurs fees of ${c}% of enterprise value. Net debt is £${a * 2}m. What are net shareholder proceeds in £m?`,
          a * b * (1 - c / 100) - 2 * a,
          `Charge fees before deducting net debt. ${a * b} × ${100 - c}% − ${2 * a}`,
        ],
      ];
    case "accounting":
      return [
        [
          "Prepayments",
          `A company prepays £${12 * a} for twelve months of service. After ${b} complete months at a flat rate, what prepaid asset remains in pounds?`,
          (12 - b) * a,
          `Value only unused months. (12 − ${b}) × ${a}`,
        ],
        [
          "Asset disposal",
          `Equipment costing £${base} has accumulated depreciation of £${fee}. It sells for £${base - c * 5}. What gain in pounds is recognised?`,
          fee - 5 * c,
          `Subtract carrying value from the proceeds. ${base - c * 5} − (${base} − ${fee})`,
        ],
        [
          "Allowance movement",
          `An opening loss allowance is £${fee}. Write-offs use £${a} of it. The required closing balance is £${fee + c}. Find the new expense in pounds.`,
          a + c,
          `Replenish write-offs and cover the increase. ${fee + c} − (${fee} − ${a})`,
        ],
        [
          "Operating cash",
          `Operating profit is £${base}k after £${a}k depreciation. Inventory rises £${fee}k and payables fall £${c}k. With no other adjustments, what operating cash is generated in £k?`,
          base + a - fee - c,
          `Add back depreciation. Both working capital movements consume cash. ${base} + ${a} − ${fee} − ${c}`,
        ],
      ];
    case "risk":
      return [
        [
          "Netting",
          `Three trades with one counterparty have values +£${base}k, −£${fee}k and +£${a}k. One enforceable netting agreement covers all three. What positive exposure remains in £k before collateral?`,
          base - fee + a,
          `Sum signed values, flooring negative exposure at zero. max(0, ${base} − ${fee} + ${a})`,
        ],
        [
          "Capital buffer",
          `A lender holds £${a * (b + c)}m capital against £${base}m risk-weighted assets. The required ratio is ${b}%. How many £m of losses can it absorb before reaching that ratio if assets stay fixed?`,
          a * c,
          `Subtract required capital from actual capital. ${a * (b + c)} − ${base} × ${b}%`,
        ],
        [
          "Coverage ratio",
          `A borrower generates £${base}k in annual operating earnings before interest and tax. Interest rises from £${fee}k to £${fee + a}k. Find new interest cover as a multiple.`,
          base / (fee + a),
          `Use the new expense in the denominator. ${base} ÷ ${fee + a}`,
        ],
        [
          "Wrong classification",
          `A screen misses ${c} risky files and flags ${b} safe ones. Each miss costs £${base}, each false alert £${a}. What is the total cost in pounds?`,
          c * base + b * a,
          `Weight the two types of error separately. ${c} × ${base} + ${b} × ${a}`,
        ],
      ];
    case "insurance":
      return [
        [
          "Loss development",
          `Cumulative paid claims are £${base}k. The projected ultimate amount is ${100 + p}% of paid claims. There are already £${fee}k of outstanding case reserves. How much extra reserve in £k is needed?`,
          a * p - fee,
          `Deduct both paid claims and existing reserves from ultimate claims. ${base} × ${p}% − ${fee}`,
        ],
        [
          "Exposure years",
          `${a} policies run for a full year and ${12 * c} policies run for ${b} months each. What are total policy years of exposure?`,
          a + c * b,
          `Divide total covered months by twelve. ${a} + ${12 * c} × ${b} ÷ 12`,
        ],
        [
          "Severity trend",
          `Mean claim cost is £${base}. Costs rise by ${b}% this year and ${c}% next year. What is the projected mean in pounds?`,
          base * (1 + b / 100) * (1 + c / 100),
          `Compound both rises. ${base} × ${100 + b}% × ${100 + c}%`,
        ],
        [
          "Salvage",
          `An insurer pays £${base} for a total loss and recovers ${p}% of that payment at auction. Auction fees are £${fee}. Find the net claim cost in pounds.`,
          base - a * p + fee,
          `Subtract gross recovery and add selling costs. ${base} − ${a * p} + ${fee}`,
        ],
      ];
    case "research":
      return [
        [
          "Consensus spread",
          `Four analysts forecast EPS of ${a}p, ${a + b}p, ${a + b + c}p and ${2 * a + b + c}p. How many pence above the median is the highest forecast?`,
          a + c / 2,
          `Average the middle forecasts first. ${2 * a + b + c} − (${a + b} + ${a + b + c}) ÷ 2`,
        ],
        [
          "Price and volume",
          `A company raises prices by ${p}% while units sold fall ${b}%. With no mix change, find the percentage change in revenue.`,
          p - b - (p * b) / 100,
          `Multiply the price and volume factors. 100 × (${100 + p}% × ${100 - b}% − 1)`,
        ],
        [
          "Sum of parts",
          `Two divisions earn £${a}m and £${b}m EBITDA. Apply multiples of ${b} and ${c} respectively. Central costs have a capitalised value of £${a}m. Find group enterprise value in £m.`,
          a * b + b * c - a,
          `Add the two division values and subtract central costs once. ${a} × ${b} + ${b} × ${c} − ${a}`,
        ],
        [
          "Quarterly hurdle",
          `The annual sales target is £${base}m. First-half sales were £${a * 45 - c}m and third-quarter sales were £${a * 20}m. What percentage growth from Q3 is required in Q4 to hit the target?`,
          (100 * (15 * a + c)) / (20 * a),
          `Q4 must deliver £${a * 35 + c}m. 100 × (${35 * a + c} − ${20 * a}) ÷ ${20 * a}`,
        ],
      ];
    case "wealth":
      return [
        [
          "Real return",
          `A portfolio returns ${b + c}% over a year with inflation of ${c}%. Find the exact purchasing-power return in percent, rounded to four decimals.`,
          (100 * b) / (100 + c),
          `Divide growth factors before subtracting one. 100 × (${100 + b + c} ÷ ${100 + c} − 1)`,
        ],
        [
          "Matched contributions",
          `A saver pays £${a} a month into a plan. A sponsor adds ${p}% of each payment. Ignoring returns, what balance in pounds builds up over ${b} months?`,
          a * b * (1 + p / 100),
          `Multiply the matched payment by the number of months. ${a} × ${100 + p}% × ${b}`,
        ],
        [
          "Goal funding",
          `A client needs £${base} in two years. A deposit compounds at ${b}% annually. What lump sum in pounds today reaches that target? Give four decimals.`,
          base / (1 + b / 100) ** 2,
          `Discount twice. ${base} ÷ (1 + ${b}%)²`,
        ],
        [
          "Bond income",
          `A bond portfolio has £${base} face value paying a ${b}% annual coupon in two equal instalments. Its market value is £${base + fee}. What is one instalment in pounds?`,
          (a * b) / 2,
          `Use face value, then halve the annual payment. ${base} × ${b}% ÷ 2`,
        ],
      ];
    case "software":
      return [
        [
          "Tree traversal",
          `A perfect binary tree has ${b} levels including the root. A traversal visits each non-leaf twice and each leaf once. How many visits are made?`,
          3 * 2 ** (b - 1) - 2,
          `There are ${2 ** (b - 1)} leaves and one fewer internal nodes. 2 × ${2 ** (b - 1) - 1} + ${2 ** (b - 1)}`,
        ],
        [
          "Circular buffer",
          `A buffer has ${a} slots numbered from zero. A cursor starts at slot ${c} and moves forward ${a * b + b} places, wrapping around. Where does it finish?`,
          (b + c) % a,
          `Discard complete laps. (${c} + ${a * b + b}) modulo ${a}`,
        ],
        [
          "Storage alignment",
          `Each of ${a} records needs ${8 * b - c} bytes and is padded separately to a multiple of eight bytes. How many bytes does the padded array occupy?`,
          8 * b * a,
          `Round each record up to ${8 * b} bytes first. ${8 * b} × ${a}`,
        ],
        [
          "Backoff",
          `An app waits ${a} ms before retry one. Each later wait doubles. What is the total wait through retry ${c}, excluding execution time?`,
          a * (2 ** c - 1),
          `Sum a geometric series with ${c} waits. ${a} × (2^${c} − 1)`,
        ],
      ];
    case "data":
      return [
        [
          "Moving average",
          `The mean of the last ${b} daily counts is ${a}. The oldest count of ${c} drops out and today adds ${a + b}. Find the new rolling mean.`,
          (a * b - c + a + b) / b,
          `Update the sum without changing the window size. (${a * b} − ${c} + ${a + b}) ÷ ${b}`,
        ],
        [
          "Standardisation",
          `Values have mean ${a} and standard deviation ${b}. After adding ${c} to every value, what is the z-score of the entry originally equal to ${a + 2 * b + c}?`,
          (2 * b + c) / b,
          `The shift cancels between the value and the mean. (${a + 2 * b + c} − ${a}) ÷ ${b}`,
        ],
        [
          "Pivot density",
          `A pivot table has ${a} branches as rows and ${b} periods as columns. Exactly ${c} cells are missing in each column. How many cells contain observations?`,
          (a - c) * b,
          `Each period has ${a - c} populated rows. (${a} − ${c}) × ${b}`,
        ],
        [
          "Weighted sampling",
          `In a sample, each of ${a} rural records represents ${b} people and each of ${fee} urban records represents ${c}. How many people are represented?`,
          a * b + fee * c,
          `Apply the sampling weights separately. ${a} × ${b} + ${fee} × ${c}`,
        ],
      ];
    case "ai":
      return [
        [
          "False positive rate",
          `Of ${base} actually negative records, ${a * b} are marked positive. Another ${fee} records are actually positive. What percentage of negatives did the model flag?`,
          b,
          `Use only actual negatives as the denominator. 100 × ${a * b} ÷ ${base}`,
        ],
        [
          "Balanced accuracy",
          `A classifier correctly labels ${100 - b}% of positives and ${100 - a}% of negatives. Balanced accuracy gives each class equal weight. Find it in percent.`,
          100 - (a + b) / 2,
          `Take the mean of the two class rates. (${100 - b} + ${100 - a}) ÷ 2`,
        ],
        [
          "Token budget",
          `A context holds ${base} tokens. Reserve ${a * 20} for output and ${fee} for instructions. How many whole ${a}-token examples fit?`,
          Math.floor((80 * a - fee) / a),
          `Only whole examples count. floor((${base} − ${a * 20} − ${fee}) ÷ ${a})`,
        ],
        [
          "Ensemble score",
          `Three models score a case ${a}, ${fee} and ${c}. The second model carries weight two and the others weight one each. Find the weighted average score.`,
          (a + 2 * fee + c) / 4,
          `Divide by the total weight. (${a} + 2 × ${fee} + ${c}) ÷ 4`,
        ],
      ];
    case "product":
      return [
        [
          "Revenue retention",
          `A cohort starts at £${base} monthly revenue. It loses £${fee} but expands existing contracts by £${a}. New customers pay £${c}. What percentage of starting revenue remains including expansion?`,
          (100 * (base - fee + a)) / base,
          `Exclude new customers from this cohort. 100 × (${base} − ${fee} + ${a}) ÷ ${base}`,
        ],
        [
          "Payback period",
          `A subscriber costs £${a * b + c} to acquire and generates £${a + c} monthly revenue at £${c} monthly cost. After how many whole billed months is acquisition cost first covered?`,
          b + 1,
          `Round up cost divided by monthly contribution. ceil(${a * b + c} ÷ ${a})`,
        ],
        [
          "Satisfaction score",
          `Of ${base} responses, ${a * 60} are promoters and ${a * p} detractors. Score equals promoter percentage minus detractor percentage. What is the score?`,
          60 - p,
          `Use all responses as the base. 100 × (${a * 60} − ${a * p}) ÷ ${base}`,
        ],
        [
          "Experiment allocation",
          `A trial keeps ${p}% of ${base} visitors in a holdout. The remainder split in a 3 to 2 ratio between A and B. How many visitors see B?`,
          (a * (100 - p) * 2) / 5,
          `B receives two of five parts after the holdout. ${base} × ${100 - p}% × 2 ÷ 5`,
        ],
      ];
    case "security":
      return [
        [
          "Restore window",
          `Restoring ${a * b} GB takes ${b} GB per minute. Validation adds ${c} minutes after transfer. How many minutes of the ${a + fee} minute recovery window remain?`,
          fee - c,
          `Deduct transfer and validation time. ${a + fee} − ${a * b} ÷ ${b} − ${c}`,
        ],
        [
          "Change approvals",
          `${a} changes each need two independent reviewers. Each reviewer can cover at most ${b} changes. With no other restrictions, how many reviewers are needed at minimum?`,
          Math.ceil((2 * a) / b),
          `Distribute two assignments per change around the reviewers in turn. ceil(2 × ${a} ÷ ${b})`,
        ],
        [
          "Finding backlog",
          `A review starts with ${base} open findings. Each week ${b} new issues appear and ${a} are closed. How many remain after ${c} weeks?`,
          base + c * (b - a),
          `Add the weekly net change for every week. ${base} + ${c} × (${b} − ${a})`,
        ],
        [
          "Policy rollout",
          `Of ${base} devices, ${p}% are in a pilot. Only ${a * c} pilot devices have yet to acknowledge the policy. How many pilot devices have acknowledged it?`,
          a * (p - c),
          `Subtract pending devices from pilot size. ${base} × ${p}% − ${a * c}`,
        ],
      ];
    case "cloud":
      return [
        [
          "Storage tiers",
          `A ${base} GB archive moves ${p}% of its data from ${b + c}p to ${c}p per GB per month. What is the monthly saving in pounds?`,
          (a * p * b) / 100,
          `Only migrated storage earns the price difference. ${a * p} × ${b} ÷ 100`,
        ],
        [
          "Cold starts",
          `Requests take ${a} ms when warm. A cold start adds ${fee} ms and occurs on ${p}% of requests. Find mean latency in ms.`,
          a + (fee * p) / 100,
          `Every request pays the base cost. ${a} + ${p}% × ${fee}`,
        ],
        [
          "Queue drain",
          `A queue starts with ${a * b + c} requests. Each second ${c} arrive first and then up to ${b + c} are processed. How many whole seconds until the queue first clears?`,
          Math.ceil((a * b + c) / b),
          `Net capacity is ${b} requests per second. ceil(${a * b + c} ÷ ${b})`,
        ],
        [
          "Provisioning",
          `Each node has ${b + c} GB RAM with ${c} GB reserved. If each worker needs ${b} GB and ${a} workers run at once, how many nodes are needed including ${c} spare nodes?`,
          a + c,
          `One worker fits per node after reservations. ${a} + ${c}`,
        ],
      ];
    default:
      throw new RangeError("Unknown role");
  }
}
