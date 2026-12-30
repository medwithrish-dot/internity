import type { Calculation, Random } from "./mockItemsCore.ts";
import { paths } from "./actuarialPaths.ts";

// Each vignette states its own scheme or policy rules. Keep unrelated careers
// from consuming a random draw when the selection pipeline probes this pool.
export function actuarialCases(id: string, r: Random): Calculation[] {
  if (!paths.some((p) => p.id === id)) return [];
  const n = r(4, 9),
    k = r(10, 18);
  switch (id) {
    case "pensions":
      return [
        [
          "Final salary accrual",
          "Each full year of service earns 1/60 of final pensionable salary. A member retires on £" +
            (42000 + 600 * n) +
            " after " +
            k +
            " full years. The first £6,000 of salary is excluded. What annual pension is due in pounds?",
          (600 + 10 * n) * k,
          "Take the excluded amount off salary before applying the service fraction. (" +
            (42000 + 600 * n) +
            " − 6,000) × " +
            k +
            " ÷ 60",
          [
            (700 + 10 * n) * k,
            (600 + 10 * n) * (k + 1),
            (600 + 10 * n) * k * 0.75,
          ],
        ],
        [
          "Career average revaluation",
          "A member has earned £" +
            1000 * k +
            " of annual pension. At year end this balance rises " +
            n +
            "%, then the scheme adds 2% of this year’s £40,000 salary to the annual pension. How much annual pension in pounds has the member now earned?",
          k * (1000 + 10 * n) + 800,
          "Only the opening pension receives the increase. " +
            1000 * k +
            " × (1 + " +
            n +
            "/100) + 40,000 × 0.02",
          [(1000 * k + 800) * (1 + n / 100), 1000 * k + 800, 10 * k * n + 800],
        ],
        [
          "Recovery contributions",
          "A scheme owes benefits valued at £" +
            (110 + k) +
            "m and holds £100m. The assets earn " +
            n +
            "% this year. With unchanged liabilities and no other cash flows, what contribution in £m is needed at year end to reach 95% funding?",
          0.95 * (110 + k) - 100 - n,
          "Target assets equal 95% of the obligations. Deduct the assets after investment growth. 0.95 × " +
            (110 + k) +
            " − " +
            (100 + n),
          [110 + k - (100 + n), 0.95 * (110 + k) - 100, 0.95 * (10 + k - n)],
        ],
        [
          "Retirement timing",
          "A member could draw £" +
            1000 * k +
            " a year from age 65 or start at 62 with a permanent reduction of " +
            2 * n +
            "%. Ignore inflation, interest and mortality. Counting pension income continuously, how many years after 65 until both choices have paid the same total?",
          (3 * (100 - 2 * n)) / (2 * n),
          "Starting early provides three years of reduced pension. Divide that lead by the annual shortfall from age 65. 3 × " +
            (100 - 2 * n) +
            " ÷ " +
            2 * n,
          [300 / (2 * n), (3 * (100 - 2 * n)) / 100, (3 * (100 - 2 * n)) / n],
        ],
        [
          "Deferred benefits",
          "A scheme expects to pay £" +
            (100 + k) +
            "m in exactly two years. The annual discount rate rises from 4% to 5%. By how much in £m does the present value fall?",
          (100 + k) * (1 / 1.04 ** 2 - 1 / 1.05 ** 2),
          "Discount the same promise at each rate over both years. " +
            (100 + k) +
            " ÷ 1.04² − " +
            (100 + k) +
            " ÷ 1.05²",
        ],
        [
          "Employer match",
          "A worker earns £" +
            (40000 + 1000 * k) +
            " a year, of which £10,000 is excluded from contributions. The worker saves " +
            n +
            "% of eligible pay. The employer contributes half that rate, capped at 3% of eligible pay. What goes into the pension each year in pounds from both parties?",
          (300 + 10 * k) * (n + Math.min(n / 2, 3)),
          "Apply the cap only to the employer’s share. " +
            (30000 + 1000 * k) +
            " × (" +
            n +
            " + min(" +
            n +
            "/2, 3)) ÷ 100",
        ],
      ];
    case "life-actuarial":
      return [
        [
          "Second-year protection",
          "A two-year policy pays £100,000 on death. Of 1,000 insured lives, " +
            k +
            " die in year one. The year-two probability of death per survivor is " +
            n +
            " in 1,000. With no lapses, what is the expected total year-two payout in £k?",
          ((1000 - k) * n) / 10,
          "Only survivors can claim in year two. Use £100k for each claim. (1,000 − " +
            k +
            ") × " +
            n +
            " ÷ 1,000 × 100",
          [100 * n, ((1000 - k) * n) / 1000, 100 * (k + n)],
        ],
        [
          "Death benefit top-up",
          "A policy pays the larger of £100,000 and the investment account on death. The account holds £" +
            1000 * (80 + n) +
            " and funds that much of any payout. At a death probability of " +
            k +
            " in 1,000, what is the expected extra cost to the insurer in pounds?",
          (20 - n) * k,
          "Apply mortality only to the amount above the account. (100,000 − " +
            1000 * (80 + n) +
            ") × " +
            k +
            " ÷ 1,000",
          [100 * k, (80 + n) * k, 1000 * (20 - n)],
        ],
        [
          "Observed mortality",
          "A portfolio covers 5,000 younger lives with an expected " +
            n +
            " deaths per thousand and 1,000 older lives with an expected " +
            k +
            " per thousand. If 45 die in total, what are actual deaths as a percentage of expected deaths?",
          4500 / (5 * n + k),
          "Calculate expected deaths within each age band before comparing totals. 100 × 45 ÷ (5 × " +
            n +
            " + " +
            k +
            ")",
        ],
        [
          "Renewal sequence",
          "Of 10,000 policyholders, " +
            n +
            "% die during a year. At renewal " +
            k +
            "% of survivors cancel. Nobody else leaves. How many renew?",
          (100 - n) * (100 - k),
          "Cancellation is conditional on survival. 10,000 × " +
            (100 - n) +
            "/100 × " +
            (100 - k) +
            "/100",
          [100 * (100 - n - k), 100 * (100 - k), 100 * (100 - n)],
        ],
        [
          "Maturity benefit",
          "A savings policy pays £" +
            1000 * k +
            " in three years only if the holder is alive then. Survival to maturity has probability " +
            (90 + n) +
            "%. At 4% annual interest, what is the expected present value in pounds?",
          (10 * k * (90 + n)) / 1.04 ** 3,
          "The survival figure already covers all three years. Weight the payment once and discount for three years. " +
            1000 * k +
            " × " +
            (90 + n) +
            "/100 ÷ 1.04³",
        ],
        [
          "Level premiums",
          "A two-year contract has expected benefits worth £" +
            100 * k +
            " today. A level premium is paid now and again after one year only if the policy is active. The chance it stays active is " +
            (90 + n) +
            "%. At 5% interest and with no expenses, what premium in pounds balances expected present values?",
          (100 * k) / (1 + (90 + n) / 105),
          "Each pound of level premium is worth £1 now plus the expected discounted renewal. " +
            100 * k +
            " ÷ (1 + " +
            (90 + n) +
            "/105)",
        ],
      ];
    case "gi-pricing":
      return [
        [
          "Target loss ratio",
          "An insurer charges £500 per home and expects claims to consume " +
            (60 + k) +
            "% of premiums. Costs per home will rise " +
            n +
            "%. What renewal price in pounds would bring expected claims down to 65% of premium?",
          (5 * (60 + k) * (100 + n)) / 65,
          "Increase the expected claim cost first, then solve for the premium that makes it 65% of revenue. 500 × " +
            (60 + k) +
            "/100 × (1 + " +
            n +
            "/100) ÷ 0.65",
        ],
        [
          "Territory factors",
          "A motor insurer wants an average premium of £" +
            (400 + 10 * k) +
            ". Rural policies make up 60% of the book. The remaining urban policies must cost 1.25 times the rural price. What rural premium in pounds achieves the target?",
          (400 + 10 * k) / 1.1,
          "An urban policy contributes 1.25 rural premiums. Divide the target by the weighted factor. " +
            (400 + 10 * k) +
            " ÷ (0.6 + 0.4 × 1.25)",
        ],
        [
          "Excess change",
          "Out of 100 identical claims before deductibles, " +
            (60 + n) +
            " cost £300 each and the rest £800. The excess per claim rises from £200 to £400. By how much in pounds does the average insurer payment fall?",
          140 - n,
          "Small claims save only the £100 previously paid. Larger claims save £200 each. (" +
            (60 + n) +
            " × 100 + " +
            (40 - n) +
            " × 200) ÷ 100",
        ],
      ];
    case "gi-reserving":
      return [
        [
          "Reopened files",
          "An insurer has " +
            100 * k +
            " settled claims. It expects " +
            n +
            "% to reopen, with further payments of £3,500 on average. Existing estimates already include £20k for reopenings. How much extra in £k should be reserved?",
          3.5 * k * n - 20,
          "Estimate the payment on reopened claims and remove the amount already allowed. " +
            100 * k +
            " × " +
            n +
            "/100 × 3.5 − 20",
        ],
        [
          "Claims triangle",
          "An older cohort had paid £40m by month 12 and another £" +
            k +
            "m over the next year. A new cohort has paid £" +
            (30 + n) +
            "m by month 12. Assuming the same proportional growth, what incremental payment in £m is projected for its next year?",
          ((30 + n) * k) / 40,
          "Divide the older cohort’s additional payments by its opening paid balance. Apply that rate to the new cohort. " +
            (30 + n) +
            " × " +
            k +
            " ÷ 40",
        ],
        [
          "Salvage adjustment",
          "An insurer expects to pay £" +
            (50 + k) +
            "m on open vehicle claims. Salvage proceeds will cover " +
            n +
            "% of those payments. A specialist keeps 25% of the proceeds as a fee. What net reserve in £m covers the remaining cost?",
          (50 + k) * (1 - 0.0075 * n),
          "The insurer keeps three quarters of salvage proceeds. Deduct that recovery from gross payments. " +
            (50 + k) +
            " × (1 − " +
            n +
            "/100 × 0.75)",
        ],
      ];
    case "specialty-insurance":
      return [
        [
          "Cargo accumulation",
          "One vessel carries £" +
            (20 + k) +
            "m of cargo insured for a 30% share and £" +
            (10 + n) +
            "m on another contract insured for a 50% share. If both consignments lose 40% of their value and no limits apply, what is the combined insurer payout in £m?",
          0.4 * (0.3 * (20 + k) + 0.5 * (10 + n)),
          "Weight each cargo value by its insured share before applying the common damage rate. (0.3 × " +
            (20 + k) +
            " + 0.5 × " +
            (10 + n) +
            ") × 0.4",
        ],
        [
          "Closure waiting period",
          "A venue closes for " +
            k +
            " days, losing £" +
            n +
            "k daily. Insurance covers 80% of lost income from day four onwards, with no payment for the first three days. How much in £k is payable?",
          (k - 3) * n * 0.8,
          "There are " +
            (k - 3) +
            " covered days including day four. Multiply those by the daily loss and the covered share. " +
            (k - 3) +
            " × " +
            n +
            " × 0.8",
        ],
        [
          "Launch cover",
          "A satellite launch has a " +
            n +
            "% chance of total failure with a £90m payout and a separate " +
            k +
            "% chance of partial failure with a £15m payout. All other outcomes pay zero. What premium in £m covers expected payouts plus a 20% loading on those payouts?",
          1.2 * (0.9 * n + 0.15 * k),
          "Add the probability-weighted losses before loading. (90 × " +
            n +
            "/100 + 15 × " +
            k +
            "/100) × 1.2",
        ],
      ];

    case "reinsurance":
      return [
        [
          "Ceding commission",
          "An insurer writes £" +
            (40 + k) +
            "m of premiums and passes 40% to a reinsurer. The reinsurer returns " +
            (20 + n) +
            "% of the transferred premium as commission. How much premium in £m does the original insurer keep including commission?",
          (40 + k) * (0.6 + 0.004 * (20 + n)),
          "Keep 60% directly and receive commission only on the transferred 40%. " +
            (40 + k) +
            " × (0.6 + 0.4 × " +
            (20 + n) +
            "/100)",
        ],
        [
          "Annual stop loss",
          "An insurer earns £80m of premiums and incurs £" +
            (60 + k) +
            "m of losses. A treaty reimburses 75% of annual losses above 80% of premiums, with no cap. What reimbursement in £m is due?",
          0.75 * (k - 4),
          "First convert the premium percentage to the £64m attachment point. Apply the reimbursement rate only above it. (" +
            (60 + k) +
            " − 80 × 0.8) × 0.75",
        ],
        [
          "Event aggregation",
          "Two losses of £" +
            (n + 2) +
            "m and £" +
            k +
            "m come from one storm. A treaty pays losses above £5m per event up to £" +
            (k + 1) +
            "m per event. What is the recovery in £m when the storm counts as one event?",
          k + 1,
          "Combine both losses before applying the single deductible and limit. min(" +
            (k + 1) +
            ", " +
            (n + 2) +
            " + " +
            k +
            " − 5)",
          [n + k - 8, n + k - 3, n + k + 2],
        ],
      ];
    case "health-actuarial":
      return [
        [
          "Member-month cost",
          "A health plan covers 1,000 people all year. Another " +
            100 * k +
            " join on 1 July and stay through December. Annual treatment bills are £" +
            (300 + 10 * n) +
            "k. What is the average cost per covered member per month in pounds?",
          (300000 + 10000 * n) / (12000 + 600 * k),
          "Count 12 months for original members and six for joiners. " +
            (300000 + 10000 * n) +
            " ÷ (1,000 × 12 + " +
            100 * k +
            " × 6)",
        ],
        [
          "Treatment pathway",
          "Of 1,000 patients, " +
            k +
            "% need a follow-up visit costing £80. Of those returning, " +
            10 * n +
            "% also need a £300 scan. What is the expected cost in pounds per original patient of follow-ups and scans together?",
          (k * (80 + 30 * n)) / 100,
          "Only returning patients can incur a scan charge. Weight the cost per returning patient by the return probability. " +
            k +
            "/100 × (80 + " +
            10 * n +
            "/100 × 300)",
        ],
        [
          "Provider switch",
          "A plan funds " +
            100 * k +
            " procedures at £600 each. A new provider charges £450 but needs a fixed £" +
            10 * n +
            "k annual fee. If 60% of procedures switch, what is the annual saving in £k?",
          9 * k - 10 * n,
          "Each switched procedure saves £150 before the fee. Convert the savings to thousands before deducting it. " +
            100 * k +
            " × 0.6 × 150 ÷ 1,000 − " +
            10 * n,
        ],
      ];
    case "capital-actuarial":
      return [
        [
          "Eligible capital",
          "An insurer holds £" +
            (100 + k) +
            "m of ordinary capital and £40m of subordinated debt. Only debt up to 25% of the £" +
            (80 + n) +
            "m capital requirement qualifies. What is eligible capital as a percentage of the requirement?",
          (100 * (100 + k)) / (80 + n) + 25,
          "The debt cap binds. Divide qualifying capital by the requirement. 100 × (" +
            (100 + k) +
            " + 0.25 × " +
            (80 + n) +
            ") ÷ " +
            (80 + n),
        ],
        [
          "Capital transfer",
          "Two divisions require £" +
            (40 + k) +
            "m and £60m of capital respectively. A combined model requires £" +
            (90 + n) +
            "m. Allocate that amount in proportion to the standalone requirements. How much in £m goes to the second division?",
          ((90 + n) * 60) / (100 + k),
          "Divide the second division’s requirement by the total standalone requirement to find its allocation weight. " +
            (90 + n) +
            " × 60 ÷ " +
            (100 + k),
        ],
        [
          "Dividend capacity",
          "An insurer has £" +
            (180 + k) +
            "m of capital. The required capital of £100m is expected to rise by " +
            n +
            "%. The board targets a coverage ratio of at least 150% after paying dividends. What is the largest dividend in £m consistent with that target?",
          180 + k - 1.5 * (100 + n),
          "Reserve 150% of the revised requirement before distributing cash. " +
            (180 + k) +
            " − 1.5 × " +
            (100 + n),
        ],
      ];
    default:
      return [];
  }
}
