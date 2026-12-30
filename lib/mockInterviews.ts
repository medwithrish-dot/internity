// Original practice material. Numbers and assumptions are deliberately fictional.
export type MockPrompt = {
  topic?: string;
  kind: string;
  prompt: string;
  followUp: string;
  criteria: string[];
};

type Case = [
  task: string,
  question: string,
  reference: string,
  followUp: string,
];
type Role = {
  name: string;
  audience: string;
  duties: string[];
  technical: (n: number) => Case[];
};

const roles: Record<string, Role> = {
  law: {
    name: "commercial law",
    audience: "the supervising solicitor",
    duties: [
      "a vacation scheme client briefing",
      "a trainee handover between seats",
      "a chronology for a commercial dispute",
      "a signing checklist for a share purchase",
      "a comparison of two supplier agreements",
    ],
    technical: (n) => [
      [
        "a liability cap comparison",
        `Two draft contracts cap liability at either £${n + 35}k or twice the annual fee of £${n + 20}k. For a claim covered by either cap, which draft allows the larger maximum payment and by how much?`,
        `Twice the fee is £${2 * (n + 20)}k. The second cap is £${n + 5}k higher.`,
        "What would you ask the supervisor to check before reporting this figure to the client?",
      ],
      [
        "a disclosure timetable",
        `A review team has ${n * 60 + 120} documents. Two trainees each review 30 different documents per hour. If they work in parallel at that pace, how many hours should you reserve before quality checks?`,
        `Together they review 60 documents per hour. Allow ${n + 2} hours before checks.`,
        "How would you revise the plan if some records needed specialist review?",
      ],
      [
        "a purchase price retention",
        `A draft sale agreement holds back 10% of a £${n + 7}m price at completion. The buyer pays the balance immediately. How much goes to the seller on completion, ignoring other adjustments?`,
        `The immediate payment is 90% of £${n + 7}m, or £${((n + 7) * 9) / 10}m.`,
        "Which release conditions would you check in the draft before describing the remaining payment?",
      ],
      [
        "a matter budget update",
        `A client has agreed a fee cap of £${(n + 10) * 200}. The team has recorded ${n + 2} hours at £200 per hour plus a fixed £400 review fee. If the fee counts towards the cap, how many pounds remain before a further £${n * 10} filing charge within the cap, and how much after it?`,
        `Subtract the time cost and £400 fee to leave £1,200. After the filing charge, £${1200 - n * 10} remains.`,
        "How would you flag a likely budget overrun to the matter lead?",
      ],
      [
        "a service credit schedule",
        `A draft supplier agreement offers £100 per hour of downtime after the first 2 hours, subject to a £${n * 100 + 150} maximum. This month there were ${n + 4} hours of downtime. What credit would this wording give?`,
        `The uncapped amount is £${(n + 2) * 100}. Apply the lower cap to give £${n * 100 + 150}.`,
        "What would you clarify about planned maintenance before finalising the wording?",
      ],
    ],
  },
  engineering: {
    name: "engineering",
    audience: "the project engineer",
    duties: [
      "a prototype design review",
      "a manufacturing placement handover",
      "a graduate rotation through a site team",
      "a materials trial report",
      "a drawing revision for a supplier",
    ],
    technical: (n) => [
      [
        "a production trial",
        `A test line produces ${n + 24} parts per hour for 8 hours. Quality checks reject 4 parts. How many acceptable parts did the trial produce?`,
        `Multiply the hourly output by 8 and subtract four rejects to get ${8 * (n + 24) - 4} acceptable parts.`,
        "Which measurement would help distinguish a machine fault from a materials problem?",
      ],
      [
        "a dimensional inspection",
        `A prototype drawing specifies ${n + 20}.00 mm with a tolerance of ±0.15 mm. An instrument reads ${n + 20}.19 mm. How far does this reading sit beyond the upper limit?`,
        `The upper limit is ${n + 20}.15 mm. The difference is 0.04 mm.`,
        "How would you account for measurement uncertainty before reporting a defect?",
      ],
      [
        "a laboratory energy estimate",
        `A test rig draws a steady ${n + 2} kW for 90 minutes. How many kilowatt-hours does the test consume?`,
        `Convert 90 minutes to 1.5 hours and multiply by the power to obtain ${(n + 2) * 1.5} kWh.`,
        "How would you check the estimate if power varied during the test?",
      ],
      [
        "a process flow check",
        `A test tank starts with ${n + 10} litres. The measured inflow is ${n + 4} litres per minute and the outflow is ${n} litres per minute. With ample capacity and no other losses, how much is in the tank after 5 minutes?`,
        `Net flow is 4 litres per minute. Add 20 litres to the opening volume to get ${n + 30} litres.`,
        "If the measured volume is lower, what would you check first?",
      ],
      [
        "a lightweight design comparison",
        `A bracket originally weighed 200 g. A revised prototype weighs ${200 - n * 2} g. What percentage of the original mass has been removed?`,
        `Divide the ${n * 2} g reduction by 200 g and multiply by 100 to get ${n}%.`,
        "What other evidence would you request before recommending the redesign?",
      ],
    ],
  },
  banking: {
    name: "investment banking",
    audience: "the deal team",
    duties: [
      "a buyer shortlist",
      "an IPO timetable",
      "a merger model",
      "a rights issue",
      "a transaction announcement",
    ],
    technical: (n) => [
      [
        "a takeover valuation",
        `The buyer offers £${n + 35}m for all the shares. Borrowings are £18m and cash is £6m. What enterprise value does that imply if there are no other adjustments?`,
        `Add £12m of net debt to equity value to get £${n + 47}m.`,
        "How would restricted cash affect your bridge?",
      ],
      [
        "a comparable companies analysis",
        `A peer trades at 8 times EBITDA. If your client earns £${n + 4}m EBITDA, what enterprise value does that suggest?`,
        `Multiply £${n + 4}m by 8 to get £${8 * (n + 4)}m before any equity bridge.`,
        "What would make the peer a poor comparison?",
      ],
      [
        "a cash flow valuation",
        `An asset pays only £${11 * n}m one year from now. At a 10% annual discount rate, what is it worth today?`,
        `Divide by 1.10 to get £${n * 10}m today.`,
        "Why might a buyer demand a higher discount rate?",
      ],
      [
        "a share placement",
        `A company sells ${n + 2} million new shares at £5 each. Fees are 2% of gross proceeds. What does the company receive?`,
        `Deduct 2% of £${5 * (n + 2)}m to get £${(4.9 * (n + 2)).toFixed(1)}m.`,
        "How does an existing shareholder who sits this out get diluted?",
      ],
      [
        "a bid premium analysis",
        `An unaffected share price of 200p rises to a bid price of ${220 + n * 2}p. What percentage premium is offered?`,
        `Divide the ${20 + 2 * n}p uplift by 200p to get ${10 + n}%.`,
        "What if the market already expected a bid?",
      ],
    ],
  },
  markets: {
    name: "sales and trading",
    audience: "the trading desk",
    duties: [
      "a client market update",
      "an auction briefing",
      "an inventory review",
      "a hedging proposal",
      "an order execution report",
    ],
    technical: (n) => [
      [
        "a two-way quote",
        `A security is quoted 100p bid and ${100 + n}p offer. A client buys 1,000 units and immediately sells them at these prices. What is the cost before fees?`,
        `Cross the spread once on the round trip. ${n}p × 1,000 is £${10 * n}.`,
        "What if the quote is only good for 300 units?",
      ],
      [
        "a bond sensitivity report",
        `A position loses £${n + 5} for each basis point yield increase. What is the estimated impact of a 15 bp rise using linear sensitivity?`,
        `Multiply by 15 to estimate a loss of £${15 * (n + 5)}.`,
        "Why could a much larger move invalidate the estimate?",
      ],
      [
        "a currency conversion",
        `A business sells £${n}m at 1.25 US dollars per pound. How many dollars should it receive before costs?`,
        `Multiply sterling by 1.25 to get $${(n * 1.25).toFixed(2)}m.`,
        "Which side gains from a higher quoted exchange rate?",
      ],
      [
        "a futures position",
        `A desk is long ${n + 2} contracts worth £10 per index point. The index drops 6 points. What is the profit or loss?`,
        `Each contract loses £60, for a total loss of £${(n + 2) * 60}.`,
        "How might daily margin payments affect liquidity?",
      ],
      [
        "an execution quality review",
        `A buy order fills 100 shares at £${n + 5} and 300 at £${n + 9}. What was its volume-weighted execution price?`,
        `The higher price gets three quarters of the weight. The result is £${n + 8} per share.`,
        "Which benchmark could you use to evaluate this execution?",
      ],
    ],
  },
  quant: {
    name: "quantitative trading",
    audience: "the research desk",
    duties: [
      "a factor backtest",
      "a model validation meeting",
      "a market data pipeline",
      "a simulation study",
      "a signal decay analysis",
    ],
    technical: (n) => [
      [
        "an expected payoff estimate",
        `A signal gains £${n + 8} with probability 25% and loses £4 otherwise. What is its expected net payoff before fees?`,
        `One quarter of £${n + 8} less £3 gives ${n < 4 ? "−" : ""}£${(Math.abs(n - 4) / 4).toFixed(2)}.`,
        "How large a fee could this signal absorb?",
      ],
      [
        "a sampling error check",
        `Independent observations have standard deviation ${n + 5}. What is the standard error of their mean for 100 observations?`,
        `Divide the standard deviation by the square root of 100 to get ${((n + 5) / 10).toFixed(1)}.`,
        "What would positive serial correlation imply?",
      ],
      [
        "a probability model",
        `Two independent alerts each fire with probability ${n + 20}%. What is the probability that both fire?`,
        `Multiply the two probabilities. The answer is ${((n + 20) ** 2 / 100).toFixed(2)}%.`,
        "What shared input might break independence?",
      ],
      [
        "a signal cost model",
        `A strategy earns ${n + 3} bp gross per round trip and pays 2 bp on each leg. What is the net return in basis points per round trip?`,
        `Subtract 4 bp of costs to leave ${n - 1} bp.`,
        "How would you account for market impact?",
      ],
      [
        "a regression forecast",
        `A linear model predicts y = 3 + 0.5x. What is the residual if x = ${n * 2} and observed y = 15?`,
        `Actual less fitted gives 15 − ${n + 3} = ${12 - n}.`,
        "Which pattern in residuals would worry you?",
      ],
    ],
  },
  asset: {
    name: "asset management",
    audience: "the portfolio manager",
    duties: [
      "a fund factsheet",
      "a manager selection review",
      "a client mandate",
      "a stewardship meeting",
      "an asset allocation proposal",
    ],
    technical: (n) => [
      [
        "a portfolio return review",
        `A portfolio starts 60% in equities returning ${n}% and 40% in cash returning 2%. What is the period return before costs?`,
        `Weight the two returns to get ${(0.6 * n + 0.8).toFixed(1)}%.`,
        "Why could an investor's own return differ?",
      ],
      [
        "a benchmark comparison",
        `A fund returns ${n}% while its benchmark returns 8%. What is the arithmetic active return in percentage points?`,
        `Subtract 8% to get ${n - 8} percentage ${Math.abs(n - 8) === 1 ? "point" : "points"}.`,
        "How would you distinguish stock selection from sector allocation?",
      ],
      [
        "a rebalance proposal",
        `Equities now represent ${50 + n}% of a £20m balanced fund. Its target is 50%. What equity trade restores it before costs?`,
        `Sell the ${n} percentage point overweight, equal to £${(n / 5).toFixed(1)}m.`,
        "When might a tolerance band be preferable?",
      ],
      [
        "a fund fee calculation",
        `A fee of 50 basis points applies to a constant £${n + 2}m for a year. What is the charge?`,
        `50 basis points means 0.5%. The charge is £${(n + 2) * 5000}.`,
        "How would a mid-year redemption change your estimate?",
      ],
      [
        "a unit valuation",
        `Assets are £${n + 25}m and liabilities £5m. There are 10 million fund units. What is net asset value per unit?`,
        `Divide £${n + 20}m by 10 million units to get £${((n + 20) / 10).toFixed(2)}.`,
        "How would illiquid holdings affect confidence in this number?",
      ],
    ],
  },
  private: {
    name: "private equity",
    audience: "the investment committee",
    duties: [
      "a management presentation",
      "a portfolio company review",
      "an acquisition thesis",
      "a diligence plan",
      "an exit strategy",
    ],
    technical: (n) => [
      [
        "a buyout funding plan",
        `Buying a debt-free company costs £${n + 60}m plus £3m fees. New debt provides £40m. How much sponsor equity is needed with no other sources?`,
        `Subtract new debt from uses of £${n + 63}m to get £${n + 23}m.`,
        "What might require a larger equity cheque?",
      ],
      [
        "a sponsor return estimate",
        `An investor puts in £10m and gets back £${n + 15}m at exit with no other cash flows. What multiple of capital is this?`,
        `Divide proceeds by invested equity to get ${((n + 15) / 10).toFixed(1)} times.`,
        "What extra information do you need for an annualised return?",
      ],
      [
        "a debt capacity review",
        `A lender caps net debt at 4 times EBITDA. The business earns £${n + 5}m EBITDA and has £20m net debt. How much headroom remains?`,
        `The cap is £${4 * (n + 5)}m. That leaves £${4 * n}m of headroom.`,
        "Which EBITDA adjustments would you challenge?",
      ],
      [
        "a value creation plan",
        `Revenue is £100m. Operating margin rises from 10% to ${n + 10}% with flat sales. How much extra annual operating profit results?`,
        `The ${n}-point margin improvement adds £${n}m of operating profit.`,
        "What could prevent cash flow from improving by as much?",
      ],
      [
        "an exit valuation",
        `The exit multiple is 7 times EBITDA of £${n + 6}m. Net debt is £15m. What would equity holders receive before exit fees?`,
        `Enterprise value is £${7 * (n + 6)}m. Deduct debt to leave £${7 * (n + 6) - 15}m.`,
        "How sensitive is equity value to one turn of the multiple?",
      ],
    ],
  },
  accounting: {
    name: "accounting and audit",
    audience: "the audit manager",
    duties: [
      "a month-end close",
      "a controls walkthrough",
      "a stock count",
      "a revenue cut-off test",
      "a client audit meeting",
    ],
    technical: (n) => [
      [
        "a depreciation schedule",
        `A machine costs £${5 * n + 10},000 and its residual value is £10,000. It lasts five years. What is annual straight-line depreciation?`,
        `Spread £${5 * n},000 over five years to expense £${n},000 each year.`,
        "How would a revised useful life affect future charges?",
      ],
      [
        "an accrual review",
        `A company has consumed £${n + 3},000 of electricity this year but expensed and paid just £3,000. What year-end adjustment remains?`,
        `Debit the expense and credit an accrued liability of £${n},000.`,
        "What evidence could substantiate the estimate?",
      ],
      [
        "a cash reconciliation",
        `Cash opened at £30,000. Receipts were £${n + 7},000 and payments were £19,000. What closing cash balance do you expect?`,
        `Add receipts and subtract payments to reach £${n + 18},000.`,
        "How would you investigate a difference against the bank statement?",
      ],
      [
        "a prepaid expense review",
        `A business pays £${12 * n},000 upfront for 12 equal months of service. After three months, how much is prepaid?`,
        `Nine months remain, leaving £${9 * n},000 as a prepayment.`,
        "How would you verify when the service began?",
      ],
      [
        "a gross margin analysis",
        `Sales are £200,000 and cost of sales is £${160 - n * 2},000. What is the gross profit margin?`,
        `Divide £${40 + 2 * n},000 by sales to get ${20 + n}%.`,
        "What inventory error might overstate this margin?",
      ],
    ],
  },
  risk: {
    name: "risk management",
    audience: "the risk committee",
    duties: [
      "a lending policy review",
      "a stress scenario",
      "an incident debrief",
      "a risk appetite statement",
      "a model limitation report",
    ],
    technical: (n) => [
      [
        "a credit loss estimate",
        `Exposure is £${n}m, default probability 2% and loss given default 50%. What one-year expected loss does the simple model give?`,
        `Multiply exposure by both rates. 1% of £${n}m is £${n * 10000}.`,
        "Why might loss severity rise when defaults are high?",
      ],
      [
        "a concentration check",
        `A £100m loan book has £${20 + n}m in a sector capped at 20%. What is the excess at the current book size?`,
        `Compare the balance with £20m. The excess is £${n}m.`,
        "Why might selling only those loans fail to restore compliance?",
      ],
      [
        "a liquidity assessment",
        `Available cash is £${5 * (n + 3)}m. Net outflows run at £5m per day. How long before the firm exhausts cash under this steady scenario?`,
        `Cash divided by daily burn gives ${n + 3} days.`,
        "What would you stress first?",
      ],
      [
        "a stress loss report",
        `A £40m position loses ${n}% under a stress test. A hedge offsets a quarter of this loss. What is the remaining loss?`,
        `Retain 75% of the initial loss, leaving £${(0.3 * n).toFixed(1)}m.`,
        "How could a hedge fail under stress?",
      ],
      [
        "a loss threshold review",
        `A risk limit allows losses of £50,000. The desk has lost £${30 + n},000. How much of the limit is used?`,
        `Divide the loss by the limit. Usage is ${60 + 2 * n}%.`,
        "When should you escalate before a breach?",
      ],
    ],
  },
  insurance: {
    name: "actuarial and insurance",
    audience: "the underwriting team",
    duties: [
      "a renewal proposal",
      "a catastrophe scenario",
      "an underwriting review",
      "a policy lapse report",
      "a product pricing review",
    ],
    technical: (n) => [
      [
        "a claims cost projection",
        `A portfolio has 1,000 policies. Annual frequency is ${n} ${n === 1 ? "claim" : "claims"} per 100 policies and mean cost is £800. What is the total expected claim cost?`,
        `Expected volume is ${10 * n} claims at £800 each, or £${8000 * n}.`,
        "What if higher-frequency customers have lower severity?",
      ],
      [
        "a combined ratio review",
        `Earned premium is £100m, incurred losses are £${65 + n}m and expenses £20m. Using earned premium for both ratios, what is the combined ratio?`,
        `Losses plus expenses divided by premium give ${85 + n}%.`,
        "What does that imply for underwriting profit before investment income?",
      ],
      [
        "a reserve calculation",
        `The best estimate of undiscounted ultimate claims is £${n + 18}m. Payments total £15m. What remains outstanding before expenses?`,
        `Deduct paid claims to obtain £${n + 3}m outstanding.`,
        "Why could late reporting change the estimate?",
      ],
      [
        "a reinsurance analysis",
        `A treaty covers the first £10m of losses above £5m per event. A single event costs £${n + 5}m. What does the reinsurer pay?`,
        `Apply the excess then cap recovery at £10m. Recovery is £${Math.min(n, 10)}m.`,
        "What remains with the insurer?",
      ],
      [
        "a policy retention study",
        `Of 500 expiring policies, ${400 + n * 5} renew. What is the renewal rate?`,
        `Divide renewals by 500 to get ${80 + n}%.`,
        "How could higher retention coincide with lower profitability?",
      ],
    ],
  },
  research: {
    name: "equity research",
    audience: "the research analyst",
    duties: [
      "a sector outlook",
      "an earnings call briefing",
      "a competitor comparison",
      "a research note",
      "a revenue sensitivity table",
    ],
    technical: (n) => [
      [
        "an earnings multiple",
        `Shares trade at £${n + 4} and earnings per share are £0.50. What is the price-to-earnings multiple?`,
        `Divide price by EPS to get ${2 * (n + 4)} times earnings.`,
        "How could an exceptional gain distort the comparison?",
      ],
      [
        "a forecast revision",
        `Revenue guidance rises from £200m to £${200 + 2 * n}m. What is the percentage increase?`,
        `Divide the £${2 * n}m uplift by £200m to get ${n}%.`,
        "Which cost assumption would you revisit first?",
      ],
      [
        "a dividend yield comparison",
        `The annual dividend is ${n + 5}p on a 500p share. What is the annual yield at that price?`,
        `Divide dividend by share price to get ${((n + 5) / 5).toFixed(1)}%.`,
        "Why might a high yield signal distress?",
      ],
      [
        "a target price review",
        `A stock trades at £10 and a one-year target is £${(10 + n / 10).toFixed(2)}. What is the implied upside excluding dividends?`,
        `The price gap divided by £10 gives ${n}%.`,
        "Which catalyst could close the gap?",
      ],
      [
        "an earnings surprise note",
        `Consensus EPS was 50p. Reported EPS is ${50 - n}p. By what percentage did earnings miss consensus?`,
        `Divide the ${n}p shortfall by 50p to obtain ${n * 2}%.`,
        "Why could the share price still rise?",
      ],
    ],
  },
  wealth: {
    name: "wealth management",
    audience: "the client adviser",
    duties: [
      "a client discovery meeting",
      "a retirement illustration",
      "a cash reserve review",
      "a risk tolerance questionnaire",
      "a family investment update",
    ],
    technical: (n) => [
      [
        "a client cash flow plan",
        `A household spends £${n + 10}00 a month. How much would cover six months at that rate?`,
        `Multiply monthly outgoings by six to get £${600 * (n + 10)}.`,
        "When could that reserve be insufficient?",
      ],
      [
        "a savings projection",
        `A client starts with £${n},000 and adds £250 each month for a year. Ignoring returns and fees, what is the balance?`,
        `Annual contributions are £3,000, taking the total to £${n + 3},000.`,
        "How would irregular contributions change a return projection?",
      ],
      [
        "an annual charge illustration",
        `A portfolio of £${n * 10},000 is charged 0.75% on its starting value. What is the annual cost?`,
        `Multiply by 0.0075 to get £${n * 75}.`,
        "What other costs might the client need explained?",
      ],
      [
        "a drawdown illustration",
        `A portfolio worth £${n + 20}0,000 pays out 4% of its starting value annually. What is the first payment?`,
        `Multiply the start value by 4% to get £${(n + 20) * 400}.`,
        "Why does this calculation alone say little about sustainability?",
      ],
      [
        "a purchasing power estimate",
        `A basket costs £1,000 today and inflation over the next year is ${n}%. What would the basket cost next year?`,
        `Add £${n * 10} to today's price for a total of £${1000 + n * 10}.`,
        "Why might this differ from the household's actual experience?",
      ],
    ],
  },
  software: {
    name: "software development",
    audience: "the engineering lead",
    duties: [
      "a pull request review",
      "an API migration",
      "a regression investigation",
      "a feature rollout",
      "a database change",
    ],
    technical: (n) => [
      [
        "a performance investigation",
        `An endpoint takes ${n + 6}00 ms. A change removes 25% of that time. What latency do you expect?`,
        `Keep 75% of the old latency. That is ${75 * (n + 6)} ms.`,
        "How would you check tail latency after rollout?",
      ],
      [
        "a batching change",
        `An API accepts 50 records per call. How many calls are needed for ${50 * n + 12} records with no failures?`,
        `Round up to ${n + 1} batches because the final 12 records still need a request.`,
        "How would you handle a retry without creating duplicates?",
      ],
      [
        "a cache rollout",
        `There are ${n * 1000} reads per minute. If the cache hit rate is 85% and every miss reaches the database, how many database reads remain?`,
        `15% miss the cache. That leaves ${n * 150} reads per minute.`,
        "What stale-data failure would you test?",
      ],
      [
        "a worker queue",
        `A queue receives ${50 + n} jobs per second and processes 50. Starting empty, how many wait after one minute at steady rates?`,
        `The backlog grows by ${n} per second to ${n * 60} jobs.`,
        "What would stop you from simply adding workers?",
      ],
      [
        "a test suite redesign",
        `A test suite takes ${n * 8} minutes on one worker. With four workers, perfect balancing and no overhead, what is the new run time?`,
        `Divide by four to obtain ${2 * n} minutes.`,
        "What are two reasons real runs might be slower?",
      ],
    ],
  },
  data: {
    name: "data analytics",
    audience: "the analytics lead",
    duties: [
      "a dashboard redesign",
      "a survey analysis",
      "a retention report",
      "a tracking change",
      "a data quality audit",
    ],
    technical: (n) => [
      [
        "a conversion analysis",
        `Out of 2,000 distinct visits, ${20 * n} convert. What is the visit conversion rate?`,
        `Divide conversions by visits for ${n}%.`,
        "What changes if one customer visits several times?",
      ],
      [
        "a funnel audit",
        `Of 500 people who start checkout, ${500 - 5 * n} finish. What share drops out?`,
        `The loss is ${5 * n} people, or ${n}% of starters.`,
        "How would you check for missing tracking events?",
      ],
      [
        "a cohort comparison",
        `Retention rises from 40% to ${40 + n}%. What is the change in points and relative terms?`,
        `The increase is ${n} percentage ${n === 1 ? "point" : "points"}, or ${n * 2.5}% relative to 40%.`,
        "What cohort mix change could explain the gain?",
      ],
      [
        "a join quality check",
        `Each of ${n * 100} customers has three purchases. How many rows does an inner join on unique customer ID produce against the purchase table?`,
        `Three rows per customer produce ${n * 300} joined rows.`,
        "How would you prevent double-counting a customer-level balance?",
      ],
      [
        "a weighted average",
        `One team handles 100 cases with mean duration ${n + 6} minutes. Another handles 300 with mean duration 6 minutes. What is the pooled mean?`,
        `Weight the first mean by one quarter to get ${6 + n / 4} minutes overall.`,
        "How might extreme cases affect this metric?",
      ],
    ],
  },
  ai: {
    name: "machine learning",
    audience: "the modelling team",
    duties: [
      "an offline model evaluation",
      "a labelling guide",
      "a feature selection review",
      "a model rollout",
      "a training data audit",
    ],
    technical: (n) => [
      [
        "a classifier precision review",
        `The model flags 100 items and ${n} are false positives. What is precision?`,
        `Of 100 predicted positives, ${100 - n} are correct. Precision is ${100 - n}%.`,
        "What else do you need to calculate recall?",
      ],
      [
        "a model recall estimate",
        `There are 200 actual positives and the model misses ${2 * n}. What share of positives does it find?`,
        `Divide ${200 - 2 * n} true positives by 200 to obtain ${100 - n}% recall.`,
        "How might lowering the threshold affect false positives?",
      ],
      [
        "a baseline comparison",
        `Only ${n}% of records are positive. What accuracy would a model that always predicts negative achieve?`,
        `It gets the negative class right, for ${100 - n}% accuracy despite zero positive recall.`,
        "Which evaluation would better reflect missed positives?",
      ],
      [
        "an inference budget",
        `A model costs £0.02 per 1,000 requests. What is the variable cost of ${n} million requests at a flat rate?`,
        `There are ${n * 1000} units of 1,000, costing £${20 * n}.`,
        "What would you measure before changing to a cheaper model?",
      ],
      [
        "a calibration review",
        `A model assigns probability 0.60 to each of 100 cases. Only ${60 - n} are positive. What is the calibration gap in this group?`,
        `Predicted frequency is higher than observed by ${n} percentage ${n === 1 ? "point" : "points"}.`,
        "How would you test whether this finding generalises?",
      ],
    ],
  },
  product: {
    name: "product management",
    audience: "the product lead",
    duties: [
      "a user discovery plan",
      "a roadmap review",
      "a pricing experiment",
      "a customer escalation",
      "a feature launch",
    ],
    technical: (n) => [
      [
        "an activation experiment",
        `In equal groups of 1,000 signups, ${200 + 10 * n} activate with a new flow and 200 with the old one. What is the absolute lift?`,
        `The difference is ${10 * n} activations per thousand, or ${n} percentage ${n === 1 ? "point" : "points"}.`,
        "What evidence would you want before general rollout?",
      ],
      [
        "a subscription review",
        `The month starts with 1,000 subscribers. ${10 * n} leave and 80 join. What is gross churn using the opening base?`,
        `Divide departures by 1,000, ignoring new customers, for ${n}%.`,
        "Why inspect churn by acquisition channel?",
      ],
      [
        "a feature prioritisation exercise",
        `Feature A would save ${n * 100} users five minutes each per week. Feature B saves 200 users 20 minutes each. Which saves more time?`,
        `Compare ${n * 500} with 4,000 minutes per week. ${n === 8 ? "They tie." : n > 8 ? "A saves more." : "B saves more."}`,
        "What if the cheaper feature serves a much smaller but underserved group?",
      ],
      [
        "an acquisition plan",
        `A campaign costs £${n * 5},000 and brings 250 new paying users. What is cost per acquisition?`,
        `Divide spend by new paying customers to get £${20 * n} each.`,
        "How could you check whether the users were incremental?",
      ],
      [
        "a support cost estimate",
        `A release reduces weekly support requests by ${n * 10}. Each takes 12 minutes. What capacity is released per week?`,
        `Multiply by 12 minutes and divide by 60 to get ${n * 2} hours.`,
        "Which outcome would reveal if users simply stopped reporting problems?",
      ],
    ],
  },
  security: {
    name: "cybersecurity",
    audience: "the security operations team",
    duties: [
      "an access review",
      "an incident communication plan",
      "a service recovery drill",
      "a data retention policy",
      "a device compliance report",
    ],
    technical: (n) => [
      [
        "a device update review",
        `Of 1,000 managed devices, ${10 * n} have not received a required update. What percentage is up to date?`,
        `Subtract the ${n}% still pending for ${100 - n}% coverage.`,
        "What information would help prioritise follow-up with device owners?",
      ],
      [
        "an access approval check",
        `A review covers 200 accounts and ${2 * n} lack a current owner. What share needs investigation?`,
        `The unassigned share is ${n}%.`,
        "How would you safely resolve ownership before changing access?",
      ],
      [
        "a recovery exercise",
        `The recovery target is 60 minutes. Restoring a test service takes ${60 + n} minutes. How far outside target is the result?`,
        `The exercise exceeded its target by ${n} ${n === 1 ? "minute" : "minutes"}.`,
        "Why review the age of restored data separately?",
      ],
      [
        "an alert triage report",
        `Analysts investigate 100 alerts and confirm ${n} incidents, one per alert. What share were confirmed?`,
        `Of the alerts reviewed, ${n}% were confirmed incidents.`,
        "Why does that ratio tell you little about incidents the system missed?",
      ],
      [
        "a training coverage check",
        `There are 500 staff in scope and ${500 - n * 5} completed a privacy refresher. What share is outstanding?`,
        `There are ${n * 5} people outstanding, or ${n}%.`,
        "How could you measure practical understanding beyond attendance?",
      ],
    ],
  },
  cloud: {
    name: "cloud infrastructure",
    audience: "the reliability team",
    duties: [
      "a service migration",
      "a capacity review",
      "a release rollback plan",
      "a storage lifecycle policy",
      "a reliability incident review",
    ],
    technical: (n) => [
      [
        "a compute budget",
        `A service runs ${n + 2} instances at £0.25 per instance-hour for 24 hours. What is the compute bill before discounts?`,
        `Each instance costs £6 daily, giving £${6 * (n + 2)}.`,
        "Which other cost categories might change the decision?",
      ],
      [
        "an availability review",
        `A 30-day month has 43,200 minutes. Availability must be 99.9%. After ${n * 2} minutes down, how much downtime budget remains?`,
        `Deduct downtime from 43.2 minutes to leave ${(43.2 - 2 * n).toFixed(1)} minutes.`,
        "How would you account for partial outages?",
      ],
      [
        "a storage plan",
        `The service adds ${n * 10} GB per day. Assuming no compression or deletion, how much is added in 30 days across three total copies?`,
        `Multiply by 30 days and three copies for ${900 * n} GB.`,
        "What else should a recovery plan include besides replicas?",
      ],
      [
        "a scaling decision",
        `One worker handles 100 requests per second. At ${n * 100 + 50} requests per second, how many whole workers are needed to handle the load with one worker offline?`,
        `Round up to ${n + 1} active workers and add one spare. Total ${n + 2}.`,
        "What if all workers share the same database bottleneck?",
      ],
      [
        "a transfer cost estimate",
        `The first 100 GB are free, then egress costs £0.05 per GB. What is the charge for ${100 + 20 * n} GB?`,
        `Bill ${20 * n} GB at the marginal rate to get £${n}.`,
        "How would you validate a proposed cost saving without compromising reliability?",
      ],
    ],
  },
};
// Every family has ten distinct asks. Pair them with ten role-specific duties
// in a different order, covering the Cartesian product over one hundred sets.
const motivations = [
  [
    "Which part of this work would you find most satisfying?",
    "What have you already done to test that interest?",
  ],
  [
    "Where could you contribute in your first fortnight?",
    "Which decision would you still want a colleague to check?",
  ],
  [
    "What makes this work worth choosing over a neighbouring career path?",
    "Which part of that other path might you miss?",
  ],
  [
    "Which skill from outside the industry would be most useful here?",
    "Where might that skill fall short?",
  ],
  [
    "What would you want to learn by watching a senior colleague?",
    "How would you apply it independently the next time?",
  ],
  [
    "What would make a piece of work useful rather than merely accurate?",
    "How would you find out whether it helped?",
  ],
  [
    "Which aspect would stretch you most at first?",
    "How would you practise before taking it on?",
  ],
  [
    "Which personal experience best prepared you for this task?",
    "What would you do differently in a professional setting?",
  ],
  [
    "Which part of this job do applicants tend to underestimate?",
    "What convinced you of that?",
  ],
  [
    "What would you ask the team before starting?",
    "How would two different answers change your plan?",
  ],
];
const examples = [
  [
    "changed your mind after seeing new evidence",
    "Which piece of evidence actually moved you?",
  ],
  [
    "explained a difficult idea to someone unfamiliar with it",
    "How did you check what they understood?",
  ],
  [
    "caught an error that others missed",
    "What changed afterwards to prevent a repeat?",
  ],
  [
    "delivered something useful despite missing information",
    "What uncertainty did you leave unresolved?",
  ],
  [
    "challenged a group decision without damaging the relationship",
    "What would a teammate say about your approach?",
  ],
  [
    "chose between two urgent deadlines",
    "How did you tell someone their work would have to wait?",
  ],
  [
    "asked for help before a problem got worse",
    "What made you decide it was time to escalate?",
  ],
  [
    "learned a new tool under pressure",
    "How did you verify that you were using it correctly?",
  ],
  [
    "took responsibility for an outcome that disappointed someone",
    "What did you change on the next attempt?",
  ],
  [
    "improved a process that people were used to",
    "How did you know the improvement lasted?",
  ],
];
const situations = [
  [
    "A senior colleague wants to remove a caveat that could change the decision.",
    "How would you respond if they insisted?",
    "Kept material limitations visible and identified who should decide.",
  ],
  [
    "Two approved sources disagree on a figure that drives your conclusion.",
    "What would you share if the meeting started now?",
    "Checked definitions and timestamps before choosing a source.",
  ],
  [
    "A key contributor is unavailable and the deadline has moved forward.",
    "Which work would you protect even with half the time?",
    "Separated essential checks from work that could wait.",
  ],
  [
    "You realise a draft has been shared with the wrong internal team.",
    "What would you record once the immediate problem was contained?",
    "Limited exposure and followed the incident reporting route.",
  ],
  [
    "A peer asks to use an unverified shortcut to meet the deadline.",
    "How could you offer a quicker but reliable alternative?",
    "Named a test that could uncover a material error.",
  ],
  [
    "Your manager and the end user disagree about the intended outcome.",
    "What would you show them to confirm agreement?",
    "Clarified the decision owner and measurable acceptance criteria.",
  ],
  [
    "Halfway through, you discover another team has already done similar work.",
    "What would make their work unsuitable for reuse?",
    "Checked scope, reliability and permission before reusing work.",
  ],
  [
    "Ten minutes after sending your summary, you discover a material mistake.",
    "Who needs the correction first and why?",
    "Flagged the impact promptly and issued a traceable correction.",
  ],
  [
    "A new team member notices a risk nobody else has mentioned.",
    "What if the concern cannot be resolved today?",
    "Tested the concern on its merits and assigned follow-up.",
  ],
  [
    "A stakeholder asks for personal details that are unnecessary for the task.",
    "How would you keep the work moving?",
    "Proposed a privacy-preserving alternative and checked authority.",
  ],
];
const decisions = [
  [
    "The budget is cut by 20%. Which deliverable would you protect first?",
    "What cost would your choice shift elsewhere?",
    "Identified one expense to trim and one output to preserve.",
  ],
  [
    "An external supplier promises to halve turnaround time. Would you run a pilot?",
    "What would make you stop the trial?",
    "Compared the offer against a measured baseline and named a stopping rule.",
  ],
  [
    "A competitor offers a faster service at the same price. Should the team match it?",
    "Which customer group might disagree?",
    "Connected response time to customer value and cost.",
  ],
  [
    "The team can automate one repeated step. Which would you choose?",
    "What exception should still receive human review?",
    "Compared time saved against errors and implementation cost.",
  ],
  [
    "Demand doubles but headcount is fixed. How should the team allocate capacity?",
    "How would you spot unintended consequences?",
    "Estimated the bottleneck and defended a priority rule.",
  ],
  [
    "A supplier raises its annual fee by 15%. Would you renew?",
    "What switching cost could reverse your decision?",
    "Considered total cost, dependency and quality.",
  ],
  [
    "Two teams want the same specialist next week. How would you argue for a share of their time?",
    "What alternative could you offer?",
    "Compared the value at stake with the opportunity cost.",
  ],
  [
    "A client asks for a bespoke version at no additional charge. Should the team agree?",
    "What precedent could that set?",
    "Balanced relationship value against incremental effort and future demand.",
  ],
  [
    "Leadership wants a single metric to track performance. Which would you choose?",
    "How might the team improve the number while making the service worse?",
    "Defined a metric, its unit and a guardrail against gaming.",
  ],
  [
    "A new region wants to adopt the same process. What should be tested first?",
    "Which result would make you delay expansion?",
    "Distinguished reusable work from local assumptions and risks.",
  ],
];

export function interviewSet(
  role: string,
  set: number,
  company: string,
): MockPrompt[] {
  if (!Object.hasOwn(roles, role))
    throw new RangeError("Unknown interview role");
  if (!Number.isInteger(set) || set < 1 || set > 100)
    throw new RangeError("Choose an interview set from 1 to 100");
  const spec = roles[role];
  const employer = company.trim() || "the firm";
  const i = set - 1,
    row = Math.floor(i / 10),
    col = i % 10;
  // Five numerical cases, each with twenty input values in a coprime step order.
  const n = 1 + ((Math.floor(i / 5) * 7 + (i % 5) * 3) % 20);
  const bank = spec.technical(n);
  const tasks = [...bank.map((b) => b[0]), ...spec.duties];
  const [topic, question, reference, probe] = bank[i % 5];
  const [introTask, exampleTask, situationTask, commercialTask] = [
    1, 2, 3, 4,
  ].map((k) => tasks[(col + k) % 10]);
  const [intro, ask] = motivations[(row + 3 * col) % 10];
  const reasons = [
    [
      "Choose a recent decision by " +
        employer +
        ". What did it tell you about the kind of work you want to do?",
      "What would you ask the team to check your interpretation?",
    ],
    [
      "Which alternative career did you seriously consider before choosing this team at " +
        employer +
        "?",
      "Which part of this assignment would you miss on the other path?",
    ],
    [
      "What evidence about " +
        employer +
        " changed your mind after you started researching the role?",
      "What assumption about the work remains untested?",
    ],
    [
      "Which aspect of training at " +
        employer +
        " would help you tackle a gap you discovered in your own work?",
      "How would your supervisor know you were improving?",
    ],
    [
      "Which client problem would you most like to understand at " +
        employer +
        "?",
      "What would you look for in the first document you received?",
    ],
    [
      "What trade-off would you accept to learn from this team at " +
        employer +
        "?",
      "Which experience taught you what that trade-off would cost?",
    ],
    [
      "How did you test your interest in this work before applying to " +
        employer +
        "?",
      "Which finding from your experience surprised you?",
    ],
    [
      "Which responsibility at " +
        employer +
        " would you find difficult to take on immediately?",
      "Whose input would you seek and what would you try independently first?",
    ],
    [
      "What would make this particular team at " +
        employer +
        " a useful place to develop your judgement?",
      "What evidence would convince you a different team might fit better?",
    ],
    [
      "What would you aim to leave behind at " +
        employer +
        " that the next trainee could use?",
      "What would you change if your supervisor had just one hour available to help?",
    ],
  ][row];
  const [example, detail] = examples[(row + 7 * col) % 10];
  const [scenario, pressure, check] = situations[(row + col) % 10];
  const [decision, test, evidence] = decisions[(row + 9 * col) % 10];
  return [
    {
      kind: "Motivation",
      topic: introTask,
      prompt:
        set % 2 === 0
          ? "Consider " + introTask + " in " + spec.name + ". " + reasons[0]
          : "Imagine joining " +
            employer +
            " in " +
            spec.name +
            ". Your first assignment is " +
            introTask +
            ". " +
            intro,
      followUp: set % 2 === 0 ? reasons[1] : ask,
      criteria:
        set % 2 === 0
          ? [
              "Answered the question about this employer directly.",
              "Used evidence from a specific team, project or published source.",
              "Connected the work to a personal decision or experience.",
              "Addressed the follow-up with a concrete detail.",
            ]
          : [
              "Answered the opening question directly.",
              "Named a concrete step in the assignment.",
              "Connected a real experience or skill to the work.",
              `Explained how it would help ${spec.audience}.`,
            ],
    },
    {
      kind: "Behaviour",
      prompt: `Tell us about a time you ${example}. How would you apply that experience to ${exampleTask}?`,
      followUp: detail,
      criteria: [
        "Set the scene and explained what was at stake.",
        "Described my own action and why I chose it.",
        "Gave an observable outcome or honest limitation.",
        "Applied a specific lesson to the new task.",
      ],
    },
    {
      kind: "Judgement",
      prompt: `You are working on ${situationTask} at ${employer}. ${scenario} What do you do first?`,
      followUp: pressure,
      criteria: [
        "Identified who could be affected and how.",
        check,
        "Explained the next communication and who should receive it.",
        "Set a follow-up check and named its owner.",
      ],
    },
    {
      kind: "Technical",
      topic,
      prompt: `Talk through ${topic} for ${spec.audience}. ${question}`,
      followUp: probe,
      criteria: [
        "Identified the relevant inputs and assumptions.",
        "Explained the calculation in a clear order.",
        reference,
        "Addressed the follow-up with a limitation or practical next step.",
      ],
    },
    {
      kind: "Commercial",
      prompt: `You are advising ${spec.audience} on ${commercialTask}. ${decision}`,
      followUp: test,
      criteria: [
        "Led with a clear decision or recommendation.",
        evidence,
        "Considered an alternative and the risk of rejecting it.",
        "Explained what evidence could change the recommendation.",
      ],
    },
  ];
}

export function interviewPoints(rows: boolean[][]) {
  return rows
    .slice(0, 5)
    .reduce(
      (score, row) =>
        score + 5 * row.slice(0, 4).filter((value) => value === true).length,
      0,
    );
}
