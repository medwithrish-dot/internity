import type { Field } from "../app/mocks/paths.ts";
export const paths = [
  {
    id: "pensions",
    name: "Pensions actuarial",
    role: "insurance",
    peer: "life-actuarial",
    firms: ["WTW", "LCP", "Mercer", "Hymans Robertson"],
    focus: "scheme funding and future benefit payments",
    purpose:
      "Help pension trustees understand whether the assets they hold can cover promised benefits as members retire.",
    routine:
      "Reconcile membership changes, project payments by year and explain how the funding position moved since the last review.",
    maths:
      "Discount future payments and compare the effect of changes in longevity and investment returns.",
    fit: "You enjoy explaining uncertainty to a committee. Valuations can involve long cycles of detailed data checks.",
    project:
      "Build a fictional pension payment schedule and show how two discount rates change the funding gap.",
    example:
      "Modelled ten years of synthetic benefit payments and isolated the effect of a one-point change in the discount rate.",
    story:
      "When did you persuade someone to consider a consequence several years away?",
    question:
      "A scheme holds bonds and its estimated liabilities rise when yields fall. Does the funding gap necessarily grow?",
    solution:
      "Bond values may rise too. Compare the change in assets with the change in liabilities and check how closely their payment dates match.",
  },
  {
    id: "life-actuarial",
    name: "Life insurance actuarial",
    role: "insurance",
    peer: "pensions",
    firms: ["Aviva", "Legal & General", "Royal London", "Phoenix Group"],
    focus: "mortality, policy lapses and long-term cash flows",
    purpose:
      "Estimate how protection and savings policies perform as customers die, change cover or stop paying premiums.",
    routine:
      "Compare claims with the mortality assumptions, separate new business from renewals and explain unexpected movements.",
    maths:
      "Use conditional survival probabilities and discount the expected cash flows for each policy year.",
    fit: "You like long-horizon modelling and careful validation. A small assumption change can affect many reporting periods.",
    project:
      "Compare the expected payments on two simplified term assurance portfolios with different age mixes.",
    example:
      "Built a survival table from fictional cohorts and separated changes in policy count from changes in mortality.",
    story:
      "Describe a forecast you revised after the population you were studying changed.",
    question:
      "Deaths rose by 10% after the business grew by 20%. Has the mortality rate necessarily fallen in every age group?",
    solution:
      "No. Aggregate exposure and age mix can change together. Compare deaths per year of exposure within each age band first.",
  },
  {
    id: "gi-pricing",
    name: "General insurance (P&C) pricing",
    role: "insurance",
    peer: "gi-reserving",
    firms: ["Admiral", "Direct Line Group", "Aviva", "Zurich"],
    focus: "claim frequency, severity and renewal prices",
    purpose:
      "Estimate the expected cost of insuring a home or vehicle and explain what drives a proposed change in price.",
    routine:
      "Clean policy records, group comparable risks, check recent claim sizes and test a proposed price against a separate sample.",
    maths:
      "Multiply claims per insured year by average cost per claim. Allow separately for expenses and uncertainty.",
    fit: "You enjoy testing models on new observations. Pricing decisions can move faster than the claims data develops.",
    project:
      "Create a fictional motor portfolio and compare two pricing rules on a held-out period.",
    example:
      "Separated claim frequency from repair inflation in a simulated motor portfolio and tested the model on later months.",
    story:
      "Tell me about a pattern that disappeared after you compared similar groups.",
    question:
      "Average claim cost fell but loss per policy rose. What would you check before adjusting renewal prices?",
    solution:
      "Check claims per policy year. Higher frequency can outweigh lower severity. Review changes in cover and exposure mix before recommending a price.",
  },
  {
    id: "gi-reserving",
    name: "Property & casualty (P&C) reserving",
    role: "insurance",
    peer: "gi-pricing",
    firms: ["WTW", "Allianz", "AXA", "EY"],
    focus: "claims development and unpaid losses",
    purpose:
      "Estimate how much remains to be paid on past events, including claims that have yet to be reported.",
    routine:
      "Build a triangle of payments by accident year, investigate unusual development and reconcile estimates with finance.",
    maths:
      "Apply development factors to cumulative payments. Deduct payments already made to estimate the outstanding amount.",
    fit: "You like tracing numbers back to records. Reporting deadlines can make small unexplained differences urgent.",
    project:
      "Build a paid claims triangle and back-test the estimate against one hidden diagonal.",
    example:
      "Estimated unpaid claims from a synthetic triangle and traced a forecast miss to faster settlement in the latest year.",
    story:
      "When did you identify a change in process that made two reporting periods hard to compare?",
    question:
      "A claims team clears a backlog and paid losses jump. Must the ultimate cost have increased?",
    solution:
      "Faster settlement changes payment timing. Review open claims, incurred losses and comparable older groups before increasing the ultimate estimate.",
  },
  {
    id: "specialty-insurance",
    name: "Specialty insurance actuarial",
    role: "insurance",
    peer: "reinsurance",
    firms: ["Beazley", "Hiscox", "Chubb", "Brit"],
    focus: "low-frequency risks and concentrated exposures",
    purpose:
      "Help underwriters price unusual risks such as cargo, event cancellation and specialist commercial property.",
    routine:
      "Review policy limits, find common exposures across contracts and challenge assumptions when historical claims are sparse.",
    maths:
      "Model a range of loss scenarios, applying deductibles, limits and the insurer’s participation in each contract.",
    fit: "You like combining numerical evidence with underwriter judgement. Sparse records can make a single estimate misleading.",
    project:
      "Model three event cancellations and identify contracts exposed to the same venue closure.",
    example:
      "Mapped common venue exposure across a simulated portfolio and compared total payouts before and after policy limits.",
    story:
      "Tell me about a decision you made with little data and how you communicated uncertainty.",
    question:
      "Two policies insure different events at the same venue. Why might modelling their claims independently understate risk?",
    solution:
      "One closure could cancel both events. Model a shared disruption, then check exclusions, deductibles and limits on each policy.",
  },
  {
    id: "reinsurance",
    name: "Reinsurance actuarial",
    role: "insurance",
    peer: "specialty-insurance",
    firms: ["Swiss Re", "Munich Re", "Aon", "Gallagher Re"],
    focus: "loss layers and risk transfer",
    purpose:
      "Help insurers compare the cost of transferring large losses with the volatility they would retain themselves.",
    routine:
      "Check ceded claim records, model alternative attachment points and prepare loss summaries for renewal discussions.",
    maths:
      "Apply a loss threshold before a layer limit. Check whether protection resets per event or applies across the year.",
    fit: "You enjoy contract detail and extreme scenarios. Renewal seasons can concentrate a lot of work into a few weeks.",
    project:
      "Compare two reinsurance layers against a simulated series of independent storms and a single major storm.",
    example:
      "Tested three loss layers against fictional storms and explained how event grouping changed retained losses.",
    story:
      "When did you discover that a definition changed the outcome of your analysis?",
    question:
      "Why can one loss of £12m produce a different recovery from two separate losses of £6m under per-event cover?",
    solution:
      "Each event faces its own threshold. With a £5m threshold and ample limit, one loss recovers £7m while two recover £2m in total.",
  },
  {
    id: "health-actuarial",
    name: "Health insurance actuarial",
    role: "insurance",
    peer: "life-actuarial",
    firms: ["Bupa", "AXA", "Vitality", "Aviva"],
    focus: "treatment utilisation and medical cost inflation",
    purpose:
      "Estimate how changes in treatment use and provider fees affect the expected cost of a health insurance plan.",
    routine:
      "Group claims by service, compare visits per member and separate treatment price changes from shifts in membership.",
    maths:
      "Use member months for exposure and break cost trends into frequency, unit price and treatment mix.",
    fit: "You like interpreting messy service data. Changes in provider networks can make past years hard to compare.",
    project:
      "Compare the cost of two imaginary provider networks under the same treatment mix.",
    example:
      "Standardised monthly cost per member in a synthetic claims file and separated fee increases from additional visits.",
    story:
      "Describe a time you chose a fairer denominator and changed a decision.",
    question:
      "A provider offers a 5% discount while visits rise 10%. With the same treatment mix, does spending fall?",
    solution:
      "Multiply 0.95 by 1.10 to get 1.045. Total spending rises by 4.5% before allowing for other changes.",
  },
  {
    id: "capital-actuarial",
    name: "Actuarial capital modelling",
    role: "insurance",
    peer: "reinsurance",
    firms: ["Lloyd’s", "Hiscox", "Aviva", "WTW"],
    focus: "stress scenarios and diversification",
    purpose:
      "Assess how much financial strain an insurance portfolio might face if several adverse events happen together.",
    routine:
      "Run stress scenarios, compare contributions by risk type and document which assumptions drive the worst outcomes.",
    maths:
      "Combine losses under alternative dependence assumptions and explain why a percentile is different from an average.",
    fit: "You enjoy challenging models and explaining tail risk. Extreme outcomes have limited data for validation.",
    project:
      "Stress a fictional portfolio under simultaneous claims inflation and investment losses.",
    example:
      "Compared joint and separate stress losses across two books and reported how the assumed dependence changed capital needs.",
    story:
      "Tell me about a time you challenged an optimistic assumption despite pressure to accept it.",
    question:
      "Can the sum of two divisions’ standalone stress estimates be treated as the combined stress without further checks?",
    solution:
      "Check whether the scenarios coincide and whether exposures overlap. Revalue both divisions under the same joint scenario and reconcile any shared losses.",
  },
] satisfies Array<{
  id: string;
  name: string;
  role: Field;
  peer: string;
  firms: string[];
  focus: string;
  purpose: string;
  routine: string;
  maths: string;
  fit: string;
  project: string;
  example: string;
  story: string;
  question: string;
  solution: string;
}>;
