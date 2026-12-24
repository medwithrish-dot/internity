export type Interview = {
  topic: string;
  prompt: string;
  follow: string;
  reference: string;
  checks: [string, string];
};
export type Choice = {
  topic: string;
  prompt: string;
  options: string[];
  answer: number;
  reference: string;
};
export const interviews: Interview[] = [
  {
    topic: "Motivation",
    prompt:
      "What made you interested in advising on transactions? Give an example of something you did to explore that interest.",
    follow:
      "Which part of an analyst’s work would you want to try first, and why?",
    reference:
      "Pick one decision a company faced. Explain how you investigated the deal, what changed your view and how that led you to an analyst task such as comparing peers. Anchor the answer in your own experience.",
    checks: [
      "I described a specific action I took.",
      "I connected what I learned to an analyst’s work.",
    ],
  },
  {
    topic: "Company accounts",
    prompt:
      "A distributor reports record profit, but needs more borrowing to pay suppliers. How could both be true?",
    follow: "Which two balance sheet movements would you investigate first?",
    reference:
      "Sales on credit can lift profit before customers pay. Buying stock also ties up cash before a sale. Compare receivables and inventory with sales growth, then check whether suppliers are asking for faster payment.",
    checks: [
      "I explained why profit and cash can diverge.",
      "I named two balances and explained what their movement would mean.",
    ],
  },
  {
    topic: "Valuation",
    prompt:
      "Two firms both earn £20m of EBITDA. One sells for twice as much as the other. What could explain the gap?",
    follow:
      "What would you check before calling the more expensive company overvalued?",
    reference:
      "First check that both prices measure enterprise value and that both earnings figures cover the same period. Contract renewals, customer concentration, reinvestment and growth can all change how much cash those earnings will generate.",
    checks: [
      "I checked that both values and earnings are comparable.",
      "I linked at least two business differences to cash flow or risk.",
    ],
  },
  {
    topic: "Deal rationale",
    prompt:
      "A distributor wants to buy its largest supplier. Give the strongest reason to proceed and the strongest reason to walk away.",
    follow: "What single piece of evidence could change your recommendation?",
    reference:
      "Owning the supplier might reduce delivery delays. But rival distributors could stop buying from a competitor. Compare the value of fewer stockouts with profit at risk, and check customer contracts before relying on either estimate.",
    checks: [
      "I weighed a concrete benefit against a cost or risk.",
      "I identified evidence that would change my conclusion.",
    ],
  },
  {
    topic: "Commercial judgement",
    prompt:
      "A retailer’s sales grew 10% while store visits fell. How would you challenge the claim that customers are more loyal?",
    follow:
      "Which customer metric would you ask for, and what would support the claim?",
    reference:
      "Higher prices, larger baskets or a shift online can explain sales growth. Compare repeat purchases by the same customer cohorts across equivalent periods, controlling for discounts. A sustained increase in repeat buying would support the claim.",
    checks: [
      "I gave a plausible alternative explanation.",
      "I described a test of loyalty and how to interpret it.",
    ],
  },
];

export const calculations: Choice[] = [
  {
    topic: "Margin bridge",
    prompt:
      "Revenue rises from £80m to £100m. Operating margin falls from 15% to 14%. How much does operating profit change?",
    options: ["−£1m", "+£2m", "+£3m", "+£14m"],
    answer: 1,
    reference:
      "The old profit was £80m × 15% = £12m. The new profit is £100m × 14% = £14m. That’s a £2m increase.",
  },
  {
    topic: "Enterprise value",
    prompt:
      "A buyer values operations at 8× EBITDA of £15m. Debt is £34m and excess cash is £9m. With no other adjustments, what is equity worth?",
    options: ["£77m", "£86m", "£95m", "£145m"],
    answer: 2,
    reference:
      "Operations are worth £120m. Net debt is £34m − £9m = £25m. Equity is £120m − £25m = £95m.",
  },
  {
    topic: "Annualised return",
    prompt:
      "An investor pays £50m today and receives £100m exactly four years later. There are no other cash flows. What is the annual compound return to the nearest percentage point?",
    options: ["19%", "25%", "41%", "50%"],
    answer: 0,
    reference:
      "The investment doubled. Solve (1 + r)⁴ = 2. Taking the square root twice gives about 1.189, so r is about 18.9%.",
  },
  {
    topic: "Currency translation",
    prompt:
      "A division earned $24m when £1 bought $1.20. It now earns $27m when £1 buys $1.50. How has its sterling profit changed?",
    options: ["+12.5%", "+10%", "−12.5%", "−10%"],
    answer: 3,
    reference:
      "Divide each dollar amount by the number of dollars per pound. Profit falls from £20m to £18m. The £2m decline is 10% of £20m.",
  },
  {
    topic: "Acquisition premium",
    prompt:
      "A buyer offers £6 per share, a 20% premium to the previous price. There are 30 million shares. How much extra is the buyer paying above the previous market value?",
    options: ["£24m", "£30m", "£36m", "£45m"],
    answer: 1,
    reference:
      "The previous price was £6 ÷ 1.20 = £5. The £1 premium on 30 million shares costs £30m.",
  },
];

export const judgement: Choice[] = [
  {
    topic: "Source checking",
    prompt:
      "Two slides give different revenue figures. Both cite the annual report. The meeting starts in 15 minutes. What should you do first?",
    options: [
      "Choose the newer slide.",
      "Average the figures.",
      "Flag the conflict and check period, units and scope in the report.",
      "Remove both figures without telling the presenter.",
    ],
    answer: 2,
    reference:
      "The presenter needs to know about the uncertainty immediately. Two apparently conflicting values can be correct for different periods or parts of the group.",
  },
  {
    topic: "Testing a claim",
    prompt:
      "A pilot team closed more sales after training. They also received twice as many leads. What would best test whether training improved performance?",
    options: [
      "Compare conversion rates against similar untrained teams before and after training.",
      "Compare total sales with the previous month.",
      "Ask whether the team liked the training.",
      "Count how many sessions each person attended.",
    ],
    answer: 0,
    reference:
      "Conversion accounts for lead volume. A comparable group helps distinguish training effects from wider changes. Differences in lead quality can still matter.",
  },
  {
    topic: "Conflicting priorities",
    prompt:
      "Two managers each need a report by noon. One takes two hours, the other takes one, and you have two hours left. Neither manager knows about the other task. What should you do?",
    options: [
      "Start the shorter task and leave the other until noon.",
      "Promise both and work faster.",
      "Choose the more senior manager’s task automatically.",
      "Explain the conflict now and agree priorities, scope or extra help.",
    ],
    answer: 3,
    reference:
      "Sharing the timing constraint early lets the managers decide which work can move or be shared. A silent choice leaves the other team unable to plan.",
  },
  {
    topic: "Drawing conclusions",
    prompt:
      "Every approved project has a signed budget. Project Elm has a signed budget. What can you conclude?",
    options: [
      "Elm has approval.",
      "Its approval status is still unknown.",
      "Elm failed approval.",
      "The budget was signed after approval.",
    ],
    answer: 1,
    reference:
      "A signed budget is necessary for approval. The statement never says it is sufficient. An unsigned budget would rule out approval, but a signature alone cannot confirm it.",
  },
  {
    topic: "Correcting a mistake",
    prompt:
      "A model you shared internally counts one cost twice. Fixing it changes the recommendation. What is the most useful response?",
    options: [
      "Replace the file silently.",
      "Wait to see if anyone spots it.",
      "Alert recipients, quantify the impact and issue a clearly labelled correction.",
      "Keep the recommendation and adjust the assumptions.",
    ],
    answer: 2,
    reference:
      "Colleagues may be using the old conclusion already. Flag the change, document the corrected calculation and make the current version unambiguous.",
  },
];
