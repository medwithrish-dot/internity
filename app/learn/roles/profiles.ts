import { branches } from "../../../lib/branches.ts";
import { specialisms } from "../../../lib/specialisms.ts";
export type Profile = {
  purpose: string;
  routine: string;
  maths: string;
  question: string;
  solution: string;
  fit: string;
  project: string;
};

// Fictional junior assignments. The worked checks use only the assumptions in each prompt.
export const profiles: Record<string, Profile> = {
  ...Object.fromEntries([...specialisms, ...branches].map((s) => [s.id, s])),
  banking: {
    purpose:
      "Help a client decide whether to buy, sell or raise capital. Your team turns a price range and a deal timetable into advice for the board.",
    routine:
      "Pull comparable company figures from accounts, check the forecast against management’s assumptions, then update the valuation slides after the client call.",
    maths:
      "Spreadsheet modelling, discounted cash flow and valuation multiples. Explain how a change in growth or borrowing changes the value available to shareholders.",
    question:
      "A buyer offers 8 times £12m of operating earnings. Net debt is £21m. What remains for shareholders, ignoring fees?",
    solution:
      "The offer implies £96m for the operations. Deduct £21m to get £75m for equity. A £1m reduction in sustainable earnings cuts that answer by £8m at the same multiple.",
    fit: "You enjoy combining numbers and persuasive writing. A late change to the offer can mean rechecking every linked slide under time pressure.",
    project:
      "Build a one-page valuation for an imaginary distributor. Show a downside case and mark the assumptions that deserve a client question.",
  },
  "corporate-banking": {
    purpose:
      "Manage a company’s relationship with its bank. Your credit note helps decide how much the business could borrow and how repayment would work.",
    routine:
      "Update borrowing balances, check cash receipts against the forecast and ask the finance director about a delayed payment before revising the credit note.",
    maths:
      "Cash flow forecasts, interest cover and working capital. Use a spreadsheet to stress the amount and timing of receipts, then describe the remaining headroom.",
    question:
      "A firm generates £4.8m of annual operating profit against £1.2m interest. What happens to interest cover if profit falls 25%?",
    solution:
      "Cover starts at 4 times. Profit falls to £3.6m, so cover falls to 3 times. Ask when cash arrives because an annual profit figure can hide a monthly funding gap.",
    fit: "You follow a client over time and learn how it trades. Good relationships can make it harder to challenge a weak repayment case.",
    project:
      "Build a twelve-month cash forecast for a seasonal business and flag the lowest balance after moving customer receipts back one month.",
  },
  "corporate-finance": {
    purpose:
      "Help a company decide where to spend its capital. In this in-house example, the finance director needs a proposal covering the expected return and cash commitment.",
    routine:
      "Collect cost estimates from operations, check actual spend against budget, then explain to a manager how a slower launch changes the business case.",
    maths:
      "Discounted cash flow, payback and sensitivity analysis. Model incremental cash in a spreadsheet and separate unavoidable overheads from costs the decision changes.",
    question:
      "A project costs £100,000 now and returns £60,000 at each of the next two year ends. At a 10% discount rate, does it create value in the model?",
    solution:
      "£60,000 ÷ 1.1 plus £60,000 ÷ 1.1² gives about £104,132 today. After the upfront cost, the net present value is about £4,132. A small overrun could remove it.",
    fit: "You enjoy seeing a decision through to delivery. Different departments can present optimistic forecasts using inconsistent assumptions.",
    project:
      "Compare two proposals for a university society. Use a common time horizon, document every estimate and show where the preferred option changes.",
  },
  markets: {
    purpose:
      "Help institutional clients trade and manage the risk a desk takes on. Sales explains the available choices while a trader handles prices, execution and inventory.",
    routine:
      "Review overnight moves, summarise a key release for a salesperson and reconcile simulated orders against the position report before the desk handover.",
    maths:
      "Fast percentage changes, weighted prices and basis points. Work with market data and order records, keeping units and transaction costs visible.",
    question:
      "An order fills 300 units at £12.10 and 700 at £12.20. How far is the average from the initial £12.10 quote?",
    solution:
      "The total is £12,170 for 1,000 units. The £12.17 average is 7p above the quote, or £70 across the order. Weight by quantity because the fills differ in size.",
    fit: "You like quick decisions and concise updates. A price can move before a colleague has finished explaining the order.",
    project:
      "Record ten fictional fills and write a handover showing average price, volume, the biggest surprise and the remaining exposure.",
  },
  quant: {
    purpose:
      "Test whether a repeatable trading rule has an edge. Your analysis gives a researcher or trader evidence on returns, uncertainty and when a model breaks down.",
    routine:
      "Clean a time series, code a baseline, separate earlier training data from a later test period and explain why a promising result faded when costs were included.",
    maths:
      "Probability, distributions, conditional expectation and statistics. Use Python to simulate outcomes and measure how noisy estimates are.",
    question:
      "A simulated rule gains £3 with probability 0.4 and loses £1.50 otherwise. Each attempt costs 20p. What is its expected net result?",
    solution:
      "0.4 × £3 − 0.6 × £1.50 − £0.20 = £0.10 per attempt. That is an average over possible outcomes. A small error in the win probability could erase the edge.",
    fit: "You like abstract puzzles and experimental code. A statistically weak result can end a project after substantial work.",
    project:
      "Simulate 1,000 trials, repeat with fresh samples and chart the spread of outcomes. Explain how you prevented future observations influencing earlier decisions.",
  },
  research: {
    purpose:
      "Explain what drives a listed company’s earnings. Your forecast and research note help investors judge where expectations could prove wrong.",
    routine:
      "Read the latest results, reconcile new figures to your model, question a change in margins and prepare a concise note before an analyst call.",
    maths:
      "Growth rates, unit economics and forecast sensitivity. A spreadsheet links volume, price and costs so that a client can see which assumption moves profit most.",
    question:
      "Revenue rises from £80m to £88m while operating margin falls from 15% to 12%. Did operating profit grow?",
    solution:
      "Profit fell from £12m to £10.56m, a 12% decline despite 10% sales growth. Investigate costs or product mix before claiming that higher volume caused the margin change.",
    fit: "You enjoy reading deeply and defending an independent view. Results releases can require fast revisions to months of analysis.",
    project:
      "Write a one-page earnings preview with a base case, an opposing view and the next metric that could distinguish them.",
  },
  asset: {
    purpose:
      "Help manage a fund against an agreed mandate. Research feeds into choices about how much to hold and how those positions interact across the portfolio.",
    routine:
      "Review performance against the benchmark, investigate a large sector contribution and prepare a short risk summary for the portfolio manager.",
    maths:
      "Weighted returns, diversification and comparative risk. Use a portfolio spreadsheet or Python to distinguish the effect of position size from the return of an asset.",
    question:
      "A mock fund is 60% in one sector returning 5% and 40% in another losing 2%. Its benchmark earns 2%. How large is the gap?",
    solution:
      "The contributions are 3 and −0.8 percentage points. The fund returns 2.2%, beating the benchmark by 0.2 percentage points before fees. Check the mandate before judging the risk taken.",
    fit: "You enjoy balancing several competing ideas. A thoughtful decision can look poor over a short measurement period.",
    project:
      "Create a fictional fund report and trace each percentage point of return back to a holding. Identify two holdings exposed to the same risk.",
  },
  private: {
    purpose:
      "Assess whether buying and improving an unlisted business could create value for a fund. Prepare a case for an investment committee and identify evidence still needed.",
    routine:
      "Review a target’s forecasts, check customer concentration and model how cash generation changes the debt balance before drafting questions for management.",
    maths:
      "Acquisition multiples, debt repayment and annualised returns. Use a buyout model to separate operating improvement from a more generous exit valuation.",
    question:
      "A fund puts in £40m. Four years later its stake sells for £60m, with no other cash flows. Is that a 12.5% annual compounded return?",
    solution:
      "The money multiple is 1.5 times. Annual compounding gives 1.5 raised to one quarter minus one, about 10.7%. Dividing total growth by four ignores compounding.",
    fit: "You like investigating how a business operates. Several weeks of research may conclude with a decision to walk away.",
    project:
      "Model a small acquisition under three debt repayment scenarios. Write one paragraph challenging the assumption most favourable to the buyer.",
  },
  wealth: {
    purpose:
      "Help an adviser understand a family’s objectives, time horizon and need for cash. Prepare an accurate review document that the client can understand.",
    routine:
      "Reconcile balances and transfers, update the timeline of planned spending and prepare plain-language questions about any changed circumstances.",
    maths:
      "Compounding, inflation and cash-flow timing. A spreadsheet can illustrate how purchasing power changes while a client record keeps the assumptions traceable.",
    question:
      "A fictional account grows 5% while prices rise 3% over the same year. How much does its purchasing power grow?",
    solution:
      "Divide 1.05 by 1.03 and subtract one to get about 1.94%. The two percentage point difference is a useful approximation. Explain which measure the illustration uses.",
    fit: "You enjoy translating technical ideas into everyday language. A client’s priorities can conflict, and sensitive conversations require tact.",
    project:
      "Turn a fictional statement into a one-page review separating deposits, market movements, fees and withdrawals. Test whether a reader can find each.",
  },
  consulting: {
    purpose:
      "Help a client decide how to improve performance. Turn a broad question such as falling profits into a set of explanations you can check and an action the client could take.",
    routine:
      "Interview store managers, analyse a sales extract, then reconcile their explanations with the numbers before presenting a recommendation to the project lead.",
    maths:
      "Estimation, percentages, break-even and weighted averages. Use spreadsheets to test hypotheses and slides to show the one comparison that changes the decision.",
    question:
      "A shop runs 20 days a month. Extra staffing costs £3,000 monthly and generates £5 contribution per additional order. How many extra orders per day cover it?",
    solution:
      "£3,000 ÷ £5 = 600 more orders a month, or 30 a day. Check whether queues turn away that many customers and whether additional capacity exists elsewhere.",
    fit: "You like switching industries and presenting a view. Clients can disagree about the problem before you even begin to analyse it.",
    project:
      "Investigate a queue on campus. Measure arrival and service rates, propose a low-cost experiment and identify one unintended consequence.",
  },
  "tech-consulting": {
    purpose:
      "Help a client change how a service works through technology. Translate user needs into requirements and a delivery plan that engineers and business teams can both test.",
    routine:
      "Map the existing process in a workshop, compare proposed data fields with old records and agree acceptance checks with the operations manager.",
    maths:
      "Cost comparisons, time estimates and data reconciliation. Combine process diagrams, spreadsheets and Python checks to reveal exceptions a new system must handle.",
    question:
      "A migration has 80,000 records. A sample of 400 contains 10 incompatible entries. How much manual review might be needed at three minutes each?",
    solution:
      "The sample suggests 2.5%, or about 2,000 records. At three minutes each that is 100 hours. Check older record formats before assuming the sample represents the full archive.",
    fit: "You enjoy explaining concepts across teams. A technically sound design can still fail if staff cannot use it in their everyday work.",
    project:
      "Map an event booking process. Describe the old and new ways of handling cancellations and write three tests a receptionist could run.",
  },
  accounting: {
    purpose:
      "Prepare financial information managers can rely on. Check that transactions reach the correct accounts and periods, and explain unusual balances at the monthly close.",
    routine:
      "Match bank receipts to invoices in the ledger, investigate unmatched entries and prepare an adjustment with supporting evidence for review.",
    maths:
      "Double-entry bookkeeping, accruals and reconciliations. Use accounting software and spreadsheet lookups to trace each amount back to a document.",
    question:
      "A customer pays £9,000 in advance for nine equal monthly services. Two have been delivered by year end. How much revenue has been earned on that assumption?",
    solution:
      "Each month contributes £1,000. Recognise £2,000 for work delivered, leaving £7,000 relating to future services. The £9,000 receipt is a separate cash movement.",
    fit: "You like making a complex record add up. Month-end deadlines and missing evidence can make routine work demanding.",
    project:
      "Build a fictional cash book and bank statement, introduce a duplicate and a timing difference and prepare a reconciliation explaining both.",
  },
  audit: {
    purpose:
      "Examine whether a client’s reported figures have adequate evidence behind them. Your working papers help an independent audit team assess the risk of a significant error.",
    routine:
      "Select transactions, trace invoices to delivery evidence, follow up exceptions with the client and document what the test can and cannot establish.",
    maths:
      "Sampling, materiality and analytical comparisons. Use spreadsheets or data tools to identify unusual entries, then examine original records and control evidence.",
    question:
      "Two invoices in a targeted sample of 25 unusually large invoices have missing approvals. Is the approval failure rate across the entire ledger 8%?",
    solution:
      "Two out of 25 is 8% in the sample. The selection favoured unusually large invoices, so it cannot establish the rate for the rest. Investigate both exceptions and reconsider testing.",
    fit: "You enjoy asking how someone knows a figure is right. Maintaining professional curiosity can be difficult when responses are slow and deadlines are close.",
    project:
      "Make a test sheet for a mock sales ledger. Record the assertion, selected items, evidence obtained, exceptions and a conclusion a reviewer can follow.",
  },
  tax: {
    purpose:
      "Help a client understand how a set of tax rules affects a transaction or filing. Build a calculation the team can review and flag issues needing specialist input.",
    routine:
      "Reconcile accounts to a calculation, check the version and date of the relevant guidance, and ask a client for evidence supporting an adjustment.",
    maths:
      "Percentages, bands and timing differences. A spreadsheet records each step while a research note links the assumptions to the relevant rule and period.",
    question:
      "In a fictional exercise the first £20,000 is taxed at 10% and the remainder at 25%. What is the effective rate on £50,000?",
    solution:
      "The two amounts are £2,000 and £7,500. Divide £9,500 by £50,000 for an effective rate of 19%. Only the next pound falls wholly into the 25% band.",
    fit: "You enjoy precise reading as much as arithmetic. A small change in facts or dates can require reworking the calculation.",
    project:
      "Invent a two-band levy and test amounts either side of its threshold. Explain the difference between the average and marginal rate in plain English.",
  },
  deals: {
    purpose:
      "Investigate a business for a potential buyer or seller. Your diligence report shows what reported earnings include and where a buyer might need more evidence.",
    routine:
      "Reconcile management accounts to annual figures, compare monthly working capital and challenge proposed one-off adjustments with the seller’s finance team.",
    maths:
      "Margin analysis, earnings adjustments and working capital. Use spreadsheet tables to trace movements by product and month instead of accepting a single annual total.",
    question:
      "Reported profit is £2m including a £300,000 one-off gain and a £100,000 exceptional closure cost. What is recurring profit if both are genuinely exceptional?",
    solution:
      "Subtract the unusual gain and add back the unusual cost. Recurring profit is £1.8m. Check prior years for similar closures before treating this one as exceptional.",
    fit: "You like finding what a headline number conceals. Data can arrive late, incomplete or under different definitions across the target’s divisions.",
    project:
      "Recreate a small profit bridge from monthly records. Give each adjustment an evidence reference and show the effect of rejecting the largest one.",
  },
  actuarial: {
    purpose:
      "Estimate uncertain future payments for insurers or pension schemes. Explain the assumptions behind a forecast and how much a different experience could change it.",
    routine:
      "Validate a claims extract, compare actual payments with an earlier forecast, investigate unusual cohorts and present a range to a senior actuary.",
    maths:
      "Probability, distributions, present value and statistical modelling. Use Python or spreadsheets to model both how often claims arise and how large they are.",
    question:
      "For 5,000 policies, expected frequency is 0.04 claims per policy and mean cost is £900. What if frequency rises 10% and severity rises 5%?",
    solution:
      "Baseline expected cost is 5,000 × 0.04 × £900 = £180,000. Multiply by 1.10 and 1.05 to get £207,900, a 15.5% increase. Check whether the policy mix has changed.",
    fit: "You enjoy developing mathematical models and explaining limitations. Professional study can run alongside work, and claims may take years to settle.",
    project:
      "Model claims for three fictional cohorts. Change one assumption at a time and explain which uncertainty the insurer should investigate first.",
  },
  insurance: {
    purpose:
      "Assess whether an insurer should accept a particular risk and on what terms. An underwriting file records the exposure, pricing rationale and any referral needed.",
    routine:
      "Read a broker’s proposal, check past claims and compare the requested cover with agreed limits before drafting questions for the underwriter.",
    maths:
      "Loss ratios, expected costs and percentage changes. Combine claims histories and pricing tools with judgement about unusual features of the proposed cover.",
    question:
      "A fictional book earns £600,000 in premiums, incurs £390,000 of claims and £150,000 of expenses. How much can claims rise before underwriting breaks even?",
    solution:
      "Premiums less expenses leave £450,000 for claims, or £60,000 above the current amount. That is about 15.4% of £390,000. This ignores investment income and other costs.",
    fit: "You like balancing quantitative evidence and negotiation. Historic claims may say little about a new activity the applicant wants covered.",
    project:
      "Write a one-page risk summary for a fictional events organiser. List the missing details most likely to change your assessment and explain each choice.",
  },
  risk: {
    purpose:
      "Identify how a bank or business could suffer losses and challenge exposures against agreed limits. Escalate concentrations and weak controls to the people responsible.",
    routine:
      "Investigate a dashboard alert, check that related borrowers are grouped correctly and write a short update on how the position changes under stress.",
    maths:
      "Probability, expected loss and stress scenarios. Use spreadsheets or Python to reconcile exposures before modelling how severe losses could be under different conditions.",
    question:
      "A £4m exposure has a 3% chance of default over a year and a 40% loss if default occurs. What if that chance doubles?",
    solution:
      "Simple expected loss rises from £48,000 to £96,000. The loss in an actual default under the stated assumption is £1.6m, so an average alone cannot describe the downside.",
    fit: "You enjoy questioning confident assumptions. You may have to explain an unpopular limit to people trying to win new business.",
    project:
      "Group a fictional loan book by parent and industry. Show how a sector-wide shock could affect several apparently separate borrowers.",
  },
  software: {
    purpose:
      "Build and maintain features people rely on. A small, reviewed code change includes tests, a clear explanation and a way to check the result after release.",
    routine:
      "Reproduce a bug, agree expected behaviour with product, implement a fix and respond to a teammate’s code review before checking the rollout.",
    maths:
      "Logic, data structures and algorithm complexity. Use Python with Git and automated tests. More specialised fields can demand additional maths.",
    question:
      "A program checks every distinct unordered pair of 1,000 bookings for a clash. How many comparisons does that make, and what could reduce the work?",
    solution:
      "1,000 × 999 ÷ 2 = 499,500 pairs. For one room, sort by start time and scan for overlap with the latest end seen. Decide whether touching time slots count as clashes.",
    fit: "You enjoy debugging and changing an idea after feedback. Much of the job involves understanding existing code and edge cases.",
    project:
      "Write a booking checker in Python. Add tests for overlapping, adjacent and invalid times, then compare a simple and a faster approach.",
  },
  data: {
    purpose:
      "Answer a decision-maker’s question with reliable data. The output might be a dashboard or a short recommendation explaining why a metric changed.",
    routine:
      "Agree what counts as an active user, combine records in Python, check for duplicated rows and walk a product manager through the result.",
    maths:
      "Rates, distributions, sampling and uncertainty. Use Python to clean data, plot changes over time and test whether differences in the sample could explain a trend.",
    question:
      "A campaign generated 100 sign-ups from 500 visits. Another generated 45 from 100. What is the combined conversion rate?",
    solution:
      "Use 145 sign-ups from 600 visits, about 24.2%. A simple mean of 20% and 45% gives 32.5% because it gives equal weight to unequal groups.",
    fit: "You like finding explanations in messy records. A seemingly simple question can require negotiating several definitions of the same metric.",
    project:
      "Create a sign-up funnel from sample events. Specify the denominator at every step and show how repeat visits affect the result.",
  },
  ai: {
    purpose:
      "Build a prediction system and show when it can be trusted. A model evaluation should connect technical performance to the cost of different mistakes.",
    routine:
      "Inspect labels, train a simple baseline, evaluate on unseen data and review examples of failure with the team who would act on a prediction.",
    maths:
      "Probability, linear algebra, calculus and optimisation. Python and numerical libraries help with training, while versioned data and evaluation scripts make results reproducible.",
    question:
      "A model flags 80 items. Of those, 60 really need review. There are 120 items needing review overall. What are precision and recall?",
    solution:
      "Precision is 60 ÷ 80 = 75%. Recall is 60 ÷ 120 = 50%. The model misses half the relevant items, so ask whether reviewers could handle more alerts at a lower threshold.",
    fit: "You enjoy experiments and learning from errors. An impressive result on historical data may disappear when customers change behaviour.",
    project:
      "Classify fictional support requests. Compare a keyword rule with a simple model, reserve unseen examples and describe two failure patterns.",
  },
  product: {
    purpose:
      "Decide which user problem deserves attention and how to tell whether a change helped. A product brief gives designers and engineers a shared goal and boundaries.",
    routine:
      "Read user feedback, inspect a funnel with an analyst, agree a small release with engineering and explain the trade-off to another team waiting for work.",
    maths:
      "Conversion, retention and experiment design. Combine product analytics and spreadsheets with interviews and prototypes. Set a guardrail so a local improvement cannot mask wider harm.",
    question:
      "Version A gets 300 users to start a task and 60% finish. Version B gets 400 to start and 50% finish. Which delivers more completions for equal traffic?",
    solution:
      "A delivers 180 and B delivers 200. B wins on completed tasks but has more unfinished journeys. Check whether those exits indicate confusion before deciding on a rollout.",
    fit: "You like making trade-offs with incomplete information. You must explain why good ideas sometimes wait and adapt when evidence changes.",
    project:
      "Prototype two sign-up journeys. Ask volunteers to attempt the same task, describe where each version failed and propose a measurable improvement.",
  },
  security: {
    purpose:
      "Help an organisation protect its information and respond to suspicious events. Your incident note separates observed facts from possible explanations and identifies who should act.",
    routine:
      "Review defensive alerts, check access against approved job roles and document evidence for an incident lead. Follow the organisation’s escalation procedure.",
    maths:
      "Logic, base rates and risk prioritisation. Logs and access reviews matter more in this example than advanced mathematics. A spreadsheet can reveal recurring false alarms.",
    question:
      "Of 200 alerts reviewed, 12 were confirmed issues. If that rate held across 750 alerts, how many confirmed issues would you expect?",
    solution:
      "12 ÷ 200 = 6%, so about 45 in 750. Check whether the sample over-represented urgent alerts and whether detection rules changed before using this estimate to plan staffing.",
    fit: "You like careful investigation and documenting uncertainty. Time-sensitive reports must stay accurate even when the evidence is incomplete.",
    project:
      "Use fictional staff roles to build an access matrix. Identify unnecessary permissions and explain how a reviewer could verify that required work still functions.",
  },
  cloud: {
    purpose:
      "Keep services available at an acceptable cost. Your team plans capacity, automates changes and checks that recovery procedures work when a component fails.",
    routine:
      "Inspect latency and error charts, review a configuration change and rehearse a restore in a test environment before updating the operational guide.",
    maths:
      "Rates, percentiles, capacity and availability calculations. Monitoring tools and scripts help distinguish occasional slow requests from a sustained issue.",
    question:
      "A service targets 99.9% availability over 30 days, measured by minutes. After 30 minutes of downtime, how much allowance remains?",
    solution:
      "30 days contain 43,200 minutes. A 0.1% allowance is 43.2 minutes, leaving 13.2. Confirm whether planned maintenance counts and whether the target actually uses time or requests.",
    fit: "You enjoy joining software behaviour to physical limits. Incidents may interrupt planned work, and on-call responsibilities vary by team.",
    project:
      "Model an hourly traffic peak. Chart spare capacity, estimate costs and state how you would verify recovery after losing one instance.",
  },
  fintech: {
    purpose:
      "Connect the user experience of moving money with payment operations. A transaction report might explain why an apparent payment success has yet to appear in a settlement file.",
    routine:
      "Reconcile payment references, examine failed or repeated events and agree with support how to communicate an uncertain status to customers.",
    maths:
      "Integer arithmetic, percentages and reconciliation. Use Python to track money in pence in a sample ledger. Test time zones, rounding, refunds and duplicate messages.",
    question:
      "A mock ledger has 1,200 successful payments averaging £15. The provider keeps 20p each and deducts £350 of refunds. What payout would you expect?",
    solution:
      "Gross receipts are £18,000. Deduct £240 of fees and £350 of refunds to get £17,410. A discrepancy may reflect batch timing, so compare transaction references before explaining it.",
    fit: "You enjoy working across engineering, operations and customer support. A small rounding or timing error can affect thousands of records.",
    project:
      "Create two fictional payment files. Reconcile them by reference and report duplicate, delayed and unmatched entries separately.",
  },
  law: {
    purpose:
      "Work with a supervising solicitor to help an organisation decide what to do about a business problem. A trainee turns scattered background material into a clear note for the team.",
    routine:
      "Check a client brief, research a narrowly defined question and mark up inconsistencies between two drafts before asking a supervisor which points need escalation.",
    maths:
      "Precise reading, logical inference, dates and commercial arithmetic. Use document comparison, research databases and checklists. A small change to a definition can matter more than a long calculation.",
    question:
      "A fictional schedule charges £80 per day after a three-day grace period, capped at £400. What amount appears in the briefing after nine complete days of delay?",
    solution:
      "Six chargeable days suggest £480, limited by the fictional cap to £400. State the assumptions and ask the supervisor to confirm the counting rule, exceptions and underlying records.",
    fit: "You enjoy turning difficult material into clear writing. Detailed document checks and multiple rounds of revision require patience.",
    project:
      "Compare two mock supply schedules. Write a six-line note identifying the main difference, the client affected and the question to ask next.",
  },
  "corporate-law": {
    purpose:
      "Support companies buying, selling or reorganising a business. Help the deal team track what has to be checked, agreed and signed before the parties can complete.",
    routine:
      "Read key contracts in a secure document collection, record issues in a diligence report and chase outstanding decisions on a completion checklist.",
    maths:
      "Ownership percentages, purchase price adjustments and commercial reasoning. Spreadsheet trackers and version control help keep drafts, agreed terms and approvals consistent.",
    question:
      "A founder owns 60 of 100 shares. The company issues 50 new shares to an investor. What percentage does the founder hold afterwards?",
    solution:
      "The total becomes 150 and the founder still holds 60, giving 40%. Check whether all shares have equal voting rights before saying anything about voting control.",
    fit: "You enjoy coordinating people towards a clear deadline. One late approval can hold up work across several teams.",
    project:
      "Prepare a mock purchase checklist. List five documents, an owner for each and an issue that would require a senior decision before completion.",
  },
  disputes: {
    purpose:
      "Help a team establish what happened in a disagreement and what evidence supports each side. Prepare chronologies, document summaries and questions for the supervising lawyer.",
    routine:
      "Compare witness accounts with dated messages, index the relevant documents and draft a neutral summary separating facts from allegations.",
    maths:
      "Timeline reasoning, cost comparisons and careful treatment of uncertainty. Use document search and chronology tables, linking each statement to its source.",
    question:
      "A claim schedule includes £18,000 in replacement costs and £9,000 in other costs. The other figure already contains £3,000 of those replacement invoices. What total is supported before other checks?",
    solution:
      "£18,000 + £9,000 − £3,000 = £24,000 after removing the overlap. That reconciles the schedule. It does not establish responsibility or what anyone is entitled to recover.",
    fit: "You like reconstructing events and testing competing explanations. A convincing account can change when one overlooked document appears.",
    project:
      "Write a chronology from five invented emails. Add a column for the strongest competing interpretation and a document that would settle each disputed point.",
  },
  "public-law": {
    purpose:
      "Support a team examining how a public body makes decisions. Summarise the evidence, affected groups and unresolved questions so a supervisor can assess the process.",
    routine:
      "Review a decision record, trace claims to consultation responses, compare document versions and prepare questions about missing evidence for a policy meeting.",
    maths:
      "Logical reasoning, interpretation of survey data and attention to procedural order. A source table makes it easier to distinguish a measured effect from an assumption.",
    question:
      "A consultation has 600 responses from a population of 12,000. Of those responses, 420 support a proposal. Can the brief say that 70% of residents support it?",
    solution:
      "70% of respondents supported it. Only 5% of the population responded, and volunteers may differ from others. Give both quantities and flag which groups may be under-represented.",
    fit: "You enjoy weighing evidence from different perspectives. The reasoning behind a decision needs to remain clear even when the evidence is contested.",
    project:
      "Compare two fictional consultation summaries. Rewrite a headline that overstates the evidence and identify whose experience is missing.",
  },
  civil: {
    purpose:
      "Help plan infrastructure that people use, such as stations, roads or drainage. Prepare designs and supporting calculations for review by responsible engineers.",
    routine:
      "Check survey data against a drawing, estimate quantities, mark a conflict with another discipline and update the project team before the next design review.",
    maths:
      "Geometry, trigonometry, mechanics and fluid flow. Combine drawings, computer-aided design and spreadsheets while checking units, scale and the assumptions behind any model.",
    question:
      "A concept drawing shows a 120 m path rising uniformly by 3 m over its horizontal distance. What is the average gradient, and what would the rise be over 20 m?",
    solution:
      "Rise divided by horizontal distance gives 3 ÷ 120 = 2.5%, or 1 in 40. Over 20 m that gives 0.5 m. A real survey is needed to identify local variation.",
    fit: "You like seeing work take physical form. Site conditions, public needs and environmental constraints may force several redesigns.",
    project:
      "Sketch two possible walking routes across campus. Compare distance and elevation from sample data, label uncertainties and propose what to measure on site.",
  },
  mechanical: {
    purpose:
      "Design, analyse or test moving parts, products and machines. Hand a reviewer a model, drawing or test report showing whether a design meets its requirements.",
    routine:
      "Update a component model, discuss manufacturing constraints with a technician, compare measured and predicted behaviour and document the next prototype change.",
    maths:
      "Mechanics, energy, calculus and material behaviour. Computer-aided design, simulations and test data work together. Check a model with a simple hand calculation.",
    question:
      "A tabletop model receives 240 J in a cycle and delivers 180 J of useful work. How efficient is it and where might the rest have gone?",
    solution:
      "Useful work divided by energy supplied gives 75% efficiency. The remaining 60 J may include heat, sound or stored energy. Check the measurement boundary before assigning the whole difference to friction.",
    fit: "You enjoy making and testing tangible things. A design that performs beautifully in a model can still be expensive or difficult to manufacture.",
    project:
      "Model an everyday mechanism, predict one aspect of its behaviour, then compare that prediction with recorded observations and explain any mismatch.",
  },
  electrical: {
    purpose:
      "Develop electrical or electronic systems and check that components work together. A design note links the required behaviour to calculations, diagrams and measured results.",
    routine:
      "Review a circuit diagram, simulate a signal, compare logged values with predicted performance and discuss discrepancies with the firmware or test team.",
    maths:
      "Algebra, circuit theory, complex numbers and signal analysis. Use a simulator and a plotting tool to compare waveforms, tolerances and timing.",
    question:
      "A simulated logger records 250 samples each second for five minutes. Each sample uses two bytes. How much space does the raw data occupy?",
    solution:
      "Five minutes is 300 seconds, giving 75,000 samples and 150,000 bytes. That is 150 decimal kilobytes before timestamps, headers and other overheads.",
    fit: "You enjoy relating invisible signals to real behaviour. A tiny timing mismatch can take careful comparison across hardware and software to diagnose.",
    project:
      "Generate a sample signal in a spreadsheet or Python. Plot it at two sampling rates and explain what information the coarser plot hides.",
  },
  chemical: {
    purpose:
      "Help turn raw materials into products consistently and efficiently. A process diagram and balance sheet show what enters, what leaves and where energy is used.",
    routine:
      "Review operating trends, reconcile measured flows and discuss an unexpected change in yield with a process engineer before proposing further checks.",
    maths:
      "Mass and energy balances, thermodynamics, calculus and statistics. Use process simulation and spreadsheets to check whether readings make physical sense.",
    question:
      "A fictional juice plant receives 500 kg of blend. It removes 100 kg of water and fills 380 kg into bottles. If nothing else leaves, how much remains inside?",
    solution:
      "500 − 100 − 380 = 20 kg remains in the system. Before describing that as waste, check the opening amount, measurement accuracy and material still held in equipment.",
    fit: "You enjoy tracing several connected processes. Equipment, energy costs and product quality can pull proposed improvements in different directions.",
    project:
      "Draw a flow diagram for a fictional drinks plant. Reconcile a day’s inputs and outputs and estimate how measurement error changes the unexplained balance.",
  },
  aerospace: {
    purpose:
      "Work on the performance, design or verification of aircraft and related systems. A technical report needs to show how evidence supports a requirement and where uncertainty remains.",
    routine:
      "Review test conditions, compare a predicted result with measured data and prepare a chart explaining the difference to a multidisciplinary design team.",
    maths:
      "Mechanics, vectors, fluid dynamics and numerical methods. Plot simulated data in Python to compare runs under consistent conditions.",
    question:
      "Two model tests give drag readings of 12 N and 15 N. The second run was at a higher speed. Can you call the second design 25% worse?",
    solution:
      "The measured force rose 25%, but the conditions also changed. Repeat at a common speed or compare properly normalised results with consistent reference conditions before attributing the difference to design.",
    fit: "You enjoy precise physical modelling and rigorous documentation. Reaching a conclusion can require repeated reviews across specialisms.",
    project:
      "Use simulated test records to compare two model shapes. Graph like-for-like runs and note which conclusion becomes unreliable when conditions change.",
  },
  systems: {
    purpose:
      "Connect the teams responsible for different parts of a product. Trace user needs into requirements, interfaces and evidence that the assembled system does what was promised.",
    routine:
      "Clarify an ambiguous requirement, update a diagram of connected components and review an integration test with engineers from both sides of an interface.",
    maths:
      "Logic, probability, timing budgets and modelling. Requirements tables and interface diagrams show how a local change can affect the whole service.",
    question:
      "A display must update within 500 ms. The sensor, network and display can each take up to 140, 210 and 180 ms in sequence. Is the deadline guaranteed?",
    solution:
      "The stated bounds add to 530 ms, 30 ms above the target. The figures do not prove the deadline will always be missed. Check whether all three worst cases can coincide.",
    fit: "You enjoy seeing how the pieces fit together. Ambiguity about who owns each boundary can slow down progress.",
    project:
      "Map a parcel tracking service from scan to notification. Write three measurable requirements and a test for a delayed or duplicated message.",
  },
};

export function comparisonPair(
  primary?: string,
  secondary?: string,
): [string, string] {
  const left =
    typeof primary === "string" && Object.hasOwn(profiles, primary)
      ? primary
      : "banking";
  if (
    typeof secondary === "string" &&
    secondary !== left &&
    Object.hasOwn(profiles, secondary)
  )
    return [left, secondary];
  const peer = branches.find((b) => b.id === left)?.peer;
  if (peer) return [left, peer];
  const pairs = [
    ...specialisms.map((s) => [s.id, s.peer]),
    ["banking", "markets"],
    ["corporate-banking", "risk"],
    ["corporate-finance", "deals"],
    ["quant", "actuarial"],
    ["research", "asset"],
    ["private", "wealth"],
    ["consulting", "tech-consulting"],
    ["accounting", "audit"],
    ["tax", "accounting"],
    ["insurance", "actuarial"],
    ["software", "product"],
    ["data", "ai"],
    ["security", "cloud"],
    ["fintech", "product"],
    ["law", "corporate-law"],
    ["disputes", "public-law"],
    ["civil", "mechanical"],
    ["electrical", "systems"],
    ["chemical", "mechanical"],
    ["aerospace", "systems"],
  ];
  const pair = pairs.find((row) => row.includes(left));
  return [left, pair?.find((id) => id !== left) ?? "banking"];
}
