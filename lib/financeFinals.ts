import type { Calculation, Random } from "./mockItemsCore.ts";

// Each desk contributes four different methods. The skill is a stable identity
// across draws, including where two related careers share the same exercise.
type Desk = (x: number) => Calculation[];

const valuation: Desk = (x) => [
  [
    "Cash flow at maturity",
    "A business earns £" +
      (80 + x) +
      "m before interest and tax next year. It pays 25% tax on this profit, charges £8m depreciation, spends £14m on equipment and adds £4m to working capital. Free cash flow then grows at 2% forever. At a 10% discount rate, what are the shares worth today in £m after £65m net debt?",
    ((80 + x) * 0.75 - 10) / 0.08 - 65,
    "Next year’s cash flow is " +
      (80 + x) +
      " × 0.75 + 8 − 14 − 4 = " +
      ((80 + x) * 0.75 - 10) +
      ". Capitalise at the spread between discount and growth rates, then subtract net debt. " +
      ((80 + x) * 0.75 - 10) +
      " ÷ 0.08 − 65",
  ],
  [
    "Exit cash waterfall",
    "A fund pays £" +
      (100 + x) +
      "m for a business using £60m of debt and pays £3m of fees from equity. It sells three years later at 7× operating cash earnings of £22m, with £28m of debt left. Including an earlier £5m distribution, how many times its initial equity does the fund receive?",
    131 / (43 + x),
    "Equity at entry covers price and fees less borrowing. Exit proceeds to equity are 7 × 22 − 28 = 126. Include the distribution. (126 + 5) ÷ (" +
      (100 + x) +
      " + 3 − 60)",
  ],
  [
    "Value of delaying launch",
    "A licence costs £90m to activate. In one year the operating assets will be worth £" +
      (145 + x) +
      "m with 60% probability or £55m otherwise. You may activate then or walk away. Discount expected payoffs at 10%. How much more in £m is this flexibility worth today than a binding commitment to activate in both states, if committing also costs £" +
      x +
      "m today in non-refundable fees?",
    14 / 1.1 + x,
    "Both plans receive the same upside. Waiting avoids the £35m loss in the downside and saves the fee today. 0.4 × (90 − 55) ÷ 1.1 + " +
      x,
  ],
  [
    "Minority interest bridge",
    "A group with £" +
      (24 + x) +
      "m consolidated operating earnings trades at 8× those earnings. It owns 70% of a subsidiary whose full equity is worth £60m. The group owes £45m, holds £8m spare cash and owns an unrelated £9m investment excluded from earnings. What is the parent’s equity worth in £m?",
    8 * (24 + x) - 46,
    "The multiple captures the entire subsidiary. Remove the outside 30% stake and add assets outside operations. 8 × " +
      (24 + x) +
      " − 45 + 8 + 9 − 0.3 × 60",
  ],
];

const credit: Desk = (x) => [
  [
    "Debt service ceiling",
    "A wind farm collects £" +
      (42 + x) +
      "m this year. Running costs take £12m and a required reserve takes £3m. Cash left must cover interest and principal payments at least 1.5 times. If interest is 6% of opening debt and principal repayment is 10% of opening debt, what is the largest opening balance in £m?",
    (27 + x) / 0.24,
    "Cash for debt service is £" +
      (27 + x) +
      "m. Each £1 borrowed uses £0.16 of service and needs 1.5 times that in cash. " +
      (27 + x) +
      " ÷ (1.5 × 0.16)",
  ],
  [
    "Revolver availability",
    "A lender advances 80% against £" +
      (60 + x) +
      "m of invoices, excluding £12m overdue. It adds 50% of £30m inventory, capped at £10m of advances against inventory. With £34m already drawn and a £65m facility limit, how much more in £m can the borrower draw?",
    0.8 * (48 + x) - 24,
    "Eligible invoices support £" +
      (48 + x) +
      "m × 0.8. The inventory cap binds, and total collateral supports less than the facility limit. 0.8 × " +
      (48 + x) +
      " + 10 − 34",
  ],
  [
    "Recovery after enforcement",
    "In default, assets sell for £" +
      (84 + x) +
      "m and enforcement costs absorb £6m. A secured loan of £55m ranks first. The balance goes pro rata to £50m of equal-ranking loans, including yours of £15m. If default probability is 8% and all loans otherwise repay fully, what is your expected principal loss in £m?",
    0.08 * (15 - 0.3 * (23 + x)),
    "The junior pool gets £" +
      (23 + x) +
      "m after costs and senior debt. Your recovery is 15/50 of that. Multiply the shortfall by default probability. 0.08 × (15 − " +
      (23 + x) +
      " × 15 ÷ 50)",
  ],
  [
    "Covenant cure",
    "Net debt is £" +
      (150 + 3 * x) +
      "m. Reported operating earnings of £46m include a £6m gain excluded by the bank. The bank allows only £2m of a £5m restructuring charge to be added back. If the net debt limit is 3.5× adjusted earnings, how much fresh equity in £m must be injected and used to repay debt?",
    3 + 3 * x,
    "Allowable earnings are 46 − 6 + 2 = 42. Each pound of fresh equity repays a pound of debt. " +
      (150 + 3 * x) +
      " − 3.5 × 42",
  ],
];

const deals: Desk = (x) => [
  [
    "Break-even merger savings",
    "A buyer earns £40m after tax on 20m shares. It issues " +
      x +
      "m shares for a target that earns £5m after tax. The deal adds £4m of annual pre-tax interest. If interest and savings both affect tax at 25%, what annual pre-tax savings in £m keep earnings per share unchanged?",
    4 + (2 * x - 5) / 0.75,
    "Each new share needs £2 of earnings. The target supplies £5m, leaving a gap funded by savings net of interest and tax. 4 + (2 × " +
      x +
      " − 5) ÷ 0.75",
  ],
  [
    "Completion accounts",
    "A seller agrees a debt-free, cash-free price of £190m with normal working capital of £28m. At completion there is £" +
      (32 + x) +
      "m debt, £9m cash including £4m trapped and excluded, and £24m working capital. The seller also leaves £3m of unpaid fees treated as debt. What does the seller receive in £m?",
    156 - x,
    "Use available cash only and reduce the price for the working capital shortfall. 190 − " +
      (32 + x) +
      " + (9 − 4) + (24 − 28) − 3",
  ],
  [
    "Earn-out ceiling",
    "A buyer pays £80m now and promises 40% of year-two revenue above £100m, capped at £16m. Year-two revenue will be £160m with probability 60% and £" +
      (100 + x) +
      "m otherwise. Discount the expected payment at 10% a year. What is the total present cost in £m?",
    80 + (9.6 + 0.16 * x) / 1.21,
    "The high payment hits the cap. The low payment is 40% of £" +
      x +
      "m. Discount only the deferred portion. 80 + (0.6 × 16 + 0.4 × 0.4 × " +
      x +
      ") ÷ 1.1²",
  ],
  [
    "Synergy sharing",
    "A target is worth £120m alone. Combining operations saves £" +
      x +
      "m a year before tax from next year forever but costs £12m after tax immediately. At 20% tax and an 8% discount rate, the bidder must retain 40% of net synergy value. What is its maximum price in £m?",
    120 + 0.6 * (10 * x - 12),
    "Perpetual after-tax savings are worth " +
      x +
      " × 0.8 ÷ 0.08 today. Deduct integration costs before sharing the surplus. 120 + 0.6 × (" +
      10 * x +
      " − 12)",
  ],
];

const equity: Desk = (x) => [
  [
    "Rights issue economics",
    "A company with " +
      (30 + 3 * x) +
      "m shares at £8 issues one new share for every three held at £5. Fees take 4% of gross proceeds. Assuming the only change in equity value is net proceeds, how much in £m is the entire new block worth immediately after issue?",
    7.2 * (10 + x),
    "Each three old shares bring £24 of value and the new one brings £4.80 after fees. Four shares therefore trade at £7.20 each. " +
      (10 + x) +
      " × 7.2",
  ],
  [
    "Option dilution",
    "A company earns £" +
      (30 + x) +
      "m on 12m shares. There are 4m employee options exercisable at £6 and 2m at £14. The average share price is £10. Assume only profitable options are exercised and the proceeds buy back shares at £10. What is diluted earnings per share in pounds?",
    (30 + x) / 13.6,
    "Only the £6 options are in the money. Their proceeds buy back 2.4m shares. " +
      (30 + x) +
      " ÷ (12 + 4 − 4 × 6 ÷ 10)",
  ],
  [
    "Preference conversion",
    "An investor owns 25% on conversion. At sale it may take either £" +
      (10 + x) +
      "m first or 25% of sale proceeds after £8m debt, never both. A founder owns 60% of ordinary shares excluding the investor. At an enterprise sale price of £68m with no cash, what does the founder receive in £m?",
    0.6 * (60 - Math.max(15, 10 + x)),
    "Equity proceeds are £60m. Compare the £15m conversion value with the £" +
      (10 + x) +
      "m preference. The founder receives 60% of the remainder. 0.6 × (60 − " +
      Math.max(15, 10 + x) +
      ")",
  ],
  [
    "Primary and secondary sale",
    "A founder holds 18m of 30m shares before flotation. New shares at £5 must raise £" +
      (4.8 * x).toFixed(1) +
      "m for the company after 4% fees. The founder separately sells 3m shares. What percentage of the company does the founder retain?",
    1500 / (30 + x),
    "Each primary share raises £4.80 net, so " +
      x +
      "m new shares enter the denominator. Secondary sales change ownership only. 100 × (18 − 3) ÷ (30 + " +
      x +
      ")",
  ],
];

const bonds: Desk = (x) => [
  [
    "Forward borrowing rate",
    "£1 payable in one year costs £0.95 today and £1 payable in two years costs £0." +
      (90 - x) +
      " today. What annual percentage rate for borrowing from year one to year two makes the present values of the amount borrowed and the repayment equal?",
    100 * (95 / (90 - x) - 1),
    "Match the cost of receiving £1 in year one with repaying £1 plus interest in year two. 100 × (0.95 ÷ 0." +
      (90 - x) +
      " − 1)",
  ],
  [
    "Refinancing after fees",
    "A borrower can replace £100m of " +
      x +
      "% debt with debt costing " +
      (x - 2) +
      "% annually. The old loan incurs a £1m exit charge now and the new issue costs " +
      x * 10 +
      " basis points of face value now. Both repay £100m after three years. Discount annual savings at 5%. What is the net gain in £m?",
    2 * (1 / 1.05 + 1 / 1.05 ** 2 + 1 / 1.05 ** 3) - 1 - x / 10,
    "Principal payments cancel. Interest falls by £2m a year and each basis point costs £0.01m upfront. 2 × (1/1.05 + 1/1.05² + 1/1.05³) − 1 − " +
      x / 10,
  ],
  [
    "Credit spread repricing",
    "A £" +
      (20 + x) +
      "m bond portfolio has modified duration 5 and convexity 40. The risk-free rate falls 40 basis points but the credit spread rises 140. Approximate the percentage price change as a decimal return of −5Δy + 20Δy², with Δy in decimals. How much value in £m is lost?",
    0.048 * (20 + x),
    "The yield rises by 100 basis points, or 0.01. The return is −0.05 + 0.002 = −0.048. The loss is " +
      (20 + x) +
      " × 0.048",
  ],
  [
    "Bond settlement",
    "A buyer pays a clean price of £98 per £100 face plus accrued interest on a " +
      x +
      "% annual coupon bond. Settlement is 90 days into a 180-day half-year coupon period. Immediately after the next coupon the buyer sells at £99 clean. What is the holding period return as a percentage of the amount paid?",
    (100 * (1 + x / 4)) / (98 + x / 4),
    "Buy at 98 plus half the semiannual coupon. Collect the whole coupon and sell with zero accrual. 100 × (99 + " +
      x +
      "/2 − 98 − " +
      x +
      "/4) ÷ (98 + " +
      x +
      "/4)",
  ],
];

const trading: Desk = (x) => [
  [
    "Hedged spread",
    "A trader buys one call struck at £50 for £" +
      x +
      " and sells a call struck at £62 for £2. At expiry the shares are equally likely to be £48, £56 or £70. Ignoring financing, what is expected profit in pounds per spread?",
    8 - x,
    "The spread pays 0, 6 or 12 because gains above £62 are surrendered. Subtract the net premium. (0 + 6 + 12) ÷ 3 − " +
      x +
      " + 2",
  ],
  [
    "Order execution",
    "An order buys " +
      (x + 6) +
      " thousand shares. It takes 3 thousand at £12, 4 thousand at £12.05 and the rest at £12.20. Including a fee of 1p per share, what is the average cost in pence above a £12 benchmark?",
    1 + (20 + 20 * (x - 1)) / (x + 6),
    "Only the second and third blocks add slippage. Weight their excess costs by volume and add the fee. (4 × 5 + " +
      (x - 1) +
      " × 20) ÷ " +
      (x + 6) +
      " + 1",
  ],
  [
    "Currency overlay",
    "A UK investor puts £100 into a US fund at $1.25 per pound. The fund rises " +
      x +
      "% in dollars. At exit, a forward converts $100 at $1.25 per pound and the balance converts at $1.20 per pound. What is the sterling percentage return?",
    80 + (125 * (1 + x / 100) - 100) / 1.2 - 100,
    "The hedge locks in £80. Convert only the residual dollars at spot. With £100 invested, pounds of profit equal percentage points of return. 80 + (125 × 1." +
      String(x).padStart(2, "0") +
      " − 100) ÷ 1.2 − 100",
  ],
  [
    "Conditional trade",
    "An order is informed with probability 20%. Informed orders are buys 90% of the time and other orders are buys 30% of the time. A buy costs the dealer £" +
      x +
      " if informed and earns £3 otherwise. What is expected dealer profit in pounds given a buy?",
    (72 - 18 * x) / 42,
    "Among 100 orders expect 18 informed buys and 24 ordinary buys. Condition on these 42 orders. (24 × 3 − 18 × " +
      x +
      ") ÷ 42",
  ],
];

const portfolio: Desk = (x) => [
  [
    "Two-asset risk",
    "A fund holds 60% in shares with 20% volatility and 40% in bonds with " +
      x +
      "% volatility. Correlation is −0.5. Using portfolio variance including covariance, what is the fund’s volatility in percent?",
    Math.sqrt(144 + (0.4 * x) ** 2 - 4.8 * x),
    "Weighted volatilities are 12 and " +
      x +
      " × 0.4 percentage points. Twice the correlation is −1. Take the square root of variance. √(12² + (0.4 × " +
      x +
      ")² − 12 × 0.4 × " +
      x +
      ")",
  ],
  [
    "Cash flow timing",
    "A portfolio grows from £100k to £" +
      (100 + x) +
      "k. The client then adds £20k and the portfolio closes at £119k. What is the time-weighted percentage return over both periods?",
    ((100 + x) * 119) / (120 + x) - 100,
    "Exclude the deposit by splitting the period at the cash flow. Compound the two growth factors. 100 × (" +
      (100 + x) +
      " ÷ 100 × 119 ÷ " +
      (120 + x) +
      " − 1)",
  ],
  [
    "Inflation-adjusted draw",
    "A £500k portfolio grows " +
      x +
      "% before a 1% fee on the year-end value. Inflation is 2%. How much in £k can be withdrawn after fees while preserving the initial purchasing power?",
    500 * (1 + x / 100) * 0.99 - 510,
    "The required closing balance is £510k. Charge the fee on the grown balance before subtracting this target. 500 × (1 + " +
      x +
      "/100) × 0.99 − 510",
  ],
  [
    "Duration match",
    "A £100m fund must match the interest rate sensitivity of £" +
      (95 + x) +
      "m of liabilities of modified duration 8. The only assets have durations 3 and 13. How much in £m must be held in the longer asset to match value times duration?",
    ((95 + x) * 8 - 300) / 10,
    "Investing everything short gives 300 duration units. Each £1m switched to long adds 10. (" +
      (95 + x) +
      " × 8 − 300) ÷ (13 − 3)",
  ],
];

const operations: Desk = (x) => [
  [
    "Queue clearance",
    "A team starts with " +
      (72 + x) +
      " open cases. Each day it accepts 15 new cases and makes 25 reviews. Exactly one in five reviews needs rework and leaves that case open. What is the minimum whole number of working days needed to reduce the queue to at most 20?",
    Math.ceil((52 + x) / 5),
    "Only 20 reviews close cases each day. The queue shrinks by five per day. Round the required time up. ceil((" +
      (72 + x) +
      " − 20) ÷ 5)",
  ],
  [
    "Bottleneck allocation",
    "A team has " +
      (60 + 2 * x) +
      " analyst hours and 60 manager hours. Product A needs two analyst hours and one manager hour per unit. B needs one analyst hour and two manager hours. Both contribute £300 per unit. Allow fractional units. What is the greatest total contribution in pounds?",
    100 * (120 + 2 * x),
    "Each unit consumes three hours in total. Both budgets can be filled because their ratio lies between 1/2 and 2. The upper bound is attainable. 300 × (" +
      (60 + 2 * x) +
      " + 60) ÷ 3",
  ],
  [
    "Migration break-even",
    "Migrating " +
      (20 + x) +
      " branches costs £120k centrally plus £4k per branch. Each converted branch saves £2k per month. Half the branches by volume convert immediately and the other half after three full months. Savings scale with volume. Ignoring discounting, in which whole month do cumulative savings first cover costs?",
    Math.ceil((120 + 4 * (20 + x) + 3 * (20 + x)) / (2 * (20 + x))),
    "Three months at half savings forgo £" +
      3 * (20 + x) +
      "k. Add this to setup cost and divide by full monthly savings. Round up. ceil((120 + 4 × " +
      (20 + x) +
      " + " +
      3 * (20 + x) +
      ") ÷ " +
      2 * (20 + x) +
      ")",
  ],
  [
    "Retention threshold",
    "A service has 1,000 active accounts. Each quarter " +
      x +
      "% of opening accounts leave, then 80 new accounts join. Each active account at quarter end generates £50 and costs £20 to serve. After two quarters, what fixed quarterly cost in pounds would exactly absorb quarter two’s expected contribution?",
    30 * ((1000 * (1 - x / 100) + 80) * (1 - x / 100) + 80),
    "First quarter closes with " +
      (1080 - 10 * x) +
      " accounts. Apply attrition again before adding the next 80. Multiply by the £30 margin. (" +
      (1080 - 10 * x) +
      " × (1 − " +
      x +
      "/100) + 80) × 30",
  ],
];

const accounts: Desk = (x) => [
  [
    "Inventory profit elimination",
    "A subsidiary sells inventory costing £" +
      (60 + x) +
      "k to its parent at a 25% markup on cost. The parent sells 60% externally. It also holds £20k of unrelated stock. What total inventory in £k should appear on consolidation?",
    20 + 0.4 * (60 + x),
    "Remove the internal margin on the 40% left. At group cost the retained goods are worth 40% of the original cost. 20 + 0.4 × " +
      (60 + x),
  ],
  [
    "Receivables reconstruction",
    "Receivables net of allowance opened at £70k and closed at £" +
      (80 + x) +
      "k. The allowance rose from £4k to £7k. Collections were £240k and £6k was written off. What was credit revenue in £k with no other movements?",
    259 + x,
    "Reconstruct gross balances before adding collections and write-offs. (" +
      (80 + x) +
      " + 7) − (70 + 4) + 240 + 6",
  ],
  [
    "Contract allocation",
    "A customer pays £" +
      (60 + x) +
      "k for hardware and a year of support. Separate prices are £60k and £20k. Allocate by relative prices. Hardware was delivered three months before year end and support began then, earned evenly. What revenue in £k belongs in this year?",
    (60 + x) * 0.8125,
    "Recognise all of the hardware allocation and three months of support. " +
      (60 + x) +
      " × (60/80 + 20/80 × 3/12)",
  ],
  [
    "Cash paid to suppliers",
    "Cost of sales is £" +
      (300 + x) +
      "k including a £5k stock write-down. Stock fell £8k after that write-down. Trade payables rose £12k and there were no other movements. How much cash in £k went to suppliers?",
    280 + x,
    "The write-down is already in cost of sales and the stock movement. Purchases equal cost of sales less the stock decrease. Deduct the amount left unpaid. " +
      (300 + x) +
      " − 8 − 12",
  ],
];

const tax: Desk = (x) => [
  [
    "Loss utilisation",
    "Under a fictional tax rule, losses may offset all of the first £10m of profit and half of any excess. Profit is £" +
      (30 + 2 * x) +
      "m and carried losses are £35m. With 25% tax, what current tax is payable in £m?",
    (10 + x) * 0.25,
    "The available losses exceed the permitted deduction. Only half of profit above £10m remains taxable. (" +
      (30 + 2 * x) +
      " − 10) × 0.5 × 0.25",
  ],
  [
    "Deferred tax movement",
    "A machine cost £100k. Book depreciation this year is £" +
      x +
      "k and tax depreciation is £25k. Both opening bases equal cost. The current tax rate is 25% but the full difference reverses at 20%. What closing deferred tax liability in £k follows?",
    (25 - x) * 0.2,
    "Book value exceeds the remaining tax basis. Measure the temporary difference at the reversal rate. ((100 − " +
      x +
      ") − (100 − 25)) × 0.2",
  ],
  [
    "Partial tax recovery",
    "Under a fictional sales tax, standard sales are £120k including 20% tax. A business pays £" +
      (24 + x) +
      "k before tax on shared costs taxed at 20%. It can reclaim 75% of input tax and has a £3k credit carried forward. What net tax in £k remains payable?",
    17 - 0.15 * (24 + x),
    "The output tax is one sixth of the inclusive price. Use the exclusive cost for input tax. 120 ÷ 6 − " +
      (24 + x) +
      " × 0.2 × 0.75 − 3",
  ],
  [
    "Tax charge bridge",
    "Reported profit before tax is £" +
      (70 + x) +
      "k after £4k of permanently disallowed fines and £10k book depreciation. Tax depreciation is £18k. Tax is 25% and a prior-year overpayment reduces the current tax charge by £2k. What is the current tax charge in £k?",
    (66 + x) * 0.25 - 2,
    "Restore the fines and book charge, then deduct the tax allowance. Apply the credit after calculating tax. (" +
      (70 + x) +
      " + 4 + 10 − 18) × 0.25 − 2",
  ],
];

const life: Desk = (x) => [
  [
    "Deferred annuity",
    "A scheme pays £" +
      (1000 + 100 * x) +
      " at each of the next two year ends if a member is alive then. Survival probabilities are 95% for the first year and 90% for the second conditional on reaching it. Discount at 5% annually. What is the expected present cost in pounds?",
    (1000 + 100 * x) * (0.95 / 1.05 + (0.95 * 0.9) / 1.05 ** 2),
    "The second payment requires surviving both years. Weight each cash flow before discounting. " +
      (1000 + 100 * x) +
      " × (0.95/1.05 + 0.95 × 0.9/1.05²)",
  ],
  [
    "Survivor pension",
    "A pension pays £20k in a year if the member survives and otherwise £12k if the partner survives. Assume independent one-year survival probabilities of " +
      (90 + x) +
      "% and 95% respectively. At 4% interest, what is the expected present payment in £k?",
    (20 * (90 + x) + 12 * (10 - x) * 0.95) / 104,
    "The partner benefit requires the member’s death and partner’s survival. Discount the mutually exclusive outcomes. (20 × " +
      (90 + x) +
      " + 12 × " +
      (10 - x) +
      " × 0.95) ÷ 104",
  ],
  [
    "Pension commutation",
    "An annual pension of £" +
      (20 + x) +
      "k can be partly exchanged for £15 upfront per £1 of annual income given up. The lump sum must equal four times the remaining annual pension. How large is the lump sum in £k?",
    (60 * (20 + x)) / 19,
    "If s is surrendered income in £k, 15s = 4 × (" +
      (20 + x) +
      " − s). Thus 19s = " +
      4 * (20 + x) +
      ". The lump sum is 15 × " +
      4 * (20 + x) +
      " ÷ 19",
  ],
  [
    "Inflation cap",
    "A deferred annual benefit starts at £" +
      (20 + x) +
      "k today. Each year it grows by that year’s inflation, floored at zero and capped at 4%. Inflation is 6%, −2% and 3% over the next three years. What is the value in today’s purchasing power in £k of the annual benefit after year three?",
    ((20 + x) * 1.04) / (1.06 * 0.98),
    "Apply the floor and cap year by year. Deflate by actual compounded inflation. The final 3% cancels. " +
      (20 + x) +
      " × 1.04 ÷ (1.06 × 0.98)",
  ],
];

const pricing: Desk = (x) => [
  [
    "Gross premium loading",
    "Expected claims are £" +
      (400 + 10 * x) +
      " per policy and fixed expenses £45. Commission takes 15% of premium and the target underwriting margin is 5% of premium. If claims inflate by 8% before cover begins, what premium in pounds is required?",
    ((400 + 10 * x) * 1.08 + 45) / 0.8,
    "Inflate claims only. Commission and profit leave 80p in each premium pound for costs. (" +
      (400 + 10 * x) +
      " × 1.08 + 45) ÷ 0.8",
  ],
  [
    "Credibility blend",
    "A portfolio has " +
      100 * x +
      " policy-years and " +
      12 * x +
      " claims. The benchmark frequency is 8%. Weight observed frequency by exposure divided by exposure plus 400, and the benchmark by the remainder. At £600 per claim, what is the blended annual cost in pounds per policy?",
    (600 * (0.12 * x + 0.32)) / (x + 4),
    "Observed frequency is 12%. The 400 benchmark policy-years contribute 32 expected claims. 600 × (" +
      12 * x +
      " + 32) ÷ (" +
      100 * x +
      " + 400)",
  ],
  [
    "Changing risk mix",
    "A book starts with 600 standard risks and 400 higher risks, costing £200 and £500 each annually. Standard risks renew at 90%, higher risks at " +
      (80 + x) +
      "%. If both costs rise 5%, what is the new expected cost in pounds per renewed policy?",
    (1.05 * (108000 + (320 + 4 * x) * 500)) / (860 + 4 * x),
    "Use renewal counts as weights. There are 540 standard risks and " +
      (320 + 4 * x) +
      " higher risks. 1.05 × (540 × 200 + " +
      (320 + 4 * x) +
      " × 500) ÷ " +
      (860 + 4 * x),
  ],
  [
    "Exposure adjustment",
    "An insurer covers 800 policies all year and " +
      100 * x +
      " more from 1 October to 31 December, measured as three months. There are 60 claims in total. Next year it expects 1,200 full-year policies and a 10% fall in frequency. How many claims should it expect?",
    (60 * 1200 * 0.9) / (800 + 25 * x),
    "Late entrants add a quarter of a policy-year each. Reduce the observed rate before scaling to the new book. 60 ÷ (800 + " +
      25 * x +
      ") × 0.9 × 1200",
  ],
];

const reserves: Desk = (x) => [
  [
    "Paid development",
    "Cumulative claims paid in £k rose from 120 to 180 on one mature cohort and 80 to 140 on another over the same development interval. Use the ratio of combined totals to project a new cohort paid to date of £" +
      (100 + 10 * x) +
      "k. Allow 5% further growth after that interval. What unpaid reserve in £k is needed?",
    (100 + 10 * x) * 0.68,
    "Pool payments before taking the ratio. Development is (180 + 140)/(120 + 80) = 1.6. Allow for the tail and deduct paid claims. " +
      (100 + 10 * x) +
      " × (1.6 × 1.05 − 1)",
  ],
  [
    "Unreported claims",
    "Earned premiums are £" +
      (500 + 20 * x) +
      "k. Expected ultimate claims are 65% of premiums. Assume 30% of that estimate remains unreported. £180k has been paid and reported claims including payments total £250k. What reserve in £k covers all future payments?",
    70 + 0.195 * (500 + 20 * x),
    "Add the unpaid portion of reported claims to the expected unreported amount. (250 − 180) + " +
      (500 + 20 * x) +
      " × 0.65 × 0.30",
  ],
  [
    "Reserve release",
    "The opening reserve for prior years was £" +
      (600 + 10 * x) +
      "k. During the year £270k was paid for those years. Closing reserves are £850k, including £570k for this year’s events. What favourable development in £k arose on prior years?",
    50 + 10 * x,
    "Strip current events from closing reserves. Compare the old estimate with payments and the remaining liability. " +
      (600 + 10 * x) +
      " − 270 − (850 − 570)",
  ],
  [
    "Settlement delay",
    "There are " +
      (100 + x) +
      " outstanding claims. Of these, 60% settle after one year and the rest after three years. Each costs £2,000 at current prices. Claims costs grow 4% annually and the discount rate is 6%. What is the total present reserve in £k?",
    2 * (100 + x) * ((0.6 * 1.04) / 1.06 + 0.4 * (1.04 / 1.06) ** 3),
    "Each year of delay multiplies current cost by 1.04/1.06. Apply the delay separately to each group. " +
      2 * (100 + x) +
      " × (0.6 × 1.04/1.06 + 0.4 × (1.04/1.06)³)",
  ],
];

const layers: Desk = (x) => [
  [
    "Aggregate recovery limit",
    "Three storms cause losses of £" +
      (8 + x) +
      "m, £18m and £4m. A reinsurer pays up to £10m per storm above £5m, subject to a £17m annual recovery limit. What total loss in £m stays with the insurer?",
    30 + x - Math.min(17, Math.min(x + 3, 10) + 10),
    "The first two storms recover £" +
      Math.min(x + 3, 10) +
      "m and £10m before the annual limit. The third is below attachment. " +
      (30 + x) +
      " − min(17, " +
      Math.min(x + 3, 10) +
      " + 10)",
  ],
  [
    "Order of covers",
    "An insurer cedes 20% of every loss first. A second treaty then pays up to £8m above £10m of the remaining loss. A claim settles for £" +
      (16 + x) +
      "m. What amount in £m does the insurer retain?",
    0.8 * (16 + x) - Math.min(8, 0.8 * (16 + x) - 10),
    "Apply the proportional cover before testing attachment. The residual exceeds £10m. 0.8 × " +
      (16 + x) +
      " − min(8, 0.8 × " +
      (16 + x) +
      " − 10)",
  ],
  [
    "Reinstatement cost",
    "A layer of £10m above £5m costs £2m. After one £" +
      (5 + x) +
      "m loss the insurer must restore the used share of the layer at 75% of the original premium pro rata to the amount used. Ignoring the initial premium, what is the net benefit of the cover in £m?",
    0.85 * x,
    "Recovery uses " +
      x +
      "/10 of the layer. The extra premium reduces the recovery. " +
      x +
      " − 2 × 0.75 × " +
      x +
      "/10",
  ],
  [
    "Coinsurance after excess",
    "Of 100 claims, " +
      (60 + x) +
      " cost £500 each and the others £2,000. On each, the insurer pays 80% of the excess over £200, capped at £1,000 paid. What is its average payment in pounds?",
    ((60 + x) * 240 + (40 - x) * 1000) / 100,
    "The smaller claims pay £240. The larger claims hit the £1,000 cap. (" +
      (60 + x) +
      " × 240 + " +
      (40 - x) +
      " × 1000) ÷ 100",
  ],
];

const capital: Desk = (x) => [
  [
    "Diversification credit",
    "Standalone risk charges are £" +
      (30 + x) +
      "m and £40m. Combine them by taking the square root of the sum of squares plus twice their product times correlation. With 25% correlation and a separate £5m charge added afterwards, how much in £m is saved against adding all three charges?",
    70 + x - Math.sqrt((30 + x) ** 2 + 1600 + 20 * (30 + x)),
    "The £5m charge cancels in the comparison. Twice correlation is 0.5. " +
      (70 + x) +
      " − √(" +
      (30 + x) +
      "² + 40² + 0.5 × " +
      (30 + x) +
      " × 40)",
  ],
  [
    "Stressed funding",
    "Assets of £" +
      (150 + x) +
      "m fall by 8%. Liabilities of £110m rise by 5%. The fund must hold assets equal to 120% of stressed liabilities plus a £12m buffer. What additional funding in £m is needed?",
    1.2 * 115.5 + 12 - 0.92 * (150 + x),
    "The buffer is added after applying the coverage target. 1.2 × 110 × 1.05 + 12 − " +
      (150 + x) +
      " × 0.92",
  ],
  [
    "Tail average",
    "Of 100 equally likely scenarios, two lose £" +
      (50 + x) +
      "m each, six lose £30m each and all others lose less. What is the average loss in £m across the worst 5% of scenarios?",
    (2 * (50 + x) + 90) / 5,
    "Only three of the six tied losses are needed alongside the two extreme cases. (2 × " +
      (50 + x) +
      " + 3 × 30) ÷ 5",
  ],
  [
    "Counterparty concentration",
    "A counterparty owes £" +
      (30 + x) +
      "m in normal conditions and £60m in stress. Stress occurs 10% of the time. Default probabilities are 2% normally and 20% in stress. Recovery is 40% in both states. What is expected loss in £m?",
    0.6 * (0.9 * 0.02 * (30 + x) + 0.1 * 0.2 * 60),
    "Pair each exposure with its own conditional default probability. Only 60% of defaulted exposure is lost. 0.6 × (0.9 × 0.02 × " +
      (30 + x) +
      " + 0.1 × 0.2 × 60)",
  ],
];

const assurance: Desk = (x) => [
  [
    "Stratified misstatement",
    `Auditors inspect every invoice over £100k and find a £14k overstatement. Of £800k of smaller invoices they test a representative £160k and find £${x}k overstated. A separate ledger has a known £6k understatement. Assuming value-proportional projection within each stratum and offsetting errors, what is the estimated net overstatement in £k?`,
    8 + 5 * x,
    `The large invoices were checked in full. Only the small-invoice error is projected to a larger population. 14 + ${x} × 800 ÷ 160 − 6`,
    [14 + 5 * x, 20 + 5 * x, 8 + x],
  ],
  [
    "Cut-off adjustment",
    `Reported profit is £${100 + x}k. A sale of £36k recorded in December transferred control in January. Its £21k cost was expensed in December too. An omitted December delivery earned £18k and cost £9k. If profit is recognised on transfer, what is corrected December profit in £k?`,
    94 + x,
    `Reverse the first sale’s margin, then bring the second margin into December. ${100 + x} − (36 − 21) + (18 − 9)`,
    [100 + x - 36 + 18, 100 + x - 15, 100 + x + 15 + 18 - 9],
  ],
  [
    "Sample risk",
    `A control fails independently on ${x}% of orders. Testing flags 80% of failures and never flags a correct order. If 25 independent orders are tested, what is the percentage chance that testers flag at least one?`,
    100 * (1 - (1 - 0.008 * x) ** 25),
    `One order has a ${x}% × 0.8 chance of a flag. Compute the probability that all 25 escape a flag, then take its complement. 100 × (1 − (1 − ${x}/100 × 0.8)²⁵)`,
    [
      100 * (1 - (1 - 0.01 * x) ** 25),
      100 * (1 - 0.008 * x) ** 25,
      100 * (1 - 0.01 * x) ** 25,
    ],
  ],
  [
    "Materiality headroom",
    `Reported profit of £${8 + x}m includes a one-off £2m gain. An audit team sets materiality at 5% of normalised profit and a working threshold at 70% of materiality. Known uncorrected errors total £210k against that threshold. What remaining headroom is there in £k?`,
    35 * (6 + x) - 210,
    `Remove the gain and convert profit into thousands before applying both percentages. (${8 + x} − 2) × 1,000 × 0.05 × 0.7 − 210`,
    [50 * (6 + x) - 210, 35 * (8 + x) - 210, 35 * (6 + x)],
  ],
];

// Exercise rules are fictional and specified in full within each question.
const taxPlanning: Desk = (x) => [
  [
    "Interest restriction",
    `Under a model tax code, deductible net interest is capped at the greater of £3m or 30% of £${12 + x}m adjusted earnings. Interest expense is £9m and interest income is £1m. What extra tax in £m arises at 25% compared with deducting all net interest?`,
    (8 - 0.3 * (12 + x)) * 0.25,
    `Net interest is £8m. The earnings-based ceiling exceeds £3m. Tax the amount denied. (8 − 0.3 × ${12 + x}) × 0.25`,
    [(9 - 0.3 * (12 + x)) * 0.25, 1.25, 8 - 0.3 * (12 + x)],
  ],
  [
    "Foreign tax credit",
    `A company earns £${60 + x}k at home and £${20 + x}k abroad before tax. Home tax is 20% on both profits. Foreign tax of £7k is creditable up to the home tax on foreign profit. With no refunds, what is the combined tax paid in £k?`,
    19 + 0.2 * x,
    `The £7k foreign levy exceeds the available credit, so home tax on overseas income falls to zero. The foreign levy is still paid. ${60 + x} × 0.2 + 7`,
    [0.2 * (80 + 2 * x), 0.2 * (80 + 2 * x) + 7, 0.2 * (80 + 2 * x) - 7],
  ],
  [
    "Tax shield timing",
    `Equipment costing £${50 + x}k can be deducted either immediately or in two equal amounts at the ends of years one and two. Assume taxable profits always cover the deductions and tax is paid when deductions arise. At 20% tax and 8% discount, what is the present advantage of immediate deduction in £k?`,
    0.1 * (50 + x) * (2 - 1 / 1.08 - 1 / 1.08 ** 2),
    `An immediate deduction saves 20% of cost today. Splitting it saves 10% at each future date. ${50 + x} × (0.2 − 0.1/1.08 − 0.1/1.08²)`,
    [
      0.2 * (50 + x) * (1 - 1 / 1.08),
      0.2 * (50 + x) * (1 - 1 / 1.08 ** 2),
      0.2 * (50 + x) * (1 - 1 / 1.16),
    ],
  ],
  [
    "Disposal and allowances",
    `A machine originally cost £100k. Prior tax allowances total £${40 + x}k. It sells for £85k with £4k disposal costs. In this model, net proceeds above the remaining tax basis are taxed at 25%, with sale tax paid immediately. How much cash remains in £k?`,
    81 - (21 + x) / 4,
    `Net proceeds are £81k. Deduct the remaining basis to find the taxable amount, then subtract the tax from proceeds. 81 − 0.25 × (81 − (100 − ${40 + x}))`,
    [81, 81 * 0.75, 81 - (25 + x) * 0.25],
  ],
];

const desks: Record<string, Desk[]> = {
  banking: [valuation, credit, deals, equity, bonds],
  "corporate-banking": [credit, bonds, capital, accounts],
  "corporate-finance": [valuation, credit, deals, accounts, equity],
  markets: [trading, bonds, portfolio, capital],
  quant: [trading, portfolio, capital, bonds],
  research: [valuation, accounts, equity, portfolio],
  asset: [portfolio, trading, bonds, valuation, capital],
  private: [valuation, deals, credit, equity, accounts],
  wealth: [portfolio, bonds, trading, life],
  consulting: [operations, valuation, deals, accounts],
  "tech-consulting": [operations, valuation, accounts, assurance],
  accounting: [accounts, tax, assurance, taxPlanning, credit],
  audit: [assurance, accounts, tax, credit, deals],
  tax: [tax, taxPlanning, accounts, assurance],
  deals: [deals, accounts, valuation, credit],
  actuarial: [pricing, life, capital, reserves, layers],
  insurance: [pricing, layers, reserves, capital],
  risk: [capital, credit, trading, portfolio],
  pensions: [life, portfolio, capital, bonds],
  "life-actuarial": [life, pricing, capital, portfolio],
  "gi-pricing": [pricing, layers, reserves, capital],
  "gi-reserving": [reserves, layers, pricing, capital],
  "specialty-insurance": [layers, pricing, capital, reserves],
  reinsurance: [layers, capital, reserves, pricing],
  "health-actuarial": [pricing, reserves, layers, capital],
  "capital-actuarial": [capital, layers, portfolio, reserves],
  "ma-advisory": [deals, valuation, equity, accounts],
  ecm: [equity, valuation, deals, portfolio],
  dcm: [bonds, credit, capital, portfolio],
  "project-finance": [credit, bonds, valuation, capital],
  venture: [equity, valuation, operations, deals],
};

export function financeFinals(id: string, r: Random): Calculation[] {
  if (!Object.hasOwn(desks, id)) return [];
  return desks[id].flatMap((desk) => desk(r(4, 9)));
}
