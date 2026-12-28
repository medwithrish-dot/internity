import { branches } from "../../../lib/branches.ts";
import { specialisms } from "../../../lib/specialisms.ts";
export const roleAdvice: Record<string, { lead: string; example: string }> = {
  ...Object.fromEntries(
    [...specialisms, ...branches].map((s) => [
      s.id,
      {
        lead:
          "Show how you approached " +
          s.focus +
          ". " +
          s.maths +
          " Name your contribution and the evidence behind the decision.",
        example: s.example,
      },
    ]),
  ),
  banking: {
    lead: "Name the transaction question, the comparison you chose and one assumption that moved the answer. Label student pitches and simulated deals clearly so a recruiter can judge your modelling contribution.",
    example:
      "Valued a fictional bakery chain for a finance society pitch using five comparable businesses, showing how a lower margin reduced the estimated purchase price by £1.2m.",
  },
  "corporate-banking": {
    lead: "Show how you tested a borrower’s ability to repay. Identify the cash source, the timing risk and the largest gap you found so the reader can follow your lending judgement.",
    example:
      "Modelled a sports club’s monthly cash needs in Excel and identified a £650 shortfall in September, which the committee covered by bringing forward membership renewals.",
  },
  "corporate-finance": {
    lead: "Choose a spending decision you helped someone make. Include the alternatives, the period covered and the volume or price at which your preferred option changes.",
    example:
      "Compared projector hire and purchase costs in Excel, showing that buying reduced total costs once the film society reached 14 screenings.",
  },
  markets: {
    lead: "Show how you made sense of a market move under a deadline. Include the instrument, observation window and the figure you used to explain its effect on a simulated order.",
    example:
      "Calculated the volume-weighted price of 12 simulated share purchases in Excel and identified two trades that increased costs by £48 against the opening quote.",
  },
  quant: {
    lead: "Give the rule you tested, the size of the unseen sample and the effect of costs. State how you separated testing from model development so the result is reproducible.",
    example:
      "Backtested a price reversal rule in Python on 250 unseen trading days, showing that transaction costs reduced the simulated average gain from 6 to 2 basis points per trade.",
  },
  research: {
    lead: "Pick one driver of earnings and show how you checked it against published evidence. Include a forecast revision or a measured forecast error and explain the business reason behind it.",
    example:
      "Revised a supermarket sales forecast for a university investment competition by separating price changes from volumes, cutting estimated annual growth from 7% to 4%.",
  },
  asset: {
    lead: "Connect a portfolio outcome to a specific holding or sector. Give the benchmark and period, and distinguish a contribution in percentage points from the holding’s own return.",
    example:
      "Analysed a mock fund against its quarterly benchmark and found that a smaller utilities allocation reduced relative performance by 0.6 percentage points.",
  },
  private: {
    lead: "Highlight a commercial assumption you challenged during a buyout exercise. Explain the evidence you used and how the revised view affected cash generation, debt repayment or the exit case.",
    example:
      "Identified two upcoming renewals worth 38% of revenue by matching sales to contracts in a mock acquisition, prompting a review which focused on customer retention.",
  },
  wealth: {
    lead: "Demonstrate how you explained a financial trade-off in terms a particular audience could use. Include how you checked people understood the figures and keep any personal details anonymous.",
    example:
      "Designed a worksheet using a fictional maintenance loan, which 16 of 18 first-year students used to calculate their weekly budget after rent correctly.",
  },
  consulting: {
    lead: "Frame a specific operational problem, explain how you tested a likely cause and give the decision that followed. If the team ran a pilot, label its duration and how you measured the result.",
    example:
      "Evaluated a separate queue for pre-booked guests by timing 60 arrivals across two society events, recording a fall in median waiting time from four minutes to two.",
  },
  "tech-consulting": {
    lead: "Show how you translated a user’s request into a change someone could verify. Name the workflow, the people you consulted and a test or handover that helped them use the result.",
    example:
      "Mapped equipment loans by interviewing 12 club members and wrote six acceptance tests, which exposed a missing step for returns recorded after closing time.",
  },
  accounting: {
    lead: "Use a reconciliation or month-end task to demonstrate accuracy. Name the records you compared, explain one discrepancy and state what you corrected or referred for review.",
    example:
      "Reconciled 84 society payments against bank statements and receipts, correcting a duplicated £125 room hire entry so the treasurer could submit the termly accounts.",
  },
  audit: {
    lead: "Say what your check was designed to establish and how you selected the records. Give the number of exceptions and the evidence you requested so the scope of your conclusion is clear.",
    example:
      "Tested 25 year-end sales in an audit simulation by matching invoices to dispatch records, enabling the team to investigate three January shipments recorded in December.",
  },
  tax: {
    lead: "Use a coursework example to show careful interpretation. Identify the rule or allowances supplied, how you checked the calculation and the effect of correcting one input.",
    example:
      "Checked 14 coursework expense claims against a fictional tax schedule and corrected two disallowed deductions, increasing the case study’s taxable profit by £850.",
  },
  deals: {
    lead: "Show how you investigated the quality of reported earnings. Pick one proposed adjustment and describe the recurring pattern or supporting records that changed your view.",
    example:
      "Challenged a £40,000 recruitment cost adjustment in a mock sale by reviewing three years of accounts, which showed similar spending every year.",
  },
  actuarial: {
    lead: "Include the exposure base and one source of uncertainty. Show how changing a frequency, severity or timing assumption moved your estimate, with a clear label for simulated data.",
    example:
      "Modelled 2,000 simulated policies in Python and found that a 10% rise in average claim size increased projected annual claims from £80,000 to £88,000.",
  },
  insurance: {
    lead: "Demonstrate your judgement about an unfamiliar risk. Describe the evidence you checked, a missing detail you spotted and the question you raised before assessing the exposure.",
    example:
      "Compared 12 fictional venue proposals against a student underwriting brief and drafted questions used by the team to investigate three missing capacity figures.",
  },
  risk: {
    lead: "Describe the exposure, the stress you applied and the limit or warning sign you used. Explain what you escalated and identify the part of the calculation you owned.",
    example:
      "Grouped 36 fictional borrowers by matching parent company names in Excel, identifying two groups which exceeded the case study’s £5m exposure limit.",
  },
  software: {
    lead: "Name the bug or feature and identify the change you personally made. Add an edge case and the result of a repeatable test so the reader can see why the fix worked.",
    example:
      "Fixed a timetable parser in Python by handling missing end times, preventing crashes on all 12 incomplete records in our coursework test set.",
  },
  data: {
    lead: "Show how you decided what to count and checked the quality of the input. Quantify the effect of one cleaning decision on the metric someone used.",
    example:
      "Cleaned 1,200 workshop attendance records in Python by matching repeat scans to student IDs, revising the count of unique attendees from 940 to 887.",
  },
  ai: {
    lead: "State the task, the baseline and the metric that mattered to the user. Give the number of unseen examples and what kinds of errors remained after your change.",
    example:
      "Evaluated a Python classifier against a keyword rule on 400 unseen library enquiries, reducing missed urgent requests from 18 to 9 while recording five extra false alarms.",
  },
  product: {
    lead: "Describe a user problem you observed and the smallest change you tried. Include how many people attempted the same task before and after, and label prototypes and pilots.",
    example:
      "Redesigned a society membership form by testing a shorter prototype, increasing unaided completions from 6 of 10 in the first trial to 9 of 10 in the second.",
  },
  security: {
    lead: "Show how you verified access or prioritised an alert in an authorised exercise. Use anonymous totals and explain how you checked that legitimate users could still complete their work.",
    example:
      "Reviewed 24 test accounts against a fictional permissions matrix, reducing unnecessary access grants from six to zero while preserving all eight required tasks.",
  },
  cloud: {
    lead: "Give a measurable service target and the conditions of your test. State the change you made and report recovery time or service quality under comparable conditions.",
    example:
      "Automated a test service restore in Python, cutting median recovery time from 14 minutes to 8 across five rehearsals of each method.",
  },
  fintech: {
    lead: "Connect a payment discrepancy to its effect on a customer or an operations team. Include the matching rule you applied and distinguish unresolved items from confirmed errors.",
    example:
      "Reconciled 500 simulated payments in Python using transaction references, separating seven late settlements from two duplicate entries which overstated receipts by £46.",
  },
  law: {
    lead: "Show how you read a document with someone’s practical objective in mind. Give the clause or deadline you checked and the question your summary helped a supervisor or committee resolve.",
    example:
      "Compared three venue agreements against the debating society’s fixture dates and flagged a 14-day cancellation deadline, which the committee added to its booking calendar.",
  },
  disputes: {
    lead: "Use a moot or case exercise to demonstrate disciplined fact-finding. Link one contested point to its source and explain how it changed your chronology or the questions you prepared.",
    example:
      "Built a chronology for a mock dispute by checking 16 emails against delivery records, identifying two conflicting dates used by our team in witness questioning.",
  },
  "corporate-law": {
    lead: "Demonstrate how you kept track of a transaction’s moving parts. Identify one discrepancy between documents, the specific check you carried out and how you reported the issue.",
    example:
      "Reviewed a simulated share purchase by comparing the draft ownership table with the register, flagging a 100-share discrepancy which our team corrected before the mock completion.",
  },
  "public-law": {
    lead: "Show how you assessed the quality of the evidence behind a public decision. Name the people affected and give a concrete change you made to a briefing after checking the source material.",
    example:
      "Analysed 120 mock consultation responses by district using a tally sheet, flagging two missing areas so the seminar group could qualify its findings.",
  },
  civil: {
    lead: "Describe a real constraint on the design, the measurements behind your estimate and the decision they informed. Include units and make clear whether the work was surveyed, drawn or modelled.",
    example:
      "Compared two campus drainage layouts using survey levels and measured lengths, identifying an 18 m uphill section which prompted our team to revise the drawing.",
  },
  mechanical: {
    lead: "Choose a component you designed or tested. Specify the operating condition, your predicted result and what a repeat measurement taught you about the design.",
    example:
      "Tested two gripper designs for a student robot using the same load, increasing successful lifts from 6 to 9 in 10 trials per design after changing the pad material.",
  },
  electrical: {
    lead: "Explain how you checked an electrical requirement against measured or simulated behaviour. Give the relevant units and the test condition that exposed a mismatch.",
    example:
      "Measured current draw on a university sensor prototype using a bench meter, isolating an indicator light which explained a 12 mA gap in our power budget.",
  },
  chemical: {
    lead: "Describe the process boundary and the quantity you balanced. State how you checked a discrepancy against a measurement or source record and what effect the change had on your calculation.",
    example:
      "Reconciled inputs and outputs for a coursework blending process by converting all flow readings to kg per hour, reducing the unexplained mass difference from 8% to 1%.",
  },
  aerospace: {
    lead: "Identify the design requirement and the conditions under which you compared options. Give a measured or simulated result with units and explain which trade-off you brought to the team.",
    example:
      "Compared four model aircraft nose designs using a common simulated airspeed and selected one that reduced drag by 6% within the project’s 150 g mass allowance.",
  },
  systems: {
    lead: "Show how you turned a user need into a test across components. Specify the interface, the acceptance limit and what happened when you tested the whole sequence.",
    example:
      "Tested a model station display against a 500 ms target over 50 trials and traced four late updates to a sensor delay, enabling the team to reproduce it.",
  },
};
