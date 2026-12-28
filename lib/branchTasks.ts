import type { Calculation } from "./mockItemsCore.ts";
import { branchFor } from "./branches.ts";

// Each case uses an independent input pair. A second decision tests a change
// in assumptions rather than asking for the next step of the same calculation.
export function branchCases(id: string, x: number, y: number): Calculation[] {
  switch (id) {
    case "pensions":
      return [
        [
          "Scheme shortfall",
          `Benefits worth £${x + 2 * y}m today are backed by £${x}m of assets. What is the shortfall in £m?`,
          2 * y,
          `Deduct assets from liabilities. ${x + 2 * y} − ${x}`,
        ],
        [
          "Benefit increase",
          `A scheme pays £${x * 100} a year to each of ${y * 10} members. What extra annual amount in pounds funds a 3% rise for everyone?`,
          30 * x * y,
          `Apply the increase to total payments. ${x * 100} × ${y * 10} × 0.03`,
        ],
      ];
    case "life-actuarial":
      return [
        [
          "Mortality exposure",
          `Of ${x * 1000} identical policies, each has a probability of ${y} in 1,000 of paying a death claim this year. How many claims are expected?`,
          x * y,
          `Multiply policies by the claim probability. ${x * 1000} × ${y} ÷ 1,000`,
        ],
        [
          "Active policies",
          `Of ${x * 100} policies, ${y}% lapse before the year starts. Each remaining policy pays £20 per month for a full year. Find total annual premiums in pounds.`,
          x * (100 - y) * 240,
          `Only persisting policies pay. ${x} × (100 − ${y}) × 20 × 12`,
        ],
      ];
    case "gi-pricing":
      return [
        [
          "Pure premium",
          `Each 100 insured vehicle years generate ${y} claims averaging £${100 * x}. What is the expected claim cost in pounds per vehicle year?`,
          x * y,
          `Multiply frequency by severity. ${y} ÷ 100 × ${x * 100}`,
        ],
        [
          "Repair inflation",
          `Repairs average £${100 * x} before a ${y}% increase. At an unchanged 5 claims per 100 policies, find the new expected cost per policy in pounds.`,
          (x * (100 + y)) / 20,
          `Apply inflation before frequency. ${x} × (100 + ${y}) × 0.05`,
        ],
      ];
    case "gi-reserving":
      return [
        [
          "Outstanding claims",
          `A group of claims has paid £${x}m. Its estimated final cost is £${x + y}m. How much is unpaid in £m?`,
          y,
          `Subtract paid claims from ultimate claims. ${x + y} − ${x}`,
        ],
        [
          "Claims development",
          `Cumulative payments are £${x * 10}m and represent 80% of ultimate losses. New information adds £${y}m to ultimate losses. What reserve is needed in £m?`,
          2.5 * x + y,
          `Scale to ultimate, then remove payments. ${x * 10} ÷ 0.8 + ${y} − ${x * 10}`,
        ],
      ];
    case "specialty-insurance":
      return [
        [
          "Syndicate share",
          `An event loss is £${x + y}m. After a £${y}m deductible the insurer pays 25% of the balance. What is its payment in £m?`,
          x / 4,
          `Apply the share after the deductible. (${x + y} − ${y}) ÷ 4`,
        ],
        [
          "Shared venue",
          `A closure triggers two covered losses of £${x}m and £${2 * y}m. Each has a separate £2m deductible. A shared cap of £${x + y}m applies after deductions. Find the total payout in £m.`,
          Math.min(x + 2 * y - 4, x + y),
          `Take the lower of the cap and net claims. min(${x + y}, ${x} + ${2 * y} − 4)`,
        ],
      ];
    case "reinsurance":
      return [
        [
          "Loss layer",
          `A reinsurer pays up to £${x}m of loss above £${y}m per event. One event costs £${x + 2 * y}m. What does the original insurer retain in £m?`,
          2 * y,
          `The entire layer is used. ${x + 2 * y} − ${x}`,
        ],
        [
          "Separate events",
          `Two events cost £${x + y}m and £${y + 3}m. The reinsurer pays each event’s excess over £${y}m with a £${x + 1}m limit per event. Find the combined recovery in £m.`,
          x + 3,
          `Each excess fits its own limit. ${x} + 3`,
        ],
      ];
    case "health-actuarial":
      return [
        [
          "Treatment costs",
          `${x} visits cost £${10 * y} each. Spread that cost across 100 members. What is the cost per member in pounds?`,
          (x * y) / 10,
          `Divide total cost by membership. ${x} × ${10 * y} ÷ 100`,
        ],
        [
          "Provider fees",
          `A clinic expects ${x * 10} appointments at £${y * 10} each. What total in pounds is due after a 15% discount on the first half of appointments only?`,
          x * y * 92.5,
          `Half the visits cost 85% and half cost 100%. ${x * 10} × ${y * 10} × 0.925`,
        ],
      ];
    case "capital-actuarial":
      return [
        [
          "Joint stress",
          `Standalone loss estimates are £${x}m and £${2 * y}m. A combined stress produces £${x + y}m of losses. Find the reduction in £m against the standalone sum.`,
          y,
          `Compare the total with the joint scenario. ${x} + ${2 * y} − ${x + y}`,
        ],
        [
          "Stress buffer",
          `A model starts with £${x * 2}m. Losses consume 25% of that amount. The required buffer is £${y}m. What remains above the buffer in £m?`,
          1.5 * x - y,
          `Apply the stress before measuring headroom. ${2 * x} × 0.75 − ${y}`,
        ],
      ];
    case "ma-advisory":
      return [
        [
          "Equity bridge",
          `An offer values operations at £${x * 4}m. Debt is £${2 * y}m and cash is £${y}m. Find equity value in £m ignoring other items.`,
          4 * x - y,
          `Deduct debt and add cash. ${4 * x} − ${2 * y} + ${y}`,
        ],
        [
          "Integration savings",
          `A merger saves £${x}m each full year. Year one delivers half and integration costs £${y}m once. Find net savings over two years in £m.`,
          1.5 * x - y,
          `Include the ramp-up and deduct costs once. ${x} × 1.5 − ${y}`,
        ],
      ];
    case "ecm":
      return [
        [
          "Issue proceeds",
          `An issuer sells ${x} million new shares for £${y} each. Find gross proceeds in £m.`,
          x * y,
          `Shares in millions times price. ${x} × ${y}`,
        ],
        [
          "Placing fees",
          `An issuer sells ${x * 10} million shares. Only 60% are new. Each share costs £${y}. The issuer pays 5% fees on its own proceeds. How much does it keep in £m?`,
          x * y * 5.7,
          `Existing holders keep the resale proceeds. ${x * 10} × 0.60 × ${y} × 0.95`,
        ],
      ];
    case "dcm":
      return [
        [
          "Annual coupon",
          `A bond has £${x * 10}m face value and a ${y}% coupon. What is the annual payment in £m?`,
          (x * y) / 10,
          `Apply the coupon to face value. ${x * 10} × ${y} ÷ 100`,
        ],
        [
          "Refinancing spread",
          `A £${x}m refinancing pays an extra ${y * 10} basis points for 3 years on constant principal. Find the additional interest in pounds without compounding.`,
          x * y * 3000,
          `Each basis point is one ten-thousandth. ${x} million × ${y * 10} ÷ 10,000 × 3`,
        ],
      ];
    case "project-finance":
      return [
        [
          "Debt payments",
          `Annual cash available to pay debt is £${x + y}m. Principal due is £${x}m and interest £2m. How many £m remain?`,
          y - 2,
          `Subtract principal and interest. ${x + y} − ${x} − 2`,
        ],
        [
          "Coverage threshold",
          `A project must generate cash equal to 1.25 times its £${x * 4}m debt service. Its forecast is £${5 * x + y}m. How many £m can cash fall before reaching the threshold?`,
          y,
          `Subtract minimum cash from forecast. ${5 * x + y} − 1.25 × ${4 * x}`,
        ],
      ];
    case "venture":
      return [
        [
          "Cash runway",
          `A company holds £${x * y}k and burns £${y}k a month net. How many months can it operate at this rate?`,
          x,
          `Divide available cash by net monthly burn. ${x * y} ÷ ${y}`,
        ],
        [
          "Customer renewal",
          `Of ${x * 100} accounts, 80% renew and each renewal pays £${y} a month. How much annual recurring revenue in pounds comes from those renewals?`,
          x * y * 960,
          `Count renewed customers before annualising. ${x * 100} × 0.8 × ${y} × 12`,
        ],
      ];
    default:
      return computing(id, x, y);
  }
}
function computing(id: string, x: number, y: number): Calculation[] {
  switch (id) {
    case "backend":
      return [
        [
          "Queue growth",
          `Each second ${x + y} requests arrive and ${x} finish. Starting empty, how many are queued after 30 seconds?`,
          30 * y,
          `Net arrivals per second times duration. (${x + y} − ${x}) × 30`,
        ],
        [
          "Request fan-out",
          `${x * 10} requests arrive. A cache serves 80% directly. Each remaining request triggers ${y} database calls. How many calls occur?`,
          2 * x * y,
          `Only misses reach the database. ${10 * x} × 0.2 × ${y}`,
        ],
      ];
    case "frontend":
      return [
        [
          "Form completion",
          `Of ${x * 100} visitors, ${y}% leave before opening a form. How many open it?`,
          x * (100 - y),
          `Apply the remaining percentage. ${x} × (100 − ${y})`,
        ],
        [
          "Two-step flow",
          `The first screen retains 80% of ${x * 1000} visitors. Of these, ${y}% stop on screen two. How many complete both screens?`,
          8 * x * (100 - y),
          `Apply the rates in sequence. ${1000 * x} × 0.8 × (100 − ${y}) ÷ 100`,
        ],
      ];
    case "data-engineering":
      return [
        [
          "Duplicate rows",
          `A file has ${x * 100} rows, of which ${y}% are redundant duplicates. How many distinct records remain?`,
          x * (100 - y),
          `Remove duplicate rows. ${x} × (100 − ${y})`,
        ],
        [
          "Incremental load",
          `A table has ${x * 100} unique IDs. Of ${y * 100} incoming distinct IDs, 30% already exist. After updating matches and adding the rest, how many IDs are present?`,
          x * 100 + y * 70,
          `Only unseen IDs add rows. ${x * 100} + ${100 * y} × 0.7`,
        ],
      ];
    case "sre":
      return [
        [
          "Incident overlap",
          `Two outages of ${x} and ${y} minutes overlap for 4 minutes. For how many minutes was at least one active?`,
          x + y - 4,
          `Deduct the shared interval once. ${x} + ${y} − 4`,
        ],
        [
          "Outage budget",
          `At most 1% of a ${x * 1000} minute window may be unavailable. There were ${y} separate outages of 5 minutes. How many more minutes are allowed?`,
          x * 10 - y * 5,
          `Subtract used time from the budget. ${x * 1000} × 0.01 − ${y} × 5`,
        ],
      ];
    case "ml-engineering":
      return [
        [
          "False positives",
          `Of ${x * 100} predicted positives, ${y}% are false alarms. How many are true positives?`,
          x * (100 - y),
          `Remove the false alarms. ${x} × (100 − ${y})`,
        ],
        [
          "Missed cases",
          `A sample has ${x * 100} real positives. A model finds 90% of them and sends ${y * 10} false alarms. How many errors in total?`,
          10 * (x + y),
          `Add missed positives and false alarms. ${x * 100} × 0.1 + ${10 * y}`,
        ],
      ];
    default:
      if (branchFor(id)) throw new Error("Missing branch exercises");
      return [];
  }
}
