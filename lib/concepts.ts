export type Concept = {
  id: string;
  title: string;
  aliases: string;
  body: string;
  more: string;
  prompt: string;
  answer: string;
  probe: string;
  links: string[];
  field: string;
  level: number;
};
export const concepts: Concept[] = [];
export function section(field: string, level: number, source: string) {
  for (const line of source.trim().split("\n")) {
    const [id, title, aliases, body, more, prompt, answer, probe, links] =
      line.split("|");
    concepts.push({
      id,
      title,
      aliases,
      body,
      more,
      prompt,
      answer,
      probe,
      links: links?.split(" ") ?? [],
      field,
      level,
    });
  }
}

section(
  "Investment banking",
  0,
  `
ebitda|EBITDA|ebidta, operating earnings|What does the business earn before certain costs? Earnings before interest, taxes, depreciation and amortisation can help compare operations with different financing and asset costs. Start with £70k operating profit after £12k depreciation and £3k amortisation. Add both expenses back to get £85k. This leaves out equipment purchases and cash tied up in stock. Always reconcile management’s adjusted figure to reported profit so recurring expenses don’t disappear.|A bakery can show rising earnings while buying a new oven and stocking flour. Neither cash payment reduces today’s EBITDA by the full amount.|An online shop’s EBITDA rose but its bank balance fell. How could that happen?|It may have paid for inventory before selling it or booked sales that customers have yet to pay. I’d compare inventory and receivables across periods and check the cash flow statement.|Would this measure help you compare two banks where interest is central to operations?|depreciation cash
irr|Internal rate of return|IRR, compound return|How fast did the investment grow? Pay £100 now and collect £121 in two years with nothing in between. The annual return is 10%. £100 grows to £110 then £121. The 21% gain spans both years. IRR is a discount rate that brings all signed cash flows to zero in today’s money. Cash flows that change sign repeatedly can have several rates or none.|For a doubling in four years, 72 ÷ 4 estimates 18%. The exact rate is 18.92%, or 20% to the nearest five percentage points. This shortcut deteriorates at high rates and ignores interim payments. Irregular dates need actual time intervals.|Two funds both return three times your money with no interim distributions. One exits in three years and one in six. Which has the higher annual return?|The three-year fund earns about 44.22% a year against 20.09%. Take the relevant root of three and subtract one. The same total multiple says nothing about speed.|What would an earlier dividend change if the total proceeds stayed fixed?|lbo dcf
statements|Three statements|income statement, balance sheet, cash flow statement|Profit measures earnings over a period. Cash flow tracks money moving in and out. The balance sheet shows what the company owns and owes on one date. Assume a profitable company gets immediate tax relief at 20%. Another £10 of depreciation cuts operating profit by £10 and tax by £2. Profit falls £8. Add back £10 in the indirect cash flow and operating cash increases £2.|Cash rises £2 while fixed assets fall £10. Total assets fall £8, matching the £8 fall in retained earnings. Without immediate tax relief the cash effect can differ.|A profitable firm pays £40 cash for a machine on the last day of the year. Ignore tax and assume depreciation starts next year. Walk through the statements.|No immediate expense arises. Investing cash flow falls £40. Cash falls £40 and equipment rises £40, leaving total assets unchanged.|How would buying the machine on supplier credit change the cash flow?|cash depreciation
ev|Enterprise value|EV, EV bridge, equity value, net debt|The price of a company’s operations belongs to all its funders. To find what ordinary shareholders receive in a simple sale, subtract financial debt and add excess cash. A £60m business with £20m of loans and £5m spare cash leaves £45m for owners. Cash needed to keep trading may already support operations. Adding it again can overstate the cheque.|Check for other claims, such as preferred shares and non-controlling interests, before finalising a bridge.|An adviser values a firm at seven times £18m EBITDA. Debt is £34m and excess cash £9m. With no other adjustments, what do operations and equity cost?|I get £126m for operations from 7 × £18m. Subtracting £34m and adding back £9m leaves £101m for equity.|What if every pound of that cash has to stay in operations?|ebitda share
cash|Cash flow|working capital, inventory, receivables, payables|How much cash did the business actually collect? A £50 sale on credit can create income today but no cash until the customer pays. The unpaid invoice is a receivable. Inventory is stock waiting to be sold. Payables are bills you still owe. In a simple operating model, receivables plus inventory less supplier payables gives working capital. An increase usually absorbs cash.|If customers owe £10 more and suppliers allow £4 more credit, another £6 is tied up, all else equal.|Sales stay flat while customers take longer to pay. What movement would you look for in operating cash flow?|Receivables build if collection slows. I’d subtract the increase from profit when reconciling to operating cash, assuming no other changes.|What if the company also negotiates a longer payment period with suppliers?|statements
depreciation|Depreciation and amortisation|D&A, fixed assets|A company spreads the cost of using a long-lived asset over its useful life. A £60 machine with no resale value used for three years costs £20 each year under straight-line depreciation. The cash may have gone out on day one. Amortisation does a similar job for finite-life intangible assets such as a purchased licence. Avoid counting the original payment twice.|If £6 is expected on disposal, spread only £54 over three years.|Why might two firms with identical equipment spending report different depreciation?|They could estimate different useful lives, resale values or usage patterns. I’d check when each machine became available for use.|What happens to operating profit if the remaining life is shortened?|cash
share|Share|shares, market capitalisation, dividends|One ordinary share is a part ownership interest. Multiply the number outstanding by the quoted price to estimate the market value of all ordinary equity. A firm with two million shares at £4 has a market capitalisation of £8m. The price of one share alone tells you little about the size of a company.|A cash dividend distributes value to shareholders. A share split changes the unit count without creating assets.|A company splits each ordinary share into four. What should happen to its £12 share price with no new information?|I’d expect about £3. Four times as many shares divide up the same equity value.|Would a cash dividend have the same effect on total equity value?|ev
eps|Earnings per share|EPS, accretion, dilution|Basic earnings per share divides earnings available to ordinary shareholders by the weighted average ordinary share count. £6m shared across 3m shares gives £2 per share. An acquisition is accretive when combined EPS exceeds standalone EPS. This can happen even if the buyer overpays. Check cash flows and risk before claiming the deal made owners better off.|Diluted EPS considers relevant potential shares and corresponding earnings changes. Ignore anti-dilutive instruments.|A buyer earns £20m on 10m shares and issues 2m new shares for a target earning £5m. Assume a full year and no other effects. Is it accretive?|EPS rises from £2 to £25m ÷ 12m or about £2.08. That is 4.17% accretion using unrounded figures.|How much annual after-tax integration cost would remove all accretion?|share
`,
);
section(
  "Private equity",
  1,
  `
lbo|Leveraged buyout|LBO, MOIC, sponsor returns|A buyer funds a takeover with borrowing and its own money. At exit, repay outstanding debt before calculating what the investor receives. Sell for £70m with £25m net debt and owners receive £45m. Divide this by the initial equity cheque to measure the multiple of invested capital, or MOIC, when there are no interim payments. Debt amplifies losses too.|Separate growth in operating value from loan repayment. A changed exit multiple can mask weak operating performance.|Buy for £90m using £50m debt and £40m equity. Sell after three years for £110m with £30m debt. Ignore cash, fees and distributions. What does the sponsor earn?|Exit equity is £80m. That is 2× the £40m cheque and a compound annual return of 25.99%. The £40m gain splits into £20m more enterprise value and £20m debt reduction.|How much value came from paying down debt, and what cash did that require?|irr ev
`,
);
section(
  "M&A",
  1,
  `
dcf|Discounted cash flow|DCF, terminal value, WACC, perpetuity|A pound received later is worth less today at a positive required return. Forecast cash available to all funders, then discount it at the weighted average cost of capital, or WACC. Add the present value of cash beyond your forecast. At 10%, £11 received next year is worth £10 today. Discount equity cash flows at the required equity return instead.|For steady growth, divide next year’s cash flow by the discount rate less growth. The discount rate must exceed growth. A tiny difference makes the result highly sensitive.|An analyst raises the discount rate while keeping every positive forecast cash flow fixed. What happens to value?|Value falls because each future cash flow gets a smaller present weight. Distant payments are especially sensitive.|Why can a perpetual growth rate equal to WACC never give a finite value for positive cash flows?|cash ev
`,
);
section(
  "Asset management",
  1,
  `
alpha|Alpha|Jensen’s alpha, benchmark|A benchmark is a reference for judging performance. A model expects 8% given a portfolio’s exposures. Earning 11% puts it three percentage points ahead for that period. One such comparison cannot establish persistent skill. A regression can estimate a longer-run intercept, the return left over after accounting for the model’s factors. Fees, model choice and period all matter.|An index and your portfolio may carry very different risks. Compare both on a consistent fee basis.|A fund beats its index by four points during a rally. Does that establish manager skill?|No. A more market-sensitive portfolio can beat an index in a rally. I’d compare risk-adjusted results after fees across several periods and check uncertainty.|Could a fund beat the index and still have negative model-relative performance?|beta bps
beta|Market beta|beta, systematic risk|How strongly has an investment tended to move with the market? With beta 1.3, a two-point increase in market excess return adds about 2.6 percentage points to the fitted return, other factors fixed. Beta 0.5 halves the contribution, one tracks it and a negative beta reverses its sign. Individual returns still vary because company-specific news matters.|Excess return is return above a risk-free reference. Market beta is one particular regression slope. A sample with constant market returns cannot identify it.|A share has a negative market beta. Can it still lose money on a day when the market falls?|Yes. The fitted market contribution may be positive, but a company-specific loss can more than offset it. Beta measures only one exposure.|How would you tell whether the estimated sensitivity was stable?|share regression
`,
);
section(
  "Sales and trading",
  1,
  `
call|Call option|strike, premium, payoff, put|A call gives the holder the choice to buy an asset at an agreed strike price. At expiry a £12 strike call on a £15 share is worth £3. If it cost £2, the buyer earns £1 before fees and financing. That upfront cost is the premium. A put instead gives the holder a right to sell.|Before expiry, remaining time and uncertainty also affect the price.|A share closes at £19. You paid £3 for a call struck at £17. How can exercise still leave a loss?|Exercising captures £2, so the net result is a £1 loss. Letting it lapse would lose the full £3.|How does the break-even price differ from the strike?|share
delta|Delta and gamma|gamma, option delta, option gamma|A call gives you the right to buy a share at a fixed price. Delta estimates how the option price responds to a small move in the share. At 0.40, a £1 rise initially suggests about £0.40 more for the call. Gamma of 0.06 per £1 moves delta to roughly 0.46 after that rise, other inputs fixed. The extra 0.06 changes the sensitivity.|Both figures are local estimates. A large move can also change gamma, so recalculate your hedge.|Why might a trader who matched a call’s delta this morning need to trade again by lunch?|A change in share price alters delta through gamma. The original share holding can now offset too much or too little exposure. Time and volatility can change it too.|What happens to a long call’s delta after a small fall if gamma is positive?|call
bps|Basis points|percentage points, bp, bps|A percentage point is the difference between two percentages. A basis point is one hundredth of a percentage point. A rate moving from 3% to 4% rises by one percentage point or 100 basis points. Relative to its original level it rose by a third. Those are different ways to describe the same move.|For a cash impact divide basis points by 10,000 and multiply by principal.|How much extra annual interest follows a 35 basis point increase on £2m of floating debt?|£2m times 0.0035 gives £7,000 if the full amount is outstanding for the year. Dividing by 100 would be far too large.|What if the change only affected the final quarter?|units
`,
);
section(
  "Quantitative research",
  1,
  `
regression|Linear regression|OLS, least squares, regression beta, slope, intercept, residual|A variable is something that changes, such as visitors per day. A fitted line describes a pattern. Suppose daily café sales in pounds follow 80 + 4 × visitors. Each extra visitor corresponds to £4 higher fitted sales. With 30 visitors the prediction is £200. Actual sales of £213 leave a £13 residual, actual less predicted. At zero visitors the £80 intercept may be outside the observed range.|Least squares picks coefficients that minimise the sum of squared residuals. A regression coefficient is often called beta even outside markets.|Does the slope of a line relating ice cream sales and beach attendance tell us what extra visitors cause?|No. Hot weather could raise both. I’d need a credible comparison that separates visitor numbers from weather before making a causal claim.|If the fitted value is £150 and sales are £142, what is the signed residual?|r2
r2|R²|r2, r squared, coefficient of determination, adjusted R²|How much variation does the fitted model explain? For ordinary least squares with an intercept on the training sample, compare squared errors with squared deviations from the mean. Total variation of 500 and residual variation of 140 give 1 − 140 ÷ 500 = 0.72. That explains 72% of variation around the average. It says nothing about the fraction of forecasts that are correct.|Adjusted R² penalises additional predictors. A constant outcome has zero total variation so the usual ratio is undefined.|A model fits training data almost perfectly yet forecasts badly. How would you investigate?|I’d check whether it memorised noise or used future data. Freeze the specification and evaluate it on an unseen later period against a simple baseline.|Why can adding irrelevant predictors raise ordinary training R²?|regression leakage
leakage|Look-ahead bias|data leakage, overfitting, backtesting|A backtest asks how a rule would have worked in the past. If a signal uses news published after the simulated trade, it has an unfair advantage. A model can also fit chance patterns by trying too many rules. Reserve a later period that nobody used to pick the model and include realistic trading costs.|Record data availability as well as the date each observation describes.|A rolling feature predicting tomorrow’s return includes tomorrow’s closing price. How do you repair and retest the model?|Timestamp every input, lag it until available and rebuild historical features. Refit using only earlier observations and test on later windows after costs. Keep a final untouched holdout.|How might revised figures leak information even after you shift the dates?|r2
`,
);
section(
  "General finance",
  0,
  `
weighted|Weighted average|pooled rate, ratios, choosing a base|How much should each group count? For 100 orders at 2% errors and 20 orders at 5%, expect two errors and one error. Three errors in 120 orders means 2.5% overall. Simply averaging the two percentages gives the smaller group too much influence. Use the population that actually supplies the denominator.|For a portfolio use capital invested. For branch conversion use eligible applicants.|Two sales teams have conversion rates of 10% and 20%. Can their combined rate be 12%?|Yes. For example, 80 applications at 10% and 20 at 20% give 12 successes from 100. Equal weights would imply 15%.|Which group has more applications if the pooled rate is exactly 19%?|bps
units|Converting units|scaling, millions, thousands|Write the target unit before multiplying. Three thousand accounts holding £2,000 each represent £6 million. Two columns labelled in thousands can produce a result in millions when multiplied. When you divide two totals measured in the same units, the scale factors cancel. Check the size of your answer against one typical customer.|To convert thousands of pounds to millions, divide by 1,000.|A table reports £48m of balances across 12 thousand savers. What is the mean balance in pounds?|£48,000,000 divided by 12,000 is £4,000. A result of £4 would confuse millions with thousands.|What if the account count was in hundreds instead?|weighted
estimate|Estimating products|approximation, cancellation, estimation|Round 38 × 0.73 × 0.51 to 40 × 0.7 × 0.5 = 14. The first rounding goes up while the second goes down. Those effects mostly cancel. Rounding the final factor down leaves the estimate slightly low. The exact answer is 14.1474. Adding signed percentage errors only approximates the effect because the factors multiply.|At exactly four decimal places the last digit comes from 8 × 3 × 1 = 24. This check fails for rounded options.|Without a calculator, estimate 59 × 0.49 × 0.82. Is your estimate likely to be high or low?|I’d use 60 × 0.5 × 0.8 = 24. The exact product is 23.7062, so the estimate is a little high.|Would this be accurate enough to choose between 23.7 and 23.8?|units
`,
);
section(
  "Quantitative trading",
  2,
  `
probability|Conditional probability|sample space, complements, Bayes|Once information arrives, narrow the possible outcomes and check how likely each survivor is. Given an even roll on a fair die, only 2, 4 and 6 remain. The chance of six is one third. Counting outcomes works here because they are equally likely. Different ways of revealing information can change the weights.|The probability of both events divided by the probability of the condition gives the conditional probability when the denominator is positive.|Two independent fair dice total at least ten. What is the probability that at least one is a six?|Six ordered pairs survive. The only failure is (5,5), so the result is 5/6. Treating the three possible totals as equally likely would distort the count.|Rebuild the sample space if the sum is exactly nine.|weighted
stopping|Optimal stopping|expected value, reroll|At each decision compare what you have now with the expected value of continuing. Expectation is a probability-weighted average. A fair die pays 3.5 points on average. Keeping a four beats a fresh roll if you value expected points. The rule changes with a fee or another chance to choose.|Work backwards from the last possible choice so you know the value of waiting.|A fair die pays its face in points. You may discard the first roll once and must keep the replacement. Which outcomes do you keep and what is the game worth?|Keep 4 to 6 and reroll 1 to 3. The average is (3 × 3.5 + 4 + 5 + 6) ÷ 6 = 4.25.|How large must the reroll fee be before keeping a three is at least as good?|probability
waiting|Recursive expectation|Markov chains, waiting time|When a process repeats, record just enough history to describe what can happen next. Count one step and add the average remaining wait from the new state. A run of heads depends on the trailing heads already observed. Splitting the sequence into disjoint pairs throws away useful overlaps.|For one fair head the mean wait E satisfies E = 1 + E/2, giving two tosses.|How long on average until a fair coin produces two consecutive heads?|Let E0 and E1 be remaining waits with zero and one trailing head. E0 = 1 + (E0 + E1)/2 and E1 = 1 + E0/2. Substitution gives E0 = 6.|How do both equations change if the chance of heads is p?|probability
`,
);
section(
  "Quantitative research",
  2,
  `
dependence|Zero covariance|correlation, symmetry, dependence|Covariance tracks whether two centred variables move together on average. Positive and negative products can cancel even when one variable determines the other. A U-shaped scatter plot is a warning that a straight line may miss a strong relationship. Check the plot and the structure of the data before interpreting a small correlation.|For independent variables with finite second moments the covariance is zero. The converse can fail.|Let X be uniform on [−1,1] and Y equal X squared. Can they be dependent with zero covariance?|Yes. Symmetry gives E[X] = E[X³] = 0 so covariance is zero. Yet knowing X fixes Y. A sketch gives a parabola.|What would a linear fit with intercept predict in the population?|regression r2
`,
);
