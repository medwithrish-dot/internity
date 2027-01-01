import type { Course } from "./lessons.ts";
export const financeCourses: Course[] = [
  {
    id: "corporate-banking",
    title: "Corporate lending",
    summary:
      "Follow a loan from interest payments to a test of repayment capacity.",
    group: "Finance",
    level: "Beginner",
    practice: [
      "Try a related mock",
      "/plan/assessment?career=corporate-banking",
    ],
    steps: [
      {
        title: "The cost of borrowing",
        idea: "A loan gives a business cash now. The amount owed is principal. Interest is the charge for using it. An annual rate of 5% means £5 interest per £100 outstanding for a full year.",
        worked:
          "£1,000 borrowed for one year at 5% costs £50 in simple interest. If repaid in full at the end, the borrower hands back £1,050.",
        question:
          "What is one year’s interest on £2,000 at 6% with no repayments during the year?",
        options: ["£120", "£2,120", "£12"],
        answer: 0,
        why: "Multiply £2,000 by 0.06. The £2,000 principal is separate from the interest.",
      },
      {
        title: "Cash available for repayment",
        idea: "Debt service is the sum of interest and scheduled principal repayments. Divide available cash by debt service to see how many times the business can make that payment.",
        worked:
          "£90,000 of cash against £40,000 principal and £20,000 interest gives £90,000 ÷ £60,000 = 1.5× cover.",
        question:
          "Cash is £84,000. Interest is £20,000 and scheduled principal is £50,000. What is cover?",
        options: ["4.2×", "1.68×", "1.2×"],
        answer: 2,
        why: "£84,000 ÷ (£20,000 + £50,000) = 1.2. Counting only interest would overstate the cushion.",
      },
      {
        title: "Stress the repayment limit",
        idea: "A minimum cover rule can limit borrowing. Divide cash under the stress scenario by the required cover to find the largest permitted payment. Interest takes part of that payment.",
        worked:
          "After a shock, £150,000 is available. At 1.25× minimum cover the most the bank permits is £120,000. With £30,000 interest, principal repayment can reach £90,000.",
        question:
          "Cash of £200,000 falls 25%. Annual interest rises from £30,000 to £40,000. At 1.5× minimum cover, what principal repayment can the borrower afford at most?",
        options: ["£70,000", "£60,000", "£110,000"],
        answer: 1,
        why: "Stressed cash is £150,000. Divide by 1.5 to get £100,000 of total payments. Deduct the new £40,000 interest.",
      },
    ],
  },
  {
    id: "corporate-finance",
    title: "Project valuation",
    summary: "Compare cash today with uncertain benefits in later years.",
    group: "Finance",
    level: "Beginner",
    practice: [
      "Try a related mock",
      "/plan/assessment?career=corporate-finance",
    ],
    steps: [
      {
        title: "Why timing matters",
        idea: "If £100 can grow by 10% in a year, having £100 today is worth the same in this example as receiving £110 in a year. Working backwards from a future sum is called discounting.",
        worked:
          "Today’s equivalent of £110 next year is £110 ÷ 1.10 = £100. This is its present value.",
        question: "At 10%, what is £220 due in one year worth today?",
        options: ["£198", "£200", "£242"],
        answer: 1,
        why: "Divide by 1.10. Check by growing £200 by 10% to reach £220.",
      },
      {
        title: "A price for the whole project",
        idea: "Net present value, or NPV, adds discounted receipts and deducts discounted spending. An immediate cost needs no adjustment. For two years of waiting, divide by the growth factor twice.",
        worked:
          "A machine costs £150 today and returns £121 in two years. At 10%, that receipt is worth £100 today. NPV is £100 − £150 = −£50.",
        question:
          "A £180 investment returns £110 in year one and £121 in year two. At 10%, what is its NPV?",
        options: ["£51", "£20", "£30"],
        answer: 1,
        why: "The two receipts are worth £100 each today. Subtract the £180 investment from £200.",
      },
      {
        title: "Find the break-even receipt",
        idea: "A project breaks even on a present-value basis when NPV is zero. Subtract the value of known receipts from the initial cost, then grow the missing value to its payment date.",
        worked:
          "A £300 investment recovers £100 in today’s money in year one. The remaining £200 must grow to £242 in year two at 10%.",
        question:
          "A project costs £400 now and returns £220 in one year. At 10%, how much must operations return in year two if equipment is also sold for £42 that year?",
        options: ["£200", "£242", "£158"],
        answer: 0,
        why: "Year one contributes £200 today. Another £200 today is £242 in year two. The sale supplies £42, leaving £200 from operations.",
      },
    ],
  },
  {
    id: "ma-advisory",
    title: "Mergers and acquisitions",
    summary: "Work out who benefits when one company buys another.",
    group: "Finance",
    level: "Beginner",
    practice: ["Try a related mock", "/plan/assessment?career=ma-advisory"],
    steps: [
      {
        title: "Paying a premium",
        idea: "A buyer may offer more than a company’s share price before takeover news. That extra amount is the premium. To express it as a percentage, divide the difference by the original price.",
        worked:
          "An offer of £12 against £10 adds £2. The premium is £2 ÷ £10 = 20%.",
        question:
          "An offer rises from an unaffected value of £8 to £10. What premium does that represent?",
        options: ["25%", "20%", "125%"],
        answer: 0,
        why: "The difference is £2. Use the original £8 as the base, giving one quarter.",
      },
      {
        title: "Combining operations",
        idea: "A synergy is an extra benefit available when two businesses combine. Two offices might share a lease, but moving costs money. Compare benefits and costs at the same date.",
        worked:
          "Savings worth £9m today and integration costs of £4m today create £5m of net benefits.",
        question:
          "Savings worth £14m and new sales profits worth £3m come with £8m of one-off costs. What value is created today if all figures are present values?",
        options: ["£17m", "£6m", "£9m"],
        answer: 2,
        why: "Add the two benefits, then subtract the cost. £14m + £3m − £8m = £9m.",
      },
      {
        title: "Divide the gains",
        idea: "The seller captures the premium. The buyer keeps net benefits left after paying it. If savings may fail, weight them by their chance of arriving. Costs that arise regardless count in full.",
        worked:
          "A 50% chance of £20m savings gives £10m in expectation. Deduct £4m certain costs and a £5m premium. The buyer keeps £1m in expectation.",
        question:
          "A target worth £80m alone accepts £90m. Savings worth £24m have a 75% chance of success and otherwise vanish. Costs are £6m either way. What is the buyer’s expected gain?",
        options: ["£8m", "£12m", "£2m"],
        answer: 2,
        why: "Expected savings are £18m. Deduct £6m and the £10m premium. Applying the probability to the costs would understate them.",
      },
    ],
  },
  {
    id: "ecm",
    title: "Equity capital markets",
    summary: "See how issuing shares raises cash and changes ownership.",
    group: "Finance",
    level: "Beginner",
    practice: ["Try a related mock", "/plan/assessment?career=ecm"],
    steps: [
      {
        title: "Selling new shares",
        idea: "A company can raise money by creating shares. Buyers pay cash into the company and receive part ownership. A sale of existing shares between investors sends no new money to the company.",
        worked:
          "A company issues 100 new shares at £4 each. The company receives £400 before fees.",
        question:
          "An investor sells 50 existing shares at £3 each to another investor. How much does the company receive?",
        options: ["£0", "£150", "£50"],
        answer: 0,
        why: "The buyer pays the selling investor. No new shares were issued.",
      },
      {
        title: "Calculate dilution",
        idea: "When new shares are created, the total number grows. An investor who buys none owns a smaller percentage even though the number held stays the same. This is dilution.",
        worked:
          "An investor holds 10 of 100 shares. Another 25 are issued. The investor now holds 10 ÷ 125 = 8%.",
        question:
          "A founder holds 30 of 120 shares. The company issues another 80. The founder buys none. What percentage do they own now?",
        options: ["25%", "15%", "37.5%"],
        answer: 1,
        why: "The total grows to 200. The founder still owns 30, giving 30 ÷ 200 = 15%.",
      },
      {
        title: "Size the issue after costs",
        idea: "Fees reduce what a company receives. Find the proceeds after fees per new share before working out the number required. Only then calculate the new ownership split.",
        worked:
          "At £5 per share with a 4% fee the company keeps £4.80. To receive £480 it issues 100 shares.",
        question:
          "A company has 600 shares. It needs £900 net at a £5 issue price with a 10% fee. What percentage will new investors own if they buy the entire issue?",
        options: ["23.1%", "25%", "33.3%"],
        answer: 1,
        why: "Each new share delivers £4.50, so 200 are needed. Those investors own 200 of 800 shares. Dividing by the old total gives the wrong percentage.",
      },
    ],
  },
  {
    id: "dcm",
    title: "Bonds and debt markets",
    summary: "Trace a bond’s promised payments and estimate its price.",
    group: "Finance",
    level: "Beginner",
    practice: ["Try a related mock", "/plan/assessment?career=dcm"],
    steps: [
      {
        title: "What a bond promises",
        idea: "A bond is a way to borrow from investors. Face value is the amount due at repayment. A coupon is the scheduled interest, usually quoted as a percentage of face value.",
        worked:
          "A bond with £100 face value and a 4% annual coupon pays £4 each year. In its final year it also repays the £100.",
        question:
          "A bond has £200 face value and a 3% annual coupon. What is the annual interest?",
        options: ["£6", "£206", "£3"],
        answer: 0,
        why: "Multiply £200 by 0.03. The final principal payment is a separate cash flow.",
      },
      {
        title: "Price a one-year bond",
        idea: "Yield is the return implied by the price and promised payments if paid in full. For a single payment one year away, divide that payment by one plus the required return.",
        worked:
          "A bond repays £100 plus a £5 coupon in one year. A 5% required return gives £105 ÷ 1.05 = £100 today.",
        question:
          "A bond will pay £108 in total in a year. What price gives an 8% return?",
        options: ["£99.36", "£116.64", "£100"],
        answer: 2,
        why: "£100 grows to £108 at 8%. Subtracting 8% of the future amount uses the wrong base.",
      },
      {
        title: "Reprice two payments",
        idea: "Discount every coupon to today separately. At maturity put the last coupon and principal together. A rise in the required return reduces today’s value of fixed future amounts.",
        worked:
          "A £100 two-year bond with a £5 annual coupon at 5% is worth £5 ÷ 1.05 + £105 ÷ 1.05² = £100.",
        question:
          "A £100 two-year bond pays £10 annually. If the required annual return rises to 20%, what is its price to the nearest penny?",
        options: ["£91.67", "£83.33", "£84.72"],
        answer: 2,
        why: "Year one gives £10 ÷ 1.2. Year two gives £110 ÷ 1.44. Add both before rounding. The earlier coupon is discounted only once.",
      },
    ],
  },
  {
    id: "project-finance",
    title: "Project finance",
    summary: "Test whether a single project can support its borrowing.",
    group: "Finance",
    level: "Beginner",
    practice: ["Try a related mock", "/plan/assessment?career=project-finance"],
    steps: [
      {
        title: "From output to revenue",
        idea: "A project such as a solar farm earns money from what it sells. Its contract sets the payment per unit. Multiply units actually delivered by that price.",
        worked:
          "A farm generates 100 units and sells 90 at £4 each. Revenue is 90 × £4 = £360.",
        question:
          "A plant produces 200 units, uses 20 itself and sells the rest at £3. What is revenue?",
        options: ["£540", "£600", "£60"],
        answer: 0,
        why: "Only 180 units are sold. At £3 each those units earn £540.",
      },
      {
        title: "Cash before debt",
        idea: "Operating costs come out of receipts before the project can pay lenders. For this model assume every sale is collected immediately and there are no taxes or other cash flows.",
        worked:
          "Collections of £800 less running costs of £310 leave £490. A £400 loan payment leaves £90 for the owners.",
        question:
          "Receipts are £1,000, running costs are £300 and the loan payment is £400. What cash is available just before paying the loan?",
        options: ["£300", "£700", "£600"],
        answer: 1,
        why: "Deduct running costs only. The question asks about the point before debt is paid.",
      },
      {
        title: "Find a minimum tariff",
        idea: "A tariff is the price per delivered unit. If lenders require cash equal to 1.2 times debt payments, first find that cash amount. Add running costs and divide by delivered units.",
        worked:
          "Debt payments of £100 require £120 of cash. With £80 costs the project needs £200 receipts. At 50 units that requires £4 per unit.",
        question:
          "A plant delivers 80% of its 500 units. Costs are £600, debt payments £800 and cover must reach 1.25×. What is the minimum tariff per delivered unit?",
        options: ["£3.20", "£4", "£3.50"],
        answer: 1,
        why: "Required cash is £800 × 1.25 = £1,000. Add £600 costs and divide £1,600 by 400 delivered units.",
      },
    ],
  },
  {
    id: "private",
    title: "Private equity",
    summary: "Connect purchase funding, debt repayment and investor returns.",
    group: "Finance",
    level: "Beginner",
    practice: ["Try a related mock", "/plan/assessment?career=private"],
    steps: [
      {
        title: "Buying with borrowed money",
        idea: "A private equity fund pools investors’ money to buy stakes in businesses. When part of the purchase is funded with a loan, the investors provide the balance, called equity.",
        worked: "A £50m price is funded by £30m of debt and £20m of equity.",
        question:
          "A £90m purchase uses £35m of borrowing. What equity is needed before fees?",
        options: ["£35m", "£125m", "£55m"],
        answer: 2,
        why: "The fund fills the gap between price and borrowing. £90m − £35m = £55m.",
      },
      {
        title: "Selling the business",
        idea: "On a sale the owners receive the business value less remaining debt, plus any available cash. This makes repaying debt one way to increase the owners’ share of the proceeds.",
        worked:
          "A sale at £70m with £25m of debt and £3m of cash leaves £48m for owners.",
        question:
          "At a £60m sale with £16m debt and £4m cash, how much reaches owners?",
        options: ["£48m", "£40m", "£44m"],
        answer: 0,
        why: "£60m − £16m + £4m = £48m. The cash can offset some of the debt.",
      },
      {
        title: "Return on invested money",
        idea: "Divide proceeds by the initial equity to find the money multiple. Exit value may be quoted as a multiple of yearly operating earnings, so compute it before deducting debt.",
        worked:
          "The fund paid £20m of equity. Earnings of £8m at 7× give a £56m sale value. After £16m of debt, £40m returns to investors, or 2×.",
        question:
          "A fund pays £100m using £60m debt. Earnings at sale are £14m and the buyer pays 8×. Debt has fallen by £28m. With no cash or fees, what multiple did investors earn?",
        options: ["2.8×", "1.3×", "2×"],
        answer: 2,
        why: "Initial equity is £40m. Exit value is £112m and debt remaining is £32m. £80m ÷ £40m = 2×.",
      },
    ],
  },
  {
    id: "venture",
    title: "Venture funding",
    summary: "Understand start-up ownership over successive funding rounds.",
    group: "Finance",
    level: "Beginner",
    practice: ["Try a related mock", "/plan/assessment?career=venture"],
    steps: [
      {
        title: "Before and after investment",
        idea: "A young business issues new shares to raise cash. The agreed value before that cash enters is called pre-money. Add the investment to obtain the post-money value in this simple model.",
        worked:
          "A start-up worth £4m before a £1m investment is worth £5m immediately afterwards.",
        question:
          "A company raises £2m at a £6m pre-money value. What is its post-money value?",
        options: ["£4m", "£8m", "£6m"],
        answer: 1,
        why: "The £2m enters the business. Add it to £6m to obtain £8m.",
      },
      {
        title: "A new investor’s stake",
        idea: "Divide new cash by the post-money value to get the investor’s fraction, assuming equal share rights and no other changes.",
        worked:
          "An investor pays £1m into a business now worth £5m. Their stake is £1m ÷ £5m = 20%.",
        question:
          "A business worth £9m before a round raises £3m. What share does the new investor buy?",
        options: ["25%", "33⅓%", "75%"],
        answer: 0,
        why: "The post-money value is £12m. The new investor owns £3m of that £12m.",
      },
      {
        title: "Two rounds of dilution",
        idea: "When new shares are issued, existing owners retain the remaining fraction together. Multiply an earlier investor’s ownership by this fraction if they buy no new shares.",
        worked:
          "An investor owns 25%. A new round gives outsiders 20%. The original investor keeps 25% × 80% = 20%.",
        question:
          "A fund invests £2m at a £6m pre-money value. A later round raises £5m on £15m pre-money. The fund sits out. What does it own afterwards?",
        options: ["25%", "18.75%", "12.5%"],
        answer: 1,
        why: "The fund starts at 2/8. The second round leaves existing holders 15/20. Multiply both fractions to obtain 3/16.",
      },
    ],
  },
  {
    id: "research",
    title: "Equity research",
    summary:
      "Build an earnings forecast from customers, costs and share count.",
    group: "Finance",
    level: "Beginner",
    practice: ["Try a related mock", "/plan/assessment?career=research"],
    steps: [
      {
        title: "Build a sales estimate",
        idea: "An analyst starts with the activity that makes money. For a subscription service, average paying accounts times the monthly price gives a monthly revenue estimate.",
        worked:
          "500 accounts paying £8 per month produce £4,000 each month. At the same average for twelve months, annual revenue is £48,000.",
        question:
          "Average paying accounts are 200 at £5 per month. What yearly sales do they generate?",
        options: ["£12,000", "£1,000", "£2,400"],
        answer: 0,
        why: "Multiply 200 by £5 and then by twelve months.",
      },
      {
        title: "Estimate operating profit",
        idea: "Operating profit is what sales leave after costs of running the business. Operating margin is that profit divided by sales. A higher margin means more operating profit per pound of revenue.",
        worked:
          "£200,000 in sales with £150,000 of operating costs gives £50,000 profit and a 25% margin.",
        question:
          "Sales are £300,000 with a 20% operating margin. What are operating costs?",
        options: ["£60,000", "£240,000", "£360,000"],
        answer: 1,
        why: "Profit is 20% of £300,000, or £60,000. The remaining £240,000 pays costs.",
      },
      {
        title: "Earnings per share",
        idea: "Earnings per share divides the profit available to ordinary shareholders by the average number of shares. Both sides of this ratio can change. Use profit after all costs here.",
        worked:
          "If £80,000 of profit belongs to 40,000 shares, each share earns £2. Increasing both numbers by 10% leaves £2 unchanged.",
        question:
          "Profit of £120,000 rises by 20%. Average shares rise from 60,000 to 80,000. How does earnings per share change?",
        options: ["Rises 20%", "Falls 10%", "Falls 25%"],
        answer: 1,
        why: "Old earnings were £2 per share. New earnings are £144,000 ÷ 80,000 = £1.80. The 20p drop is 10% of £2.",
      },
    ],
  },
  {
    id: "wealth",
    title: "Wealth and long-term returns",
    summary:
      "Separate investment performance from charges, deposits and inflation.",
    group: "Finance",
    level: "Beginner",
    practice: ["Try a related mock", "/plan/assessment?career=wealth"],
    steps: [
      {
        title: "How returns build",
        idea: "A percentage return applies to the money invested at the start of the period. If gains stay invested, the next return also applies to them. This is compounding.",
        worked:
          "£100 grows by 10% to £110. Another 10% adds £11, taking it to £121.",
        question: "£200 earns 5% for one period. What is the new balance?",
        options: ["£205", "£10", "£210"],
        answer: 2,
        why: "The gain is £10. Add the original £200 to get £210.",
      },
      {
        title: "The timing of fees",
        idea: "A fee stated as a percentage of the ending balance comes out after growth. Multiply the starting value by the growth factor and then by the fraction retained.",
        worked: "£100 grows to £110. A 2% fee takes £2.20, leaving £107.80.",
        question:
          "£500 grows by 10% before a 1% fee on the new value. What remains?",
        options: ["£545", "£544.50", "£550"],
        answer: 1,
        why: "The balance reaches £550. The fee is £5.50 because it applies to the whole new balance.",
      },
      {
        title: "Measure buying power",
        idea: "Inflation measures a rise in prices. To measure how much more a balance can buy, divide the final growth factor by the price growth factor. A deposit adds money separately from investment performance.",
        worked:
          "If a balance grows by 10% while prices rise 5%, purchasing power grows by 1.10 ÷ 1.05 − 1, about 4.76%.",
        question:
          "£1,000 finishes at £1,332 after a £200 deposit on the last day. Prices rose 8%. What was the real investment return to two decimals?",
        options: ["5.20%", "4.81%", "23.33%"],
        answer: 1,
        why: "Remove the deposit first. £1,132 ÷ £1,000 gives 1.132. Divide by 1.08, subtract 1 and convert to 4.81%.",
      },
    ],
  },
  {
    id: "risk",
    title: "Credit risk",
    summary: "Estimate losses when borrowers miss payments.",
    group: "Finance",
    level: "Beginner",
    practice: ["Try a related mock", "/plan/assessment?career=risk"],
    steps: [
      {
        title: "A chance of loss",
        idea: "Default means failing to meet a repayment obligation under the rule in this exercise. The default rate counts how many borrowers defaulted out of the group observed.",
        worked:
          "Out of 200 borrowers, 6 defaulted. The observed rate is 6 ÷ 200 = 3%.",
        question: "Out of 500 borrowers, 10 default. What rate is that?",
        options: ["5%", "20%", "2%"],
        answer: 2,
        why: "Ten out of 500 is two out of every hundred. A historical rate is only a starting point for a forecast.",
      },
      {
        title: "Loss after recovery",
        idea: "An unpaid loan may still return money through recoveries. The fraction lost after recovery is called loss given default. Expected loss weights that possible loss by the probability of default.",
        worked:
          "A £1,000 balance with 40% recovery loses £600 on default. At 5% default probability, expected loss is £30.",
        question:
          "A £2,000 loan has 10% default probability and 75% recovery on default. What loss is expected?",
        options: ["£50", "£150", "£200"],
        answer: 0,
        why: "Only 25% of £2,000 is lost on default. Multiply £500 by 10%.",
      },
      {
        title: "A stress scenario",
        idea: "In a downturn the chance of default can rise as recovery falls. Recalculate both within each scenario, then weight the resulting losses by scenario probability.",
        worked:
          "A normal loss estimate of £100 and a stress estimate of £500 with a 25% chance of stress give £100 × 0.75 + £500 × 0.25 = £200.",
        question:
          "A £10,000 loan has 2% default risk and 50% recovery normally. In stress these are 10% and 20%. Stress has 30% probability. What is expected loss?",
        options: ["£270", "£450", "£310"],
        answer: 2,
        why: "Normal loss is £100 and stress loss is £800. Weight them by 70% and 30% to get £70 + £240. Averaging the rates first misses their relationship.",
      },
    ],
  },
  {
    id: "market-risk",
    title: "Market risk and hedging",
    summary: "Trace a price shock through a portfolio and a partial hedge.",
    group: "Finance",
    level: "Beginner",
    practice: ["Try a related mock", "/plan/assessment?career=risk"],
    steps: [
      {
        title: "A move in price",
        idea: "An exposure is an amount whose value changes when a market price moves. If you own units, the change in value is the number of units multiplied by the change per unit.",
        worked:
          "A holding of 20 units falls from £6 each to £5 each. The change is 20 × −£1 = −£20.",
        question:
          "You own 50 units. Each loses 30p. How much value do you lose?",
        options: ["£1.50", "£150", "£15"],
        answer: 2,
        why: "50 × £0.30 = £15. Convert pence before multiplying.",
      },
      {
        title: "An offsetting position",
        idea: "A hedge is a position intended to offset a loss elsewhere. In this simplified example it gains £1 for every £1 lost on each covered unit. An uncovered portion still moves with the price.",
        worked:
          "Covering 60 of 100 units leaves 40 exposed. A £2 fall therefore produces an £80 net loss.",
        question:
          "A holding of 200 units is 75% covered. The price falls £3 per unit. What is the net loss?",
        options: ["£450", "£150", "£600"],
        answer: 1,
        why: "50 units remain exposed. The loss on those units is 50 × £3.",
      },
      {
        title: "When the hedge moves differently",
        idea: "A related instrument may offset only part of the move. Calculate the gain on the hedge using its own price change and subtract charges separately.",
        worked:
          "A holding loses £500. The hedge gains £360 and costs £10. The remaining loss is £500 − £360 + £10 = £150.",
        question:
          "300 units fall £4 each. A 75% hedge gains £3 per covered unit and costs £25. What is the overall loss?",
        options: ["£550", "£325", "£500"],
        answer: 0,
        why: "The holding loses £1,200. The hedge gains 225 × £3 = £675. Subtract that gain and add £25 in costs.",
      },
    ],
  },
  {
    id: "audit",
    title: "Audit evidence",
    summary:
      "Trace an entry, test missing sales and estimate the size of an error.",
    group: "Finance",
    level: "Beginner",
    practice: ["Try a related mock", "/plan/assessment?career=audit"],
    steps: [
      {
        title: "What an audit checks",
        idea: "A ledger is a business’s record of transactions. An auditor compares entries with other evidence to check whether the figures can be relied on. Different records support different claims.",
        worked:
          "The ledger records a delivery on Monday. An invoice shows the amount billed. A signed delivery note records when goods arrived.",
        question: "Which record most directly supports the delivery date?",
        options: ["Annual budget", "Price list", "Signed delivery note"],
        answer: 2,
        why: "The signed note records the event. A budget and price list describe expectations or prices.",
      },
      {
        title: "Which direction to trace",
        idea: "Start with recorded sales and look for delivery evidence to test whether sales occurred. To find omissions, start with deliveries and trace forwards to sales. Assume each delivery earns one sale.",
        worked:
          "Delivery notes run from 31 to 35. The ledger contains 31, 32, 34 and 35. Following the notes into the ledger highlights 33.",
        question:
          "You suspect delivered orders never reached the ledger. Where do you start?",
        options: ["Recorded sales only", "Delivery records", "Profit totals"],
        answer: 1,
        why: "An omitted sale cannot be selected from recorded sales. Select from the independent delivery list first.",
      },
      {
        title: "Estimate a wider error",
        idea: "A sample can suggest the scale of a problem. In a simple ratio estimate, divide the sample error by the sample’s recorded value. Apply that fraction only to the population the sample represents.",
        worked:
          "£400 overstated in a representative £20,000 sample suggests 2%. Across £500,000 of similar entries that projects to £10,000.",
        question:
          "A ledger totals £900,000. A separate £100,000 block has a confirmed £3,000 overstatement. A representative £40,000 sample of the rest is overstated by £800. Estimate total overstatement.",
        options: ["£19,000", "£21,000", "£16,000"],
        answer: 0,
        why: "The sample rate is 2%. Apply it to £800,000 and add the known £3,000. Applying it to all £900,000 would include the separate block twice.",
      },
    ],
  },
  {
    id: "tax",
    title: "Tax calculations",
    summary:
      "Use fictional rules to separate profit, taxable amounts and cash due.",
    group: "Finance",
    level: "Beginner",
    practice: ["Try a related mock", "/plan/assessment?career=tax"],
    steps: [
      {
        title: "Start with a taxable amount",
        idea: "A tax rate applies to a defined amount called the tax base. An allowance is an amount excluded from that calculation. All rules in this course are invented for practice.",
        worked:
          "A fictional scheme allows £2,000 against £8,000. That leaves £6,000 taxable. A 10% rate gives £600.",
        question:
          "With £9,000 income and a £3,000 allowance, what is taxable under this rule?",
        options: ["£9,000", "£6,000", "£3,000"],
        answer: 1,
        why: "Subtract the allowance before applying any rate. The question asks for the base.",
      },
      {
        title: "Apply rates in bands",
        idea: "A band applies its rate to one slice. The marginal rate applies to the next pound. The effective rate is total tax divided by total income in this example.",
        worked:
          "The first £100 is taxed at 10% and the next £50 at 20%. Total tax on £150 is £10 + £10 = £20.",
        question:
          "At 10% on the first £100 and 20% above, what tax is due on £250?",
        options: ["£50", "£40", "£25"],
        answer: 1,
        why: "The first £100 costs £10. The remaining £150 costs £30. Add them.",
      },
      {
        title: "Reconcile profit to tax",
        idea: "Under the fictional rules, start with reported profit. Add back any cost already deducted that the scheme disallows. Then subtract the deductions the scheme grants before computing tax.",
        worked:
          "£50,000 profit plus £4,000 disallowed expenses less £6,000 relief gives £48,000 taxable. At 25% that costs £12,000.",
        question:
          "Profit is £80,000 after a £5,000 disallowed cost. Relief is £9,000. At 20% with £4,000 already paid, what remains due?",
        options: ["£15,200", "£9,200", "£11,200"],
        answer: 2,
        why: "The base is £80,000 + £5,000 − £9,000 = £76,000. The charge is £15,200. Deduct the payment after computing the charge.",
      },
    ],
  },
  {
    id: "deals",
    title: "Financial due diligence",
    summary: "Investigate what a buyer can expect to earn and pay.",
    group: "Finance",
    level: "Beginner",
    practice: ["Try a related mock", "/plan/assessment?career=deals"],
    steps: [
      {
        title: "Recurring earnings",
        idea: "Due diligence means checking the facts behind a proposed transaction. One task is finding a typical level of profit. A one-off event can make last year look unusually good or bad.",
        worked:
          "A shop reports £80,000 profit including a £10,000 prize it will never receive again. Excluding the prize leaves £70,000.",
        question:
          "Profit is £50,000 after a £4,000 one-off relocation cost. What is profit without that cost?",
        options: ["£46,000", "£50,000", "£54,000"],
        answer: 2,
        why: "The cost reduced reported profit. Removing that effect means adding back £4,000.",
      },
      {
        title: "Cash tied up in operations",
        idea: "For this exercise working capital equals unsold stock plus amounts customers owe less unpaid supplier bills. A business can grow profit while tying up more cash in these balances.",
        worked:
          "Stock £30,000 plus customer balances £20,000 less supplier bills £12,000 gives £38,000 of working capital.",
        question:
          "Stock rises £6,000 while supplier bills rise £2,000. Other balances stay fixed. How much does working capital rise?",
        options: ["£8,000", "£6,000", "£4,000"],
        answer: 2,
        why: "The increase in supplier financing offsets £2,000 of additional stock. The business funds the remaining £4,000.",
      },
      {
        title: "Adjust the purchase price",
        idea: "A buyer may agree a target level of working capital. Under this example agreement the seller receives one pound less per pound below target. Net debt is borrowing less cash and is deducted separately.",
        worked:
          "An operating value of £100m with £12m net debt and a £3m shortfall leaves £85m for the owners.",
        question:
          "Operating value is £60m. Debt is £11m and cash £3m. Working capital is £6m against an £8m target. What reaches the seller?",
        options: ["£54m", "£44m", "£50m"],
        answer: 2,
        why: "Deduct £8m net debt and the £2m shortfall. A shortfall reduces the price because the buyer must supply the missing funds.",
      },
    ],
  },
  {
    id: "actuarial",
    title: "How insurance works",
    summary:
      "Start here before choosing pensions, pricing, reserving or another specialism.",
    group: "Finance",
    level: "Beginner",
    practice: ["Try a related mock", "/plan/assessment?career=actuarial"],
    steps: [
      {
        title: "Sharing uncertain costs",
        idea: "Insurance lets a group spread the cost of rare losses. Each customer pays a premium for cover. When a covered event happens, a claim can lead to a payment. An actuary estimates the likely cost across many customers.",
        worked:
          "100 customers each pay £30. That creates a pool of £3,000. If two claims cost £900 each, £1,200 remains before other expenses.",
        question:
          "A pool starts at £5,000 and pays three claims of £800 each. What remains?",
        options: ["£2,400", "£4,200", "£2,600"],
        answer: 2,
        why: "Claims use 3 × £800 = £2,400. Deduct this from the pool.",
      },
      {
        title: "Frequency and severity",
        idea: "Frequency is the average number of claims per policy. Severity is the average payment per claim. Multiply the two to estimate the average cost per policy.",
        worked:
          "Ten claims among 200 policies give 0.05 claims per policy. At £600 per claim the average cost is £30 per policy.",
        question:
          "A group of 1,000 policies expects 40 claims averaging £500. What is the cost per policy?",
        options: ["£12.50", "£200", "£20"],
        answer: 2,
        why: "Expected total cost is 40 × £500 = £20,000. Spread this across all 1,000 policies.",
      },
      {
        title: "An excess changes the payout",
        idea: "An excess is the part the policyholder pays first on each loss. Deduct it separately from each possible loss. The insurer pays zero if the loss is below the excess.",
        worked:
          "With a £100 excess, a £60 loss costs the insurer nothing and a £300 loss costs £200. If each is equally likely the average payment is £100.",
        question:
          "A policy has a 90% chance of no loss, 8% chance of £150 and 2% chance of £1,000. With a £200 excess, what is the expected insurer payment?",
        options: ["£16", "£32", "£20"],
        answer: 0,
        why: "Only the £1,000 loss crosses the excess. Its payment is £800, weighted by 2%. Subtracting the excess from the average loss would miss this case entirely.",
      },
    ],
  },
];

export const challenges: Record<string, Course["steps"][number]> = {
  accounting: {
    title: "Rebuild cash from a year of trading",
    idea: "Profit includes sales still unpaid and costs for goods used, even when stock and supplier payments move at different times. Begin with profit. Add back depreciation, a charge for using equipment that involves no new payment this period. Subtract increases in amounts customers owe and stock held. Add increases in unpaid supplier bills.",
    worked:
      "Profit £80 + depreciation £15 − extra customer balances £20 − extra stock £8 + extra supplier bills £12 = £79 operating cash. A fall in any balance reverses its sign.",
    question:
      "Profit is £240,000 after £30,000 depreciation. Customer balances rise £60,000, stock falls £25,000 and unpaid supplier bills fall £15,000. With no other adjustments, what is operating cash?",
    options: ["£250,000", "£170,000", "£220,000"],
    answer: 2,
    why: "In thousands, 240 + 30 − 60 + 25 − 15 = 220. Selling down stock releases cash. Paying off suppliers uses it. Check that the £50,000 tied up across those three balances exceeds the £30,000 added back.",
  },
  valuation: {
    title: "From an offer to a price per share",
    idea: "An operating earnings multiple values the whole business. First remove income unlikely to recur. Apply the multiple to those adjusted earnings, subtract debt, add cash available to owners and divide by the number of shares.",
    worked:
      "Reported EBITDA of £12m includes £2m of one-off income. At 7×, operations are valued at £70m. Less £15m debt plus £5m cash gives £60m. With 20m shares the value is £3 each.",
    question:
      "EBITDA of £18m includes a £3m one-off gain. Similar businesses trade at 8×. The company has £35m debt, £5m spare cash and 30m shares. A buyer offers £3.60 per share. How far above your estimate is that offer?",
    options: ["16.7%", "10%", "20%"],
    answer: 2,
    why: "Adjusted earnings of £15m give £120m for operations. Owners get £120m − £35m + £5m = £90m, or £3 per share. The £0.60 excess is 20% of the £3 estimate. Dividing by £3.60 would measure the discount in the other direction.",
  },
  investing: {
    title: "A performance comparison after a deposit",
    idea: "A deposit changes the fund balance without representing a gain. Split the return at the instant of the deposit. For each period divide the ending value by the starting value, then multiply those growth factors to remove the deposit’s effect.",
    worked:
      "£100 grows to £110. A £90 deposit brings it to £200, which falls to £190. Combined growth is 1.10 × 0.95 = 1.045, or 4.5%.",
    question:
      "A fund rises from £200 to £240, receives £60, then falls to £270. Its benchmark gained 5% over the full period. How far ahead or behind did the fund finish in percentage points?",
    options: ["3 points ahead", "5 points ahead", "3 points behind"],
    answer: 0,
    why: "First growth factor is 240 ÷ 200 = 1.2. Restart at £300 after the deposit. Second factor is 270 ÷ 300 = 0.9. Combined return is 1.2 × 0.9 − 1 = 8%. Subtract the 5% benchmark.",
  },
  markets: {
    title: "Include the cost of missed trades",
    idea: "When a buy order only partly fills, the unfilled units can matter too. Compare executed units with the decision price. For the remainder use the closing price as the cost of having missed a move. Add fees once.",
    worked:
      "A decision to buy 100 shares at £10 results in 80 bought at £10.05. The rest are missed and close at £10.20. Trading costs £4, the missed move costs £4 and a £1 fee brings total cost to £9.",
    question:
      "The decision price for 500 shares is £8. You buy 200 at £8.04 and 250 at £8.08. The price closes at £8.30. With £3 in total fees, what is the cost including missed trades?",
    options: ["£46", "£31", "£43"],
    answer: 0,
    why: "The first fill costs £8 above the benchmark and the second £20. The remaining 50 shares miss a 30p rise worth £15. Add the £3 fee. This separates the price paid from the cost of leaving part unfilled.",
  },
  quant: {
    title: "Decide whether a signal earns its cost",
    idea: "A signal changes which outcomes matter. Count the wins and losses among flagged cases only. Weight each payoff by its share of that group, deduct the trading fee once and compare the result with zero.",
    worked:
      "Of 40 flags, 24 win £2 and 16 lose £1. The total before fees is £48 − £16 = £32. That is 80p per flag. After a 20p fee, the average gain is 60p.",
    question:
      "Of 200 days, 50 are up days. A signal flags 60% of up days and 20% of the other days. Each flagged trade wins £4 on an up day or loses £3 otherwise. The fee is 40p per trade. What is the average net gain per trade?",
    options: ["£0.10", "£0.50", "£0.80"],
    answer: 0,
    why: "The signal flags 30 up days and 30 other days. Its win rate among trades is 50%. Weight £4 and −£3 equally to get £0.50, then subtract £0.40. The 60% detection rate uses a different denominator.",
  },
  consulting: {
    title: "Choose work under a capacity limit",
    idea: "When time is scarce, compare contribution per hour. Check how many jobs customers want before assigning all available time to the best rate. Deduct additional fixed costs from the combined contribution.",
    worked:
      "A repair earning £60 after parts takes three hours. A quick check earns £30 in one hour. With four hours and demand for only one quick check, doing one of each earns £90.",
    question:
      "A workshop has 12 hours. A repair contributes £70 in two hours. A check contributes £45 in one hour, with demand for at most four checks. Repairs have unlimited demand. Opening costs £120. What is the highest profit from whole jobs?",
    options: ["£340", "£300", "£460"],
    answer: 0,
    why: "Checks earn £45 per hour against £35 for repairs. Do four checks, then use eight hours for four repairs. Contributions total £180 + £280 = £460. Subtract the £120 opening cost.",
  },
};
