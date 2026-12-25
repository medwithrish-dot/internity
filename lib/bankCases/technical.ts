import { series, type Exercise } from "./format.ts";
function subject(
  slug: string,
  skill: string,
  context: string,
  hint: string,
  items: Exercise[],
) {
  return series(7, slug, skill, hint, items, context);
}
export const technicalCases = [
  ...subject(
    "bridge",
    "Valuation",
    "An acquirer values a business at £216m enterprise value. It has £50m borrowings, £8m cash and £6m of non-controlling interests. All subsidiary earnings are consolidated. There are 12m ordinary shares and no other adjustments.",
    "Check whose claims are included before dividing by the ordinary shares.",
    [
      [
        1,
        "How much net debt is in the enterprise-to-equity bridge?",
        [42, "£m"],
        "Deduct £8m cash from £50m borrowings. Non-controlling interests are separate from borrowing.",
      ],
      [
        2,
        "What price per ordinary share follows from this bridge?",
        [14, "£"],
        "Equity for ordinary shareholders is £216m − £42m − £6m = £168m. Divide by 12m shares.",
      ],
      [
        2,
        "Why account separately for the non-controlling interest in this bridge?",
        [
          "Consolidated operations include equity owned by others",
          "It is an additional cash balance",
          "It reduces the issued parent share count",
        ],
        "The operating value covers the consolidated business. The outside owners’ share must be removed to isolate parent equity.",
      ],
    ],
  ),
  ...subject(
    "dilution",
    "Capital raising",
    "A company with 8m shares at £6 raises £12m by issuing new shares at £4. Ignore fees and changes in operating value. An existing investor holds 1.1m shares and buys none.",
    "Separate the amount raised from the number of new shares and total post-issue value.",
    [
      [
        0,
        "How many million new shares are issued in the capital raise?",
        [3, "million shares"],
        "The £12m proceeds divided by £4 per share give 3m new shares.",
      ],
      [
        1,
        "What percentage of the enlarged company does the existing investor own?",
        [10, "%"],
        "The investor retains 1.1m of 11m shares, equal to 10%.",
      ],
      [
        2,
        "What is the theoretical post-issue share price including the newly raised cash? Round to two decimals.",
        [60 / 11, "£"],
        "The pre-issue market value is £48m. Add £12m and divide £60m by 11m shares.",
      ],
    ],
  ),
  ...subject(
    "interest",
    "Credit analysis",
    "A borrower earns £30m EBITDA. Annual interest is £5m and scheduled principal is £7m. Cash taxes and maintenance investment together require £12m. Ignore other cash movements.",
    "Distinguish earnings from cash available for interest and principal.",
    [
      [
        0,
        "Using EBITDA divided by interest, what is interest cover?",
        [6, "times"],
        "Divide £30m by £5m. Principal is outside this definition.",
      ],
      [
        1,
        "Using cash after taxes and maintenance divided by total scheduled debt payments, calculate debt service cover.",
        [1.5, "times"],
        "Available cash is £18m. Interest and principal require £12m, so cover is 1.5 times.",
      ],
      [
        2,
        "A covenant requires debt service cover of at least 1.25 times. With all other amounts fixed, how far can EBITDA fall before the ratio drops below the threshold?",
        [3, "£m"],
        "Required cash is 1.25 × £12m = £15m. Add £12m of taxes and maintenance to find the £27m EBITDA floor.",
      ],
    ],
  ),
  ...subject(
    "timingcash",
    "Accounting",
    "A company pays £90,000 for equipment on 1 January. It uses straight-line depreciation over four years with £10,000 residual value. It sells the asset immediately after two complete years for £54,000. Ignore tax.",
    "Compare the sale price with the carrying amount at disposal.",
    [
      [
        1,
        "What is the equipment’s carrying value after its first year?",
        [70000, "£"],
        "Annual depreciation is (£90,000 − £10,000) ÷ 4 = £20,000. Deduct the first charge from cost.",
      ],
      [
        1,
        "What disposal gain is recognised when the equipment is sold?",
        [4000, "£"],
        "The carrying value is then £50,000. The buyer pays £4,000 more.",
      ],
      [
        2,
        "An indirect cash flow statement starts with profit including the equipment gain. Which disposal adjustment is appropriate?",
        [
          "Remove the gain and show £54,000 investing inflow",
          "Add the gain and show £50,000 operating inflow",
          "Show the £4,000 gain as the only cash receipt",
        ],
        "Reverse the profit component when reconciling operating cash. The full proceeds are an investing receipt.",
      ],
    ],
  ),
  ...subject(
    "subscriptions",
    "Revenue recognition",
    "On 1 October a customer prepays £24,000 for 12 months of identical monthly services. Revenue is earned evenly. The company’s year ends 31 December. There is no refund or tax.",
    "Align cash receipts with the service months that have elapsed.",
    [
      [
        0,
        "How much subscription revenue is earned by 31 December?",
        [6000, "£"],
        "Three months at £2,000 per month give £6,000.",
      ],
      [
        1,
        "Immediately after the December service, which balance represents the remaining obligation?",
        [
          "£18,000 deferred revenue",
          "£18,000 trade receivable",
          "£24,000 prepaid expense",
        ],
        "Nine months have been paid for but remain undelivered. This creates a liability for the provider.",
      ],
      [
        2,
        "What is the effect of delivering the following January service, with no new payment?",
        [
          "Revenue rises £2,000 and the liability falls £2,000",
          "Cash rises £2,000 and revenue rises £2,000",
          "The liability rises £2,000 and cash is unchanged",
        ],
        "The provider earns another month from the existing advance, reducing the outstanding obligation.",
      ],
    ],
  ),
  ...subject(
    "depth",
    "Markets",
    "A sell book contains 100 shares at 201p, 150 at 203p and 200 at 206p. Buyers take the cheapest available shares first. Start with the full book each time. Ignore fees.",
    "Fill orders level by level and apply the price limit to every fill.",
    [
      [
        0,
        "A buyer will pay at most 202p for 180 shares. How many can trade immediately?",
        [100, "shares"],
        "Only the first level lies within the limit. The other 80 shares cannot fill immediately.",
      ],
      [
        1,
        "What is the average price in pence of an immediate purchase of 250 shares?",
        [202.2, "p"],
        "The total is 100 × 201p + 150 × 203p = 50,550p. Divide by 250.",
      ],
      [
        2,
        "How many pounds more does buying 300 shares immediately cost than pricing every share at the best initial ask?",
        [5.5, "£"],
        "The second level adds 150 × 2p and the third adds 50 × 5p above the first price. The excess is 550p.",
      ],
    ],
  ),
  ...subject(
    "fundunits",
    "Fund accounting",
    "A fund has 1m units at £10 each. Its investments rise 20%. A client then subscribes £6m at the current unit price. Finally the assets fall 10%. There are no fees or distributions.",
    "An external subscription changes assets and units together.",
    [
      [
        1,
        "How many new fund units does the subscribing client receive?",
        [500000, "units"],
        "The price rises to £12. Divide £6m by £12 to get half a million units.",
      ],
      [
        2,
        "What is the full-period percentage return on one original fund unit?",
        [8, "%"],
        "The subscription does not move the £12 price. A subsequent 10% decline leaves £10.80, an 8% gain.",
      ],
      [
        2,
        "What is the closing fund value after the loss and subscription?",
        [16.2, "£m"],
        "£10m grows to £12m. Subscription takes the total to £18m. Keeping 90% leaves £16.2m.",
      ],
    ],
  ),
  ...subject(
    "excess",
    "Insurance",
    "A policy pays the amount of each claim above a £200 excess, subject to a £1,000 maximum payment per claim. The annual payout limit is £1,500. Claims arrive for £150, £800 and £1,500 in that order.",
    "Apply the excess, per-claim cap and remaining annual limit in sequence.",
    [
      [
        0,
        "How much does the insurer pay on the first claim?",
        [0, "£"],
        "The £150 loss does not exceed the £200 excess.",
      ],
      [
        1,
        "How much of the annual insurance limit remains immediately after settling the second claim?",
        [900, "£"],
        "The first pays zero and the second pays £600, leaving £900.",
      ],
      [
        2,
        "How much of the third claim must the policyholder ultimately bear?",
        [600, "£"],
        "The excess leaves £1,300 eligible. The claim cap reduces that to £1,000 and the annual limit to £900. The policyholder bears £600.",
      ],
    ],
  ),
  ...subject(
    "concentration",
    "Risk analysis",
    "A loan book has £4m exposure to one manufacturer and £1m to each of six retailers. Each loan has a 2% default probability and 50% loss given default. Treat exposures as fixed.",
    "Expected losses add across exposures. Dependence affects how losses cluster.",
    [
      [
        1,
        "What is the manufacturer’s share of total loan exposure?",
        [40, "%"],
        "The seven loans total £10m and the manufacturer accounts for £4m.",
      ],
      [
        1,
        "What is the book’s expected loss in pounds over the stated default period?",
        [100000, "£"],
        "£10m × 0.02 × 0.5 = £100,000.",
      ],
      [
        3,
        "Retailer defaults become perfectly linked while individual default probabilities and recoveries stay fixed. What happens to expected total loss?",
        [
          "It stays the same",
          "It rises sixfold",
          "It falls to the loss on one retailer",
        ],
        "Expected loss is the sum of the individual expected losses even when defaults occur together. The distribution of losses changes.",
      ],
    ],
  ),
  ...subject(
    "recordsjoin",
    "Data modelling",
    "The accounts table has one row for each account A, B and C. A payments table has two rows for A, none for B and three for C. All matches use account ID.",
    "Trace the rows returned for each account before adding the results.",
    [
      [
        0,
        "How many rows are returned by an inner join from accounts to payments?",
        [5, "rows"],
        "Only matching payment rows appear. A contributes two and C contributes three.",
      ],
      [
        1,
        "How many rows result from a left join keeping every account?",
        [6, "rows"],
        "The five matched rows remain. B contributes one row with missing payment fields.",
      ],
      [
        2,
        "Each account has a credit limit. How can you total limits accurately while retaining payment totals by account?",
        [
          "Aggregate payments by account before the left join",
          "Sum limits directly across all left-joined rows",
          "Use only the single largest payment per account",
        ],
        "One payment summary row per account prevents repeated credit limits. The left join retains accounts without payments.",
      ],
    ],
  ),
  ...subject(
    "splitdata",
    "Model evaluation",
    "A model is evaluated on 200 cases. It flags 45, of which 36 are genuine positives. There are 60 actual positives. A flagged case is a positive prediction.",
    "Build a two-by-two table of predicted and actual labels.",
    [
      [
        1,
        "How many true negatives does the evaluation contain?",
        [131, "cases"],
        "There are 140 actual negatives, nine of which are flagged incorrectly. Subtract nine to get 131.",
      ],
      [
        2,
        "Calculate the model’s F1 percentage using twice the true positives divided by twice the true positives plus false positives plus false negatives. Give two decimals.",
        [(72 / 105) * 100, "%"],
        "Use 36 true positives, 9 false positives and 24 false negatives. The ratio is 72 ÷ 105.",
      ],
      [
        2,
        "Each missed positive costs £5 and each false alarm costs £2. What is the model’s total error cost?",
        [138, "£"],
        "There are 24 missed positives and nine false alarms. The cost is 24 × £5 + 9 × £2.",
      ],
    ],
  ),
  ...subject(
    "demand",
    "Commercial analysis",
    "A service charges £30 and sells 1,200 subscriptions. Variable cost is £12 per subscription. A proposed price cut to £27 would increase volume by 10%. Fixed costs are unchanged.",
    "Compare contribution before and after the price change.",
    [
      [
        0,
        "How many subscriptions does the proposed price cut imply?",
        [1320, "subscriptions"],
        "An extra 10% of 1,200 gives 120 additional subscriptions.",
      ],
      [
        1,
        "By how much does total contribution fall under the proposed price cut?",
        [1800, "£"],
        "Current contribution is 1,200 × £18 = £21,600. The proposal gives 1,320 × £15 = £19,800.",
      ],
      [
        2,
        "What percentage increase in subscriptions over today’s volume is needed to preserve contribution at the lower price?",
        [20, "%"],
        "£21,600 divided by £15 needs 1,440 sales. The increase of 240 on 1,200 equals 20%.",
      ],
    ],
  ),
  ...subject(
    "samplingframes",
    "Experimental design",
    "A team tests two checkout designs. It randomly assigns 50 stores to each design. Every visitor to a store sees that store’s assigned design. Stores have different customer volumes.",
    "Distinguish the assignment unit from the observed customers.",
    [
      [
        0,
        "What is the unit of random assignment in this checkout experiment?",
        ["Store", "Individual purchase", "Checkout screen"],
        "The team allocates stores, and visitors inherit their store’s assignment.",
      ],
      [
        2,
        "Which weighting estimates conversion for an average visitor within each design?",
        [
          "Total conversions divided by total visitors",
          "An unweighted mean of store conversion rates",
          "The conversion rate of the median-sized store",
        ],
        "Pooling visitor counts weights stores by traffic. Equal store weighting targets a different average.",
      ],
      [
        3,
        "Why can treating all visitors as independently assigned exaggerate precision?",
        [
          "Outcomes in the same store may be correlated",
          "Each design has the same number of assigned stores",
          "The total visitor count can exceed the store count",
        ],
        "A common store environment can link outcomes. Analysis should account for clustering at the assignment level.",
      ],
    ],
  ),
  ...subject(
    "throughput",
    "Technology",
    "Each incoming job needs 30 seconds of preparation, 20 seconds of processing and 10 seconds of packing, in that order. Initially each stage has one dedicated worker. Jobs can overlap at separate stages.",
    "The first job needs every stage. Long-run throughput is set by the slowest stage.",
    [
      [
        0,
        "How many seconds elapse before the first job is packed if the line begins empty?",
        [60, "seconds"],
        "The first job spends 30 + 20 + 10 seconds across the three stages.",
      ],
      [
        1,
        "With unlimited demand, how many jobs can the original line sustain per hour once flowing?",
        [120, "jobs"],
        "Preparation supplies one job every 30 seconds. Divide 3,600 by 30.",
      ],
      [
        2,
        "A second preparation worker starts in parallel. What is the new sustained capacity per hour?",
        [180, "jobs"],
        "Preparation can handle 240 jobs, processing 180 and packing 360. Processing now limits output to 180.",
      ],
    ],
  ),
];
