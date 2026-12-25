import type { MockQuestion } from "../../../lib/mockItemsCore.ts";

export type Paper = {
  title: string;
  summary: string;
  minutes: number;
  items: MockQuestion[];
};
export function question(
  skill: string,
  prompt: string,
  choices: [string, string, string, string],
  answer: number,
  explanation: string,
  table?: string[][],
): MockQuestion {
  return { skill, prompt, choices, answer, explanation, table };
}

export const accounts: Paper = {
  title: "Valuation & accounts",
  summary:
    "Bridge enterprise value to equity, assess margin changes and trace cash through a set of accounts.",
  minutes: 14,
  items: [
    question(
      "Takeover price",
      "A bidder agrees to pay 8.5× normalised EBITDA. Use the figures below to find the offer per share. Assume the whole cash balance is surplus and there are no other claims.",
      ["£17.50", "£19.20", "£20.00", "£22.50"],
      0,
      "Remove the disposal gain to get £60m of EBITDA. Enterprise value is 8.5 × £60m = £510m. Subtract £90m net debt to get £420m, then divide by 24m shares.",
      [
        ["Target", "Amount"],
        ["Reported EBITDA", "£66m"],
        ["Disposal gain in EBITDA", "£6m"],
        ["Debt", "£120m"],
        ["Cash", "£30m"],
        ["Diluted shares", "24m"],
      ],
    ),
    question(
      "Cash flow",
      "A group writes £28m off a brand with no tax effect. Nothing else changes. How does the write-down affect cash from operations under the indirect method?",
      ["Falls by £28m", "Rises by £28m", "No change", "Falls by £14m"],
      2,
      "Net profit falls £28m. The reconciliation adds back the same non-cash charge, leaving operating cash flow unchanged.",
    ),
    question(
      "Comparable companies",
      "A profitable packaging business has close listed peers with similar capital spending and growth but very different borrowing levels. Which multiple most directly compares operating profit after depreciation, before financing?",
      ["Price / earnings", "EV / EBIT", "EV / sales", "EV / EBITDA"],
      1,
      "EBIT includes depreciation and excludes interest. Enterprise value is measured before deducting debt, so both sides of the ratio refer to the whole business.",
    ),
    question(
      "Expectations",
      "A retailer guides to an 8% decline in sales. Its shares rise on the announcement, with no other news. Which finding most directly reconciles these observations?",
      [
        "Last year’s sales were higher",
        "The company reports quarterly",
        "A rival opened two stores last year",
        "Investors had priced in a 15% decline",
      ],
      3,
      "The new forecast can be weak in absolute terms and still better than the market expected. The decline is seven percentage points smaller than feared.",
    ),
    question(
      "Operating leverage",
      "Revenue rises from £240m to £264m and EBITDA rises from £48m to £60m. How much EBITDA did each additional pound of revenue generate?",
      ["£0.20", "£0.50", "£0.25", "£0.10"],
      1,
      "Use incremental EBITDA divided by incremental sales. The business earned an extra £12m on £24m of new sales, or 50p per pound.",
    ),
    question(
      "Customer loss",
      "A distributor loses a £36m contract. Direct costs equal 55% of contract revenue and disappear. A £3m annual lease allocated to the contract runs for another year with no break clause. By how much does next year’s EBITDA fall?",
      ["£13.2m", "£19.8m", "£16.2m", "£36.0m"],
      2,
      "The distributor avoids £19.8m of direct costs. The lease remains payable. Lost contribution is £36m − £19.8m = £16.2m.",
    ),
    question(
      "Recurring earnings",
      "A permanent process change saves £9m a year. A second business receives a one-off £9m rebate today. Both lack taxes and debt. Value recurring savings at 7× annual EBITDA and the rebate at face value. How much more equity value does the process change create?",
      ["£54m", "£63m", "£9m", "£0m"],
      0,
      "The lasting saving is worth 7 × £9m = £63m. The rebate adds £9m of cash once, so the difference is £54m.",
    ),
    question(
      "Valuation attribution",
      "A company moves from £75m EBITDA at 8× to £90m at 11×. First revalue the new EBITDA at the old multiple. What share of the total enterprise value increase then comes from the multiple change, to the nearest percent?",
      ["31%", "50%", "58%", "69%"],
      3,
      "Enterprise value moves from £600m through £720m to £990m. The second step contributes £270m of the total £390m rise, or 69.23%.",
    ),
    question(
      "Quality of earnings",
      "The table compares two quarters. Credit terms are unchanged and sales are evenly spread. Which issue should an analyst investigate first?",
      [
        "Whether higher dividends cut operating cash",
        "Whether collections are slowing",
        "Whether new borrowing inflated sales",
        "Whether depreciation increased cash payments",
      ],
      1,
      "Receivables grow 70% against 15% sales growth, tying up cash even as profit rises. Check invoice ageing and the timing of revenue recognition.",
      [
        ["£m", "Q1", "Q2"],
        ["Sales", "200", "230"],
        ["Net income", "16", "20"],
        ["Trade receivables", "50", "85"],
        ["Operating cash flow", "19", "−9"],
      ],
    ),
    question(
      "Capital returns",
      "A board can return £121m in two years or £110m today. Use a 10% annual discount rate and ignore taxes. By how much does the present value of the immediate distribution exceed that of the delayed one?",
      ["£0m", "£9m", "£10m", "£11m"],
      2,
      "£121m ÷ 1.10² = £100m today. The earlier distribution has £10m more present value.",
    ),
    question(
      "Working capital",
      "Inventory falls £7m, receivables rise £13m and trade payables rise £4m. All changes arise from normal operations. What is the combined effect on operating cash flow?",
      ["£2m outflow", "£2m inflow", "£10m outflow", "£24m inflow"],
      0,
      "Lower stock releases £7m and higher payables release £4m. Receivables absorb £13m. Net cash is £7m + £4m − £13m = −£2m.",
    ),
    question(
      "Acquisition funding",
      "A buyer earns £90m on 60m shares. It buys a business earning £24m, issues 12m shares and incurs £9m of extra annual interest after tax. Ignore synergies. How does annual EPS change, to one decimal place?",
      ["Up 2.8%", "Up 16.7%", "Down 5.0%", "Down 2.8%"],
      3,
      "Standalone EPS is £1.50. Combined earnings of £105m divided by 72m shares give £1.4583. The ratio to £1.50 is 97.22%, so EPS falls 2.8%.",
    ),
  ],
};

export const markets: Paper = {
  title: "Market events & probability",
  summary:
    "Read a decision tree, infer implied odds and price simple contingent payoffs. Use the probabilities given and ignore discounting.",
  minutes: 16,
  items: [
    question(
      "Implied odds",
      "A listed developer is worth 84p if a planning appeal succeeds and 36p if it fails. Its price is 65p. In a two-outcome model with no risk adjustment, what success probability is implied, rounded to a whole percent?",
      ["40%", "55%", "60%", "77%"],
      2,
      "Write 65 = 36 + (84 − 36)p. The implied weight is 29/48, or 60.42%.",
    ),
    question(
      "Contingent dividend",
      "A lender has an 80% chance of passing a capital review. A failure means no payout. After passing, it pays 45p with probability 30% and 25p otherwise. What is the expected payout per share?",
      ["24.8p", "28.0p", "31.0p", "35.2p"],
      0,
      "Conditional on passing, the mean is 0.3 × 45 + 0.7 × 25 = 31p. Only 80% of paths reach that branch, giving 24.8p.",
    ),
    question(
      "Two-stage forecast",
      "A medical supplier has a 60% chance of winning a contract. The table gives share prices and conditional probabilities after each decision. What is the expected share price?",
      ["£11.20", "£11.60", "£12.00", "£12.20"],
      3,
      "A win averages £15 and a loss averages £8. Weight those by 60% and 40% to get £9 + £3.20 = £12.20.",
      [
        ["Decision", "Strong demand", "Weak demand"],
        ["Win", "£16 (75%)", "£12 (25%)"],
        ["Lose", "£10 (50%)", "£6 (50%)"],
      ],
    ),
    question(
      "Earnings surprise",
      "A share trades at £46, equal to the model’s expected price. A beat has 35% probability and gives £60. An in-line result has 40% probability and gives £45. What is the implied price on a miss?",
      ["£18", "£28", "£32", "£36"],
      1,
      "The first two states contribute £21 + £18 = £39. The remaining £7 must come from the 25% miss state, so its price is £28.",
    ),
    question(
      "Option payoffs",
      "The share finishes at £60, £45 or £28 with respective model weights of 35%, 40% and 25%. What is the expected payoff of a right to buy one share for £42 at that point?",
      ["£4.00", "£6.30", "£7.50", "£8.70"],
      2,
      "The payoffs are £18, £3 and £0. The holder can walk away in the low state. Weighting those payoffs gives £6.30 + £1.20 = £7.50.",
    ),
    question(
      "Event timing",
      "Two shares are each at £50. The first has an equal chance of ending at £40 or £60 when results arrive before expiry. The second stays at £50 until results arrive after expiry. How much greater is the first £50 call’s expected payoff?",
      ["£0", "£2.50", "£10", "£5"],
      3,
      "The first call pays £10 in one of two equally likely states. The second expires at the strike and pays nothing.",
    ),
    question(
      "Input prices",
      "A surprise surge in aluminium prices lasts a year. A producer sells at spot with fixed unit costs. A can maker buys at spot but has fixed sales prices. Neither hedges. Which operating margin pattern follows, holding volumes fixed and assuming positive costs?",
      [
        "Producer rises, can maker falls",
        "Both rise",
        "Producer falls, can maker rises",
        "Both stay flat",
      ],
      0,
      "Higher selling prices raise the producer’s margin. The can maker’s revenue per unit stays fixed while input costs rise.",
    ),
    question(
      "Company-specific move",
      "A desk models a stock’s daily return as 1.2 times the sector return plus a residual. The sector rises 2.5% and the stock falls 3%. What is the residual?",
      [
        "−0.5 percentage points",
        "−6 percentage points",
        "−3 percentage points",
        "+6 percentage points",
      ],
      1,
      "The sector component is +3%. The actual return of −3% is six percentage points below that.",
    ),
    question(
      "Purchase right",
      "An auction lot will be worth £90k, £42k or £12k after inspection, with model weights 20%, 50% and 30%. A contract lets its holder buy the lot for £30k after inspection. What is the mean value of that right today?",
      ["£12k", "£15.6k", "£21k", "£18k"],
      3,
      "Exercise only in the first two states. The mean payoff is 0.2 × £60k + 0.5 × £12k = £18k.",
    ),
    question(
      "Conditional probability",
      "An analyst selects one application uniformly from all the approvals. What is the probability that it came from the online channel?",
      ["2/5", "3/5", "3/8", "5/8"],
      1,
      "There are 72 online approvals among 48 + 72 = 120 approvals. Divide 72 by 120 to get 3/5.",
      [
        ["Channel", "Approved", "Declined"],
        ["Branch", "48", "32"],
        ["Online", "72", "88"],
      ],
    ),
    question(
      "Tiered payout",
      "An audit team selects one of eight equally likely files. Four lead to no recovery, three recover £160 each and one recovers £400. Each review costs £65. What is the expected net recovery?",
      ["£45", "£65", "£110", "£135"],
      0,
      "Gross recovery averages (3 × £160 + £400) ÷ 8 = £110. Subtract £65 for the review.",
    ),
    question(
      "Sampling a portfolio",
      "A portfolio contains five £8m loans, three £12m loans and two £22m loans. Four distinct loans are picked uniformly for review. What is their expected combined balance?",
      ["£40m", "£44m", "£48m", "£52m"],
      2,
      "The ten balances total £120m. Each has a 4/10 chance of selection, so the expected sum is £48m.",
    ),
  ],
};
