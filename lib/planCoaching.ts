import { branches } from "./branches.ts";
import { branchCases } from "./branchTasks.ts";
import { specialisms } from "./specialisms.ts";
import { subjectProblem } from "./subjectProblem.ts";
const cases: Record<string, { exercise: string; debrief: string }> = {
  naval: {
    exercise:
      "A proposed schedule cuts travel by half an hour but adds an hour of surveying. Does it reduce total energy? Account for the auxiliary load.",
    debrief:
      "Travel saves 16 kWh, surveying adds 12 kWh and the extra half hour of auxiliary demand adds 2 kWh. The saving is 2 kWh. Check whether the two schedules deliver the same survey coverage.",
  },
  "banking-law": {
    exercise:
      "A lender excludes £4m of earnings. Compare the revised limit with a proposed £12m draw.",
    debrief:
      "Check the definition before recommending a draw. The lender’s reading cuts the debt limit by £12m. Ask for written clarification.",
  },
  "private-equity-law": {
    exercise:
      "Fees rise by £1m and the lender reduces its commitment by £2m. Who needs to act?",
    debrief:
      "The cash shortfall rises by £3m. Update both sides of the schedule, check fund authority and ask the deal lead to confirm revised funding.",
  },
  "competition-law": {
    exercise:
      "The client proposes adding imports of 50 thousand units to the market. Should you accept that definition?",
    debrief:
      "The denominator would rise to 250 thousand. Ask whether buyers actually switch to those imports, then show both shares and the evidence gaps.",
  },
  "ip-law": {
    exercise:
      "The brand wants to launch overseas tomorrow. The licence only lists the UK. Present two options.",
    debrief:
      "Separate the UK campaign from overseas use. Confirm the actual reach of the adverts and seek an extension or propose locally cleared artwork.",
  },
  "employment-law": {
    exercise:
      "Hours change to 20 halfway through those four months. Prepare a corrected estimate and explain what to confirm.",
    debrief:
      "Use two months at three quarters and two at half rate. Verify the effective date and whether the draft policy covers mid-period changes.",
  },
  "property-law": {
    exercise:
      "Another site waives six months’ rent but adds a £60k fit-out. How should the tenant compare them?",
    debrief:
      "At the same rent the extra three months save three monthly payments. Compare with £60k and check reinstatement costs and the date the site can open.",
  },
  "privacy-law": {
    exercise:
      "A new export copies every fourth record type to another service. Brief the product owner.",
    debrief:
      "Count one extra copy per affected account. Document the recipient, why it needs the copy, the retention plan and how deletion would be checked.",
  },
  "restructuring-law": {
    exercise:
      "A buyer offers another £6m but delay costs £2m a month. How long can you wait before the uplift disappears?",
    debrief:
      "After three months there is no net uplift. Show a delayed case and flag whether the business has cash to operate until payment.",
  },
  arbitration: {
    exercise:
      "One witness needs interpretation that doubles their evidence time but leaves questioning unchanged. What changes?",
    debrief:
      "Add one witness’s original evidence time. Confirm interpreter availability, breaks and the revised running order with the hearing team.",
  },
  nuclear: {
    exercise:
      "A manager wants to issue the pack on Friday and reviewers can resolve eight open entries a day. Present a credible plan.",
    debrief:
      "Divide the remaining entries by eight and round up. Identify dependencies and separate issuing a progress note from claiming approval. Keep unresolved items visible to the reviewer.",
  },
  energy: {
    exercise:
      "The campus wants 100 MWh after sunset. Should it rely on the scenario alone?",
    debrief:
      "Compare stored output with 100 MWh, then run a low-generation day and check discharge rate and timing. A single daily total cannot prove demand is met.",
  },
  environmental: {
    exercise:
      "A 12,000 litre tank already holds 2,000 litres. Present the water balance with no withdrawals.",
    debrief:
      "Only 10,000 litres of room remain. Compare the captured volume with that space, report overflow separately and check the timing of withdrawals.",
  },
  robotics: {
    exercise:
      "The logger can store 300 groups in that interval. Recommend a test before changing the sampling rate.",
    debrief:
      "Check the group count against capacity, then use repeat trials with and without logging. Reducing the sampling rate could hide the very events you want to observe.",
  },
  materials: {
    exercise:
      "A supplier offers 90% yield for a 15% increase in price per kilogram. Is the new quote cheaper per usable kilogram?",
    debrief:
      "Compare 1 ÷ 0.8 with 1.15 ÷ 0.9 in units of the old price. The new quote is slightly dearer before any disposal savings. Ask for the yield data.",
  },
  automotive: {
    exercise:
      "Consumption rises by 25% in a second simulation. Explain the effect on range and the limits of the estimate.",
    debrief:
      "Divide the original range by 1.25. That is a 20% fall. Ask whether temperature, route and auxiliary loads match before generalising.",
  },
  structural: {
    exercise:
      "The drawing moves the load 1 m to the right. Explain which reaction changes more in this ideal model.",
    debrief:
      "The right reaction increases by one tenth of the load and the left falls by the same amount. Check that their sum still equals the applied load.",
  },
  electronics: {
    exercise:
      "A consumer drains 400 bytes per second. Starting empty, how much buffer space is needed in a 30-second steady burst?",
    debrief:
      "Subtract 12,000 bytes from the burst total and floor at zero for a continuous flow model. Allow for packet boundaries and scheduling jitter in a real test.",
  },
  manufacturing: {
    exercise:
      "Would removing the changeover or raising yield to 80% improve output more? Assume each change costs the same.",
    debrief:
      "Ten hours at two thirds yield gives about 6.67 hours of good output. Nine at 80% gives 7.2. Choose yield if downstream capacity is available.",
  },
};
const additional = Object.fromEntries(
  specialisms.map((s) => {
    const [, problem, value, method] = subjectProblem(s.id, 32),
      c = cases[s.id];
    return [
      s.id,
      {
        cv:
          s.project +
          " Explain which decision your work informed and how you checked the evidence.",
        interview: s.question,
        exercise: problem + " " + c.exercise,
        debrief: method + " = " + Number(value.toFixed(4)) + ". " + c.debrief,
      },
    ];
  }),
);
export const coaching: Record<
  string,
  { cv: string; interview: string; exercise: string; debrief: string }
> = {
  ...additional,
  ...Object.fromEntries(
    branches.map((b) => {
      const [, problem, value, working] = branchCases(b.id, 32, 8)[1];
      return [
        b.id,
        {
          cv: b.project,
          interview: b.question,
          exercise:
            problem +
            " Explain the answer to a colleague, then identify a limitation of this model.",
          debrief: working + " = " + Number(value.toFixed(4)) + ". " + b.maths,
        },
      ];
    }),
  ),
  law: {
    cv: "Rewrite an ambiguous club booking condition in plain English. Show the ambiguity you resolved and who checked the new version.",
    interview:
      "A supplier promises a fast response. What would you clarify before relying on that promise?",
    exercise:
      "A retailer can pay £600 extra for next-day replacement. One day of lost sales costs £400. What evidence would justify the upgrade?",
    debrief:
      "The extra cover must save more than 1.5 days of lost sales on average to pay for itself. Ask about failure rates, exclusions and backup stock before recommending it.",
  },
  disputes: {
    cv: "Build a chronology from three contradictory reports. Explain how you distinguished confirmed events from gaps in the evidence.",
    interview: "How would you test a claim that a shipment arrived late?",
    exercise:
      "A fictional claim has a 60% chance of recovering £100k, with costs of £20k either way. The other side offers £45k now, with no further costs. What do you recommend?",
    debrief:
      "Expected net recovery is £40k. The offer is £5k higher and immediate. Ask whether the probability estimate or a non-financial objective changes the decision.",
  },
  "corporate-law": {
    cv: "Draft a closing checklist for a simulated acquisition. Assign owners and show how one missing consent changes the sequence.",
    interview:
      "What would you check before telling a buyer that a deal is ready to complete?",
    exercise:
      "A buyer offers £8m today plus £2m if sales hit a target. Another offers £9m today. How likely must the target be to favour the first offer?",
    debrief:
      "Ignoring time and risk preferences, £8m + £2m × probability exceeds £9m above 50%. Check how sales are measured and who controls the business after closing.",
  },
  "public-law": {
    cv: "Evaluate two fictional grant proposals with a published rubric. Summarise one judgement that required additional evidence.",
    interview:
      "How would you check a selection panel used its published criteria consistently?",
    exercise:
      "A panel weights impact 60% and cost efficiency 40%. A scores 9 and 5. B scores 7 and 9. A panel member proposes switching the weights after seeing the results. What should the team do?",
    debrief:
      "A scores 7.4 and B 7.8. Use the agreed weights, record the request to change them and refer any process concern for review before announcing a result.",
  },
  civil: {
    cv: "Map a short route and estimate peak demand from timed counts. Show one limitation of sampling only a single morning.",
    interview:
      "How would you check whether a proposed cycle route could cope at peak time?",
    exercise:
      "A site needs 480 deliveries in 8 days. Gate A can process 8 per hour for 8 hours a day but loses one hour daily. What is the shortfall?",
    debrief:
      "Seven productive hours give 56 deliveries a day or 448 in total. Find 32 extra slots, then check booking, access and traffic constraints.",
  },
  mechanical: {
    cv: "Record three trials of a simple mechanism. State the load, your measurement method and the variation across trials.",
    interview:
      "How would you tell whether a drivetrain change improved efficiency?",
    exercise:
      "A drive delivers 600 W. Its efficiency rises from 75% to 80%. How much energy does it save over 100 operating hours at the same output?",
    debrief:
      "Input falls from 800 W to 750 W. Saving 50 W for 100 hours saves 5 kWh. Compare this with the cost and downtime of a retrofit.",
  },
  electrical: {
    cv: "Build a power budget for a fictional sensor using its data sheet. Label assumed duty cycles and compare against a measurement if available.",
    interview:
      "What information would you need to estimate a device’s battery life?",
    exercise:
      "A sensor uses 2 W for 15 minutes each hour and 0.2 W otherwise. Is 12 Wh enough for 20 hours, ignoring conversion losses?",
    debrief:
      "It needs 0.5 + 0.15 = 0.65 Wh per hour, or 13 Wh over 20 hours. Reduce active time or revisit capacity and include a margin for losses.",
  },
  chemical: {
    cv: "Draw a material balance for a fictional process. Specify units and account for losses and remaining stock.",
    interview: "How would you check an unexplained gap in a material balance?",
    exercise:
      "A process receives 500 kg per hour. Product leaves at 420 kg per hour and waste at 65. Stock rises by 12 kg per hour. What remains unexplained?",
    debrief:
      "500 − 420 − 65 − 12 leaves 3 kg per hour. Check the time basis, meter uncertainty and any unmeasured streams.",
  },
  aerospace: {
    cv: "Prepare a fictional mass budget and show how one design revision affected the remaining reserve.",
    interview: "How would you compare two lighter materials for a prototype?",
    exercise:
      "A prototype has a 20 kg mass budget including 2 kg reserve. Parts total 17.7 kg. A revision adds 0.6 kg. Can it keep its full reserve?",
    debrief:
      "The revised parts total 18.3 kg, leaving 1.7 kg. The full reserve needs a 0.3 kg saving or an agreed change to the budget.",
  },
  systems: {
    cv: "Map three requirements to acceptance tests. Describe a case where each component passes but the interface fails.",
    interview:
      "How would you turn a vague requirement for a responsive system into a test?",
    exercise:
      "A service must finish 95% of 2,000 requests within two seconds. 80 were slow and 40 more failed. Does it pass if failures count as misses?",
    debrief:
      "Only 1,880 met the target, or 94%. Find at least 20 extra successes and investigate slow requests separately from failures.",
  },
  banking: {
    cv: "Build a valuation of a fictional retailer using comparable businesses. In one bullet, name the multiple you used and show how excluding an outlier changed your valuation range.",
    interview:
      "Two businesses earn the same operating profit but carry different amounts of debt. Why might their enterprise values be similar while their equity values differ?",
    exercise:
      "For a firm with £12m of debt and £3m cash, A offers £80m enterprise value plus up to £6m tied to sales. How does that compare for shareholders with B’s £75m upfront equity offer?",
    debrief:
      "Bid A pays £71m upfront after deducting £9m of net debt, rising to £77m at best. It needs over £4m of the extra payment to beat B in cash terms, so ask how likely and how distant that payment is.",
  },
  markets: {
    cv: "Replay a set of simulated orders against a price ladder. Report how much the average execution price moved when you doubled the order size.",
    interview:
      "A dealer keeps receiving buy orders at the offer price. How does that change the dealer’s inventory and what might prompt a change in the quote?",
    exercise:
      "A desk must buy 5,000 units today, with 2,000 available at 100p and 3,000 at 103p. Compare taking both prices now with leaving a limit order at 101p for the balance.",
    debrief:
      "Filling immediately costs £5,090, or 101.8p per unit. A fill at 101p for the last 3,000 would save £60, but the desk risks missing its deadline if nobody sells at that price.",
  },
  quant: {
    cv: "Backtest a simple signal on simulated prices and reserve the final months for testing. Quote the result after costs on those unseen months and state your cost assumption.",
    interview:
      "A model uses the closing price to generate a signal and assumes a fill at that same close. Where could future information leak in, and how would you retest it?",
    exercise:
      "In one backtest, signal A averages 5 basis points across 200 trades and B averages 9 across 80 trades. At £10,000 per trade with a £3 round-trip cost, which signal earns more?",
    debrief:
      "One basis point is £1 on £10,000, so A nets 200 × £2 = £400 and B nets 80 × £6 = £480. B leads after costs, but check whether a few unusual trades explain its edge.",
  },
  asset: {
    cv: "Create a one-page performance report for a mock fund and its benchmark. Quantify the largest sector contribution to the return gap in percentage points.",
    interview:
      "A fund lags its benchmark despite picking better shares within each sector. How could sector weights explain that outcome?",
    exercise:
      "A fund holds 30% in utilities and 70% in retail against benchmark weights of 20% and 80%. If utilities gained 8% and retail lost 2% in both portfolios, can the manager credit stock selection for the lead?",
    debrief:
      "The fund returned 1% and the benchmark returned 0%. The extra 10 percentage points in utilities captured a 10-point return spread, explaining the full lead through allocation.",
  },
  private: {
    cv: "Model a fictional buyout and break the change in equity value into earnings growth, the exit multiple and debt repayment. Give the largest driver in pounds and label it as a projection.",
    interview:
      "If a buyout returns twice the original equity, how does taking six years instead of three affect the annualised return?",
    exercise:
      "A buyout team invested £25m of equity and expects £10m of EBITDA and £20m of net debt at exit. Would selling at 6× or 7× EBITDA double its equity, ignoring fees and dividends?",
    debrief:
      "At 6×, £60m less £20m leaves £40m, or 1.6× the starting equity. At 7× it reaches £50m, exactly 2×, so challenge the evidence for that exit price.",
  },
  research: {
    cv: "Write a short earnings preview using a fictional firm’s sales volumes and prices. Show how far your forecast differed from the next result and identify the assumption that mattered most.",
    interview:
      "How could a business report rising earnings per share while total profit falls, and which two figures would you check?",
    exercise:
      "A publisher raised its annual subscription price from £50 to £60 and subscriptions fell from 100,000 to 90,000. What headline and follow-up question would you take to the editor?",
    debrief:
      "Annual subscription value rose 8% from £5m to £5.4m while subscriber numbers fell 10%. Lead with both figures and ask whether the decline came from fewer new customers or weaker renewals.",
  },
  wealth: {
    cv: "Turn a mock portfolio report into a one-page client summary. Ask readers to find the fees and risk figures, then report how many answered correctly before and after your rewrite.",
    interview:
      "A client feels comfortable taking risks but needs a large payment in six months. How would you explain the difference between willingness and capacity to take risk?",
    exercise:
      "A client starts with £100,000, deposits £20,000 halfway through the year and ends with £126,000 with no other flows. How would you correct a draft email celebrating a 26% return?",
    debrief:
      "The balance rose £26,000, of which £20,000 was new money, leaving £6,000 of growth. Ask for the value just before the deposit to calculate a time-weighted return across the two periods.",
  },
  "corporate-banking": {
    cv: "Build a monthly cash forecast for a seasonal wholesaler. State the peak funding gap you modelled and how it changed when customers paid a month late.",
    interview:
      "Why might a profitable wholesaler need a revolving credit facility, and what would you look for to check that borrowing is seasonal?",
    exercise:
      "A borrower has £2m cash, a £1.5m unused credit line, £5m due in and £6m due out this month. Can it end the month with £1m in cash if £2m of receipts slip into next month?",
    debrief:
      "Delayed receipts leave £2m + £3m − £6m = −£1m before borrowing. Drawing the full line leaves £500,000, so flag the £500,000 gap to the target and check payment dates for an earlier shortfall.",
  },
  "corporate-finance": {
    cv: "Compare making a product in-house with buying it from a supplier. Put your break-even volume and the cost you found would continue either way in the same CV bullet.",
    interview:
      "Why can a project with higher total cash inflows have a lower net present value, even if the initial spend is identical?",
    exercise:
      "Making parts costs £7 each plus £30,000 a year that the factory could avoid by buying at £9 each. Which option wins at 12,000 parts a year, and what if demand reaches 18,000?",
    debrief:
      "Buying saves £6,000 at 12,000 parts, but making saves £6,000 at 18,000. The £2 unit saving covers £30,000 at 15,000 parts, so check capacity and how firm the demand forecast is.",
  },
  accounting: {
    cv: "Reconcile a sample bank statement to a cash ledger. Give the number of items you matched and the value of any difference you traced to a timing error.",
    interview:
      "A business pays a year of insurance in advance. What happens to cash, expenses and prepayments at payment and after the first month?",
    exercise:
      "A team charged a £24,000 software subscription covering 1 October to 30 September entirely to October. For a 31 December year end and even usage, what adjustment would you propose to the controller?",
    debrief:
      "Three months cost £6,000 and the remaining nine cost £18,000. Debit prepayments and credit subscription expense by £18,000, increasing profit before tax by that amount with no further cash movement.",
  },
  audit: {
    cv: "Test a mock sales ledger against delivery records around year end. Give the sample size and value of exceptions, then state what evidence you would request next.",
    interview:
      "What different errors might you find by tracing dispatch notes to invoices and by tracing invoices back to dispatch notes?",
    exercise:
      "Of 20 December invoices sampled, three totalling £42,000 show January delivery and one for £9,000 has no delivery record. If sales count on delivery, what do you report to the audit senior?",
    debrief:
      "Flag £42,000 of sales recorded too early and keep the £9,000 unresolved pending delivery evidence. Suggest extending testing on either side of year end before drawing conclusions about the wider ledger.",
  },
  tax: {
    cv: "Build a reconciliation from accounting profit to taxable profit using a fictional set of rules. Show the size of the largest adjustment and how you checked the sign.",
    interview:
      "If an expense is deductible next year rather than this year, how does that differ from an expense that will never be deductible?",
    exercise:
      "In a mock tax case, adjust £200,000 profit by replacing £30,000 of depreciation with a £20,000 allowance and adding back £5,000 of permanently disallowed costs. Is the whole adjustment a timing difference?",
    debrief:
      "Taxable profit is £200,000 + £30,000 − £20,000 + £5,000 = £215,000. The £5,000 is permanent, so check the future allowance schedule to see whether the remaining £10,000 reverses.",
  },
  deals: {
    cv: "Prepare an earnings reconciliation for a mock acquisition. State the adjustment you challenged, the evidence you used and its effect on recurring earnings.",
    interview:
      "Why might a buyer ask for a normal level of working capital at completion, and how would you estimate it for a seasonal business?",
    exercise:
      "A seller proposes adding £300,000 for a one-off move and £200,000 for recruitment to £4m of reported operating earnings. If hiring has cost about the same for four years, what recurring earnings would you use?",
    debrief:
      "Start with £4.3m if invoices confirm that the move was exceptional. Keeping recurring hiring costs in the forecast puts earnings £200,000 below the seller’s figure.",
  },
  risk: {
    cv: "Map a sample loan book by borrower and parent group. Report the largest change in exposure you uncovered when you combined linked borrowers.",
    interview:
      "How could two portfolios have the same expected loss but very different losses in a recession?",
    exercise:
      "Two subsidiaries of one group already owe £6m and £3m, and a third asks for £2.5m. With a £10m group limit, how much fits and what would you escalate?",
    debrief:
      "The group has £1m of headroom and the full request would exceed the cap by £1.5m. Verify the ownership links and refer any exception to the limit owner before the team commits.",
  },
  insurance: {
    cv: "Compare two fictional insurance portfolios using earned premiums, claims and expenses. Quote the gap in combined ratios and identify which cost drove it.",
    interview:
      "Claim frequency has fallen while the loss ratio has risen. What would you check about claim severity and premium per policy?",
    exercise:
      "A team wants to expand a portfolio earning £2m of premiums with £1.4m of claims and £500,000 of expenses. Would underwriting stay profitable if claims rose 10% with everything else unchanged?",
    debrief:
      "The combined ratio starts at 95%, leaving £100,000 of underwriting profit. Claims of £1.54m push the ratio to 102% and create a £40,000 loss, so investigate what could drive higher claims before expanding.",
  },
  actuarial: {
    cv: "Complete a small claims development triangle using simulated payments. Show how your estimated outstanding claims changed when you varied the final development factor.",
    interview:
      "If claims handlers start settling cases faster, how could that distort a forecast built from historic cumulative payments?",
    exercise:
      "An insurer has paid £3m on a group of claims, historically 75% of final costs at this stage. If faster settlements push that proportion to 80%, how does the estimate of unpaid claims change?",
    debrief:
      "At 75%, ultimate claims are £4m and £1m remains unpaid. At 80%, £750,000 remains, so check recent settlement speeds and whether the mix of large claims has changed before adopting the lower figure.",
  },
  consulting: {
    cv: "Time each stage of the queue at a student event. Name the bottleneck and quantify the change in waiting time, making clear whether you measured or estimated it.",
    interview:
      "A café’s sales rose but profit fell. How would you separate the effects of customer numbers, spend per visit and cost per order?",
    exercise:
      "A venue sees 150 arrivals an hour, with ticket checks handling 120 and bag checks handling 135. If one extra person can raise either stage’s capacity by 40 an hour, where should they go and what problem remains?",
    debrief:
      "Add them to tickets to lift overall throughput from 120 to 135 an hour. Bag checks then set the pace and the queue still grows by 15 an hour, so propose staggered arrivals or extra cover at peaks.",
  },
  "tech-consulting": {
    cv: "Run a trial migration of a mock membership database. State how many records passed reconciliation and describe the rule that caught a mismatch.",
    interview:
      "What would make you choose a phased migration over a single cutover, and how would you keep the two systems consistent during the transition?",
    exercise:
      "A migration rehearsal took 150 minutes to copy data and 60 to validate it, with another 45 needed to roll back if validation fails. Would you sign off a four-hour downtime window?",
    debrief:
      "Success takes 210 minutes but a late failure needs 255, exceeding the window by 15 minutes. Rehearse a shorter copy or secure a longer window and agree a rollback decision by minute 195 at the latest.",
  },
  software: {
    cv: "Build a booking demo for the last seat in a room. Run simultaneous requests before and after your fix and report the number of duplicate bookings across the same number of trials.",
    interview:
      "Two requests both see one seat left before either saves a booking. How would you make the update atomic and what should the losing request receive?",
    exercise:
      "A booking pilot sold 103 tickets for 100 seats. Would you first disable the button after a click or make the database reserve a seat only if stock remains, and how would you test your fix?",
    debrief:
      "Prioritise the database check because different devices can still submit at once. Send 150 simultaneous requests for 100 seats and verify exactly 100 bookings, 50 sold-out responses and zero remaining stock.",
  },
  data: {
    cv: "Analyse a sign-up funnel from sample event logs. Show how deduplicating repeat events changed the conversion rate and give the denominator you used.",
    interview:
      "A join between customers and orders doubles the reported customer count. How would you locate the duplication and preserve the right unit of analysis?",
    exercise:
      "Last week 80 of 100 desktop visitors and 20 of 100 mobile visitors converted, versus 40 of 50 and 30 of 150 respectively this week. Do these figures justify reversing this week’s redesign?",
    debrief:
      "Overall conversion fell from 50% to 35%, but desktop stayed at 80% and mobile at 20%. The shift towards mobile explains the fall, so investigate traffic sources and run a controlled comparison before reversing the design.",
  },
  ai: {
    cv: "Train a classifier on labelled support tickets. Compare it with a simple keyword rule on the same unseen examples and report how many urgent cases each missed.",
    interview:
      "Only 2% of tickets are urgent. Why could a model with 98% accuracy be useless, and how would precision and recall help you choose a threshold?",
    exercise:
      "Of 100 urgent tickets in a shift, model A catches 95 with 80 false alarms and B catches 90 with 30 false alarms. If reviewers can check 130 flagged tickets per shift, which model fits and what risk remains?",
    debrief:
      "B flags 120 tickets and misses 10 urgent cases, while A flags 175 and exceeds capacity by 45. Review the missed cases and test whether a different threshold can use the 10 spare slots to catch more.",
  },
  product: {
    cv: "Prototype a shorter onboarding flow and observe people trying it. Report completions out of attempts for each version and name the point where users got stuck.",
    interview:
      "A new onboarding flow increases sign-ups but reduces first-week use among people who sign up. Which metric would you use to decide whether to keep it?",
    exercise:
      "In a randomised test with 1,000 visitors per version, A gets 300 sign-ups with 60% returning in week two, while B gets 400 with 40% returning. Which version would you keep if repeat use is the goal?",
    debrief:
      "A brings back 180 visitors against B’s 160, a lead of two percentage points across all visitors. Keep A for now and check statistical uncertainty before concluding that B hurts repeat use.",
  },
  security: {
    cv: "Review a fictional team’s access against a role matrix. Report how many unnecessary permissions you found and how you verified required tasks still worked after removal in a test environment.",
    interview:
      "How would you give a contractor temporary access to a shared service and prove afterwards that the access had expired?",
    exercise:
      "Two former employees still have administrator accounts and 30 current staff have excess read access to internal guidance. Which group would you prioritise and what evidence would you keep?",
    debrief:
      "Tackle the two administrator accounts first because former staff could still change systems. Revoke access and sessions, preserve activity logs and set a deadline for the remaining checks.",
  },
  cloud: {
    cv: "Practise restoring a small test service from backup. Record how long recovery took and the age of the most recent record you could recover.",
    interview:
      "How do recovery time and acceptable data loss differ, and how would you test both during a simulated outage?",
    exercise:
      "A service takes hourly snapshots and took 35 minutes to restore in a test. If the team must recover within an hour and lose at most 15 minutes of data, would you prioritise faster servers or more frequent snapshots?",
    debrief:
      "Hourly snapshots risk losing nearly 60 minutes of changes. Take snapshots at least every 15 minutes and test the whole recovery process, including detection, validation and switching traffic.",
  },
  fintech: {
    cv: "Reconcile a mock payments ledger with a settlement file. Give the value of unmatched entries and describe how you separated delayed settlements from duplicate records.",
    interview:
      "A payment request times out after the provider has accepted it. How would an idempotency key help the customer retry without being charged twice?",
    exercise:
      "A platform collected 500 payments of £20 and refunded 10 in full, with the provider keeping 30p per original payment even on refunds. Should the team close the batch on a £9,630 payout?",
    debrief:
      "Expected cash is £10,000 less £200 of refunds and £150 of fees, leaving £9,650. Keep the £20 difference open and match transaction IDs and settlement dates before assuming a payment is missing.",
  },
};
