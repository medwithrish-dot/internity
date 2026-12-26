import type { Career } from "./careerPaths.ts";
import { assessmentSet, type MockQuestion } from "./mockQuestions.ts";
import {
  calc,
  randomFor,
  shuffle,
  type Calculation,
  type Random,
} from "./mockItemsCore.ts";

// Some career paths share a mock library. Give these paths distinct cases
// before drawing on their common skills, e.g. audit and financial accounting.
// Figures and decision rules belong to the examples only.
function cases(id: string, r: Random): Calculation[] {
  const x = r(16, 30),
    y = r(6, 10),
    p = 5 * r(3, 7);
  switch (id) {
    case "audit":
      return [
        [
          "Sample projection",
          `An audit sample covers £${x}k of invoices. The sample overstates expenses by £${y * 100}. Project the same error rate across £${x * 20}k of invoices. What overstatement in pounds does that suggest?`,
          y * 2000,
          `The population value is 20 times the sample value. Scale the observed error by the same factor. ${y * 100} × 20`,
        ],
        [
          "Cut-off testing",
          `Your client recorded December sales of £${x * 10}k. That includes £${y}k delivered in January and excludes £4k delivered in December. Sales count on delivery. What should December sales be in £k?`,
          x * 10 - y + 4,
          `Remove next month's deliveries and add the omitted December deliveries. ${x * 10} − ${y} + 4`,
        ],
        [
          "Inventory count",
          `The ledger lists ${x * 100} units. You count ${x * 100 - y} units on site and confirm three more owned units in transit. At £${x} per unit, how many pounds is the ledger overstated by?`,
          (y - 3) * x,
          `The shortfall falls by three once the units in transit are included. (${y} − 3) × ${x}`,
        ],
        [
          "Error aggregation",
          `Three separate errors overstate profit by £${x}k, £${y}k and £3k. For this review, the team escalates a total above £20k. How far above the threshold is the total in £k?`,
          x + y + 3 - 20,
          `All three errors point the same way. ${x} + ${y} + 3 − 20`,
        ],
      ];
    case "accounting":
      return [
        [
          "Bank reconciliation",
          `A bank statement closes at £${x * 100}. Deposits of £${y * 100} and payments of £240 already in the cash book have yet to reach the bank. With no other differences, what is the cash book balance in pounds?`,
          (x + y) * 100 - 240,
          `Add deposits and subtract payments missing from the statement. ${x * 100} + ${y * 100} − 240`,
        ],
        [
          "Closing accrual",
          `Contractors bill £${x} per hour. They worked ${y * 10} hours this month. Invoices for 30 hours are already in the ledger. What extra expense in pounds should the team accrue?`,
          x * (y * 10 - 30),
          `Only the unbilled hours need an accrual. (${y * 10} − 30) × ${x}`,
        ],
        [
          "Gross margin",
          `A retailer pays £${x * 3} per item and sells each for £${x * 4}. What is gross profit as a percentage of sales?`,
          25,
          `The denominator is the selling price. 100 × ${x} ÷ ${x * 4}`,
          [33.3333, 75, 20],
        ],
        [
          "Bad debt allowance",
          `A business wants an allowance of ${y}% on £${x * 1000} of receivables. The allowance already stands at £500. How many pounds should it add?`,
          x * 10 * y - 500,
          `Subtract the existing allowance from the required balance. ${x * 1000} × ${y}% − 500`,
        ],
      ];
    case "actuarial":
      return [
        [
          "Survival probability",
          `In a simplified model, 90% of members stay for year one and ${100 - y}% of those stay for year two. What percentage of the original members stay for both years?`,
          0.9 * (100 - y),
          `The second rate applies to the year-one survivors. 90% × ${100 - y}`,
        ],
        [
          "Expected payout",
          `A benefit pays £${x * 1000} on an event with a ${y}% chance, and £500 otherwise. What is the expected payout in pounds?`,
          x * 10 * y + 5 * (100 - y),
          `Weight each payout by the chance of its own outcome. ${x * 1000} × ${y}% + 500 × ${100 - y}%`,
        ],
        [
          "Claims development",
          `Claims paid so far are £${x}m. Your model projects ultimate payments at 1.25 times the paid amount. What reserve in £m covers future payments?`,
          x * 0.25,
          `Only the unpaid share needs reserving. ${x} × (1.25 − 1)`,
        ],
        [
          "Exposure weighting",
          `An insurer covers ${x * 10} lives for the full year and ${y * 12} more for five months each. How many life-years of exposure is that?`,
          x * 10 + y * 5,
          `Count each part-year life for five twelfths of a year. ${x * 10} + ${y * 12} × 5 ÷ 12`,
        ],
      ];
    case "insurance":
      return [
        [
          "Policy limit",
          `A policy subtracts a £${y * 100} excess, then caps payment at £${x * 100}. A customer suffers a £${(x + y + 2) * 100} loss. How many pounds must the customer cover?`,
          (y + 2) * 100,
          `The amount after the excess still exceeds the cap. Deduct the capped payment from the loss. ${(x + y + 2) * 100} − ${x * 100}`,
        ],
        [
          "Policy renewals",
          `Of ${x * 100} policies up for renewal, ${p}% lapse. The insurer also writes ${y * 100} new policies. How many policies are now active?`,
          x * (100 - p) + y * 100,
          `Add new policies to renewals. ${x * 100} × ${100 - p}% + ${y * 100}`,
        ],
        [
          "Broker remuneration",
          `A broker earns ${y}% commission on £${x * 1000} in premiums. Cancellations reverse £2,000 of those premiums and the matching commission. How much commission remains in pounds?`,
          (x - 2) * 10 * y,
          `Calculate commission only on premiums still in force. (${x * 1000} − 2,000) × ${y}%`,
        ],
        [
          "Underwriting result",
          `A portfolio earned £${x}m in premiums, incurred £${y}m in claims and spent £4m on operations. Investments earned £2m. What is underwriting profit alone in £m?`,
          x - y - 4,
          `Exclude investment income and deduct claims and expenses. ${x} − ${y} − 4`,
        ],
      ];
    case "tax":
      return [
        [
          "Taxable profit",
          `For this exercise, a £${x}k accounting profit includes £${y}k of expenses that the tax rules disallow. A further £3k allowance applies only for tax. What is taxable profit in £k?`,
          x + y - 3,
          `Add back disallowed costs and deduct the extra allowance. ${x} + ${y} − 3`,
        ],
        [
          "Tax-inclusive price",
          `A fictional sales tax adds 20% to the net price. A customer pays £${12 * x} including tax. How much of the payment in pounds is tax?`,
          2 * x,
          `Tax is 20 of every 120 paid. ${12 * x} × 20 ÷ 120`,
        ],
        [
          "Marginal bands",
          `In a toy tax system, the first £10k of profit attracts 10% tax and the rest attracts ${p}%. How many pounds of tax apply to £${x}k profit?`,
          1000 + (x - 10) * 10 * p,
          `Tax each band separately. 1,000 + ${(x - 10) * 1000} × ${p}%`,
        ],
        [
          "Loss relief",
          `Under the case rules, a business can offset a £${y}k loss against £${x}k of current profit in full. What is the tax saving in pounds at a flat ${p}%?`,
          y * 10 * p,
          `Profit exceeds the available loss. The entire loss shelters profit. ${y * 1000} × ${p}%`,
        ],
      ];
    case "corporate-banking":
      return [
        [
          "Facility headroom",
          `A borrower has a £${x}m revolving credit line, £${y}m drawn and £2m of guarantees that use the same limit. How many £m remain available?`,
          x - y - 2,
          `Both drawings and guarantees consume the limit. ${x} − ${y} − 2`,
        ],
        [
          "Interest cover",
          `A lender requires operating profit of at least three times annual interest. Annual interest is £${y}m. What minimum operating profit in £m meets this covenant?`,
          y * 3,
          `Multiply interest by the required coverage multiple. ${y} × 3`,
        ],
        [
          "Undrawn fees",
          `A bank charges 0.5% annually on the undrawn balance of a £${x}m facility. With £${y}m drawn all year, what fee is due in £k?`,
          (x - y) * 5,
          `Convert the unused amount from millions to thousands first. (${x} − ${y}) × 1,000 × 0.5%`,
        ],
        [
          "Borrowing base",
          `A bank lends against 80% of eligible invoices. A borrower has £${x}m of invoices, including £${y}m that are ineligible. What credit in £m can the invoices support?`,
          0.8 * (x - y),
          `Apply the advance rate to eligible invoices only. (${x} − ${y}) × 80%`,
        ],
      ];
    case "corporate-finance":
    case "deals":
      return [
        [
          "Normalised earnings",
          `A target reports £${x}m EBITDA after a one-off £${y}m cost and a one-off £2m gain. Remove both to find recurring EBITDA in £m.`,
          x + y - 2,
          `Reverse the cost and remove the gain. ${x} + ${y} − 2`,
        ],
        [
          "Deferred consideration",
          `A buyer pays £${x}m now and £${(y * 11) / 10}m in one year. At a 10% annual discount rate, what is the present cost in £m?`,
          x + y,
          `Discount only the later payment. ${x} + ${(y * 11) / 10} ÷ 1.10`,
        ],
        [
          "Sale proceeds",
          `The seller receives £${x}m for its shares. An escrow account holds back ${p}% of this amount and the seller pays £1m in fees at completion. What cash in £m is available immediately?`,
          (x * (100 - p)) / 100 - 1,
          `Apply the holdback to the gross proceeds first. ${x} × ${100 - p}% − 1`,
        ],
        [
          "Investment payback",
          `A project costs £${x * y}k now and generates £${x}k in annual cash savings after maintenance. How many years is the simple payback period?`,
          y,
          `Divide the upfront investment by annual cash saved. ${x * y} ÷ ${x}`,
        ],
      ];
    case "fintech":
      return [
        [
          "Payment acceptance",
          `A gateway approves ${100 - y}% of ${100 * x} initial requests. Half the declined requests succeed on retry. What percentage of the original requests ultimately succeeds?`,
          100 - y / 2,
          `Only half the initial declines still fail. 100 − ${y} ÷ 2`,
        ],
        [
          "Payment fees",
          `A merchant processes ${x * 100} purchases of £${y} each. The processor charges 1% of value plus 10p per payment. How many pounds does it charge in total?`,
          x * (y + 10),
          `The fee per purchase in pence is the price in pounds plus ten. ${x * 100} × (${y} + 10) ÷ 100`,
        ],
        [
          "Settlement reconciliation",
          `A platform collects £${x}k, refunds £${y}k and pays £200 processing fees. What should reach the merchant bank account in pounds?`,
          (x - y) * 1000 - 200,
          `Remove refunds and fees, keeping all amounts in pounds. ${x * 1000} − ${y * 1000} − 200`,
        ],
        [
          "Dispute rate",
          `There are ${y} disputed card payments in a batch of 2,000. What is the dispute rate in basis points, where one basis point is 0.01%?`,
          y * 5,
          `A full batch represents 10,000 basis points. ${y} ÷ 2,000 × 10,000`,
        ],
      ];
    case "tech-consulting":
      return [
        [
          "Migration cost",
          `A client runs two systems together for ${y} months. Hosting costs £${x}k per month for the old system and £5k for the new one. With a £4k setup fee, what is total transition spending in £k?`,
          (x + 5) * y + 4,
          `Pay for both systems each month and add setup once. (${x} + 5) × ${y} + 4`,
        ],
        [
          "Rollout capacity",
          `A consultancy needs to train ${x * 100} staff. Each of four trainers can train 25 people per day. How many days does full training take?`,
          x,
          `Daily capacity is 100 people. ${x * 100} ÷ (4 × 25)`,
        ],
        [
          "Automation savings",
          `A new process saves ${y} minutes on each of ${x * 60} weekly requests. Quality checks add three hours a week. How many net hours are saved weekly?`,
          x * y - 3,
          `Convert minutes to hours before allowing for checks. ${y} × ${x * 60} ÷ 60 − 3`,
        ],
        [
          "Adoption gap",
          `The client wants 80% of ${x * 100} employees using a tool weekly. ${p}% already do. How many more weekly users are needed?`,
          (80 - p) * x,
          `Multiply the percentage point gap by the employee count. (80 − ${p}) × ${x * 100} ÷ 100`,
        ],
      ];
    case "consulting":
      return [
        [
          "Market sizing",
          `A client targets ${x * 1000} local households. ${p}% buy ${y} refills per year at £5 each. Assuming no other buyers, what is annual market revenue in £k?`,
          (x * p * y * 5) / 100,
          `Multiply households in thousands by the buying share and annual spend per buyer. ${x} × ${p}% × ${y} × 5`,
        ],
        [
          "Pricing trade-off",
          `A client raises unit prices by 10% and expects sales volume to fall by 5%. What is the percentage change in revenue?`,
          4.5,
          `Apply both changes to the same starting revenue. 100 × (1.10 × 0.95 − 1)`,
          [5, 15, 5.5],
        ],
        [
          "Store economics",
          `A shop must cover £${x * 100} in monthly overheads. Each order brings in £${y + 10} and costs £${y} to fulfil. How many monthly orders cover overheads exactly?`,
          x * 10,
          `Each order contributes £10. ${x * 100} ÷ (${y + 10} − ${y})`,
        ],
        [
          "Utilisation",
          `A consultant bills ${y * 3} hours in a 40-hour week. What percentage of available hours did the client pay for?`,
          y * 7.5,
          `Use 40 hours as the denominator. ${y * 3} ÷ 40 × 100`,
        ],
        [
          "Channel overlap",
          `A chain expects ${x * 100} online orders. ${p}% will replace existing shop orders, one for one. How many orders are genuinely additional?`,
          x * (100 - p),
          `Exclude orders moving between channels. ${x * 100} × ${100 - p}%`,
        ],
        [
          "Cost reduction",
          `A client spends £${x}m on operations. Logistics accounts for ${p}% of spending. If logistics costs fall 20%, how much does total spending fall in £k?`,
          x * p * 2,
          `Only logistics changes. ${x * 1000} × ${p}% × 20%`,
        ],
        [
          "Sales mix",
          `A company sells three basic packages at £${x} each for every premium package at £${x + 20}. What is the weighted average selling price in pounds?`,
          x + 5,
          `One quarter of sales carries a £20 premium. ${x} + 20 ÷ 4`,
        ],
        [
          "Capacity constraint",
          `Each order needs one preparation and one packing step. Preparation handles ${x} orders per hour and packing handles ${x - y}. How many orders can the business finish in an eight-hour shift at steady capacity?`,
          8 * (x - y),
          `Packing is the slower stage. 8 × ${x - y}`,
        ],
        [
          "Process improvement",
          `A queue takes ${x} minutes to clear. A redesign cuts this by ${y} minutes per queue. How many hours does that save across 120 queues?`,
          y * 2,
          `Only the time saved matters. 120 × ${y} ÷ 60`,
        ],
        [
          "Distribution network",
          `Each depot can serve 100 shops. A client operates ${x * 100 + y} shops. At full capacity, how many depots are needed?`,
          x + 1,
          `One partial depot is still required. Round up ${x * 100 + y} ÷ 100`,
        ],
        [
          "Market share",
          `A market grows from £100m to £125m. A client's sales hold steady at £${x}m. By how many percentage points does its market share fall?`,
          x * 0.2,
          `Subtract the new share from the original share. ${x} − 100 × ${x} ÷ 125`,
        ],
        [
          "Pilot economics",
          `A pilot saves £${x}k each month before a £${y}k monthly service charge. The client also pays £20k upfront. What is the net saving in £k over six months?`,
          6 * (x - y) - 20,
          `Deduct the monthly charge each month and the upfront cost once. 6 × (${x} − ${y}) − 20`,
        ],
      ];
    default:
      return [];
  }
}

export function planAssessment(
  career: Pick<Career, "id" | "role">,
  company: string,
): MockQuestion[] {
  const r = randomFor(career.id + "/" + company.toLowerCase(), 1);
  // Each aligned block of three papers has twelve distinct technical skills.
  const first = r(0, 32) * 3 + 1;
  const base = assessmentSet(career.role, first);
  const special = cases(career.id, r).map((item) => {
    const q = calc(r, item);
    const choices = shuffle(q.choices, r);
    return {
      ...q,
      choices,
      answer: choices.indexOf(q.choices[q.answer]),
      technical: true,
    };
  });
  const technical: MockQuestion[] = [...special];
  for (let offset = 0; technical.length < 12; offset++) {
    const paper =
      offset === 0 ? base : assessmentSet(career.role, first + offset);
    technical.push(...paper.filter((q) => q.technical));
  }
  const mixed = base
    .filter((q) => !q.technical)
    .map((q) => {
      if (
        !company ||
        !["Communication", "Workplace judgement"].includes(q.skill)
      )
        return q;
      return {
        ...q,
        prompt: `Imagine you are on placement at ${company}. ${q.prompt}`,
      };
    });
  const [lead, ...others] = technical;
  return [lead, ...shuffle([...others, ...mixed], r)];
}
