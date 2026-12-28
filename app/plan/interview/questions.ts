import { branches } from "../../../lib/branches.ts";
import { specialisms } from "../../../lib/specialisms.ts";
import type { MockPrompt } from "@/lib/mockInterviews";

// One example from the student's own experience, then a short application
// to the job. No part of the question assumes the student has worked there.
type Question = [story: string, followUp: string, example: string];
const questions: Record<string, Question> = {
  ...Object.fromEntries(
    [...specialisms, ...branches].map((s) => [
      s.id,
      [s.story, s.question, s.solution] as Question,
    ]),
  ),
  law: [
    "Explain a time two people understood a promise differently. How did you help both agree what would happen next?",
    "A supplier promises a fast response. What would you clarify before relying on that promise?",
    "Pin down what counts as a request, how the clock starts and stops, and whether the promise covers a first reply or a fix.",
  ],
  disputes: [
    "Tell me about two conflicting accounts you had to reconcile. What did you check before drawing a conclusion?",
    "How would you test a claim that a shipment arrived late?",
    "Separate the agreed deadline from recollections. Compare the signed contract, any agreed changes and a time-stamped delivery record.",
  ],
  "corporate-law": [
    "Describe a handover where multiple people had to sign off before you could proceed. What kept the project moving?",
    "What would you check before telling a buyer that a deal is ready to complete?",
    "Create a list of the agreed conditions, owners and supporting documents. Escalate any missing approval rather than assuming silence means consent.",
  ],
  "public-law": [
    "When have you applied the same criteria to competing proposals despite pressure to favour one?",
    "How would you check a selection panel used its published criteria consistently?",
    "Compare the advertised criteria, score sheets and written reasons. Identify a discrepancy and ask for evidence before inferring unfairness.",
  ],
  civil: [
    "Describe a project where a practical constraint changed your design. How did you explain the trade-off?",
    "How would you check whether a proposed cycle route could cope at peak time?",
    "Compare observed peak counts and forecast demand with the narrowest section’s capacity. Check junction queues too.",
  ],
  mechanical: [
    "When did an early prototype fail to behave as you expected? What did you change and how did you test it?",
    "How would you tell whether a drivetrain change improved efficiency?",
    "Measure input and output power at matching loads and speeds. Repeat the test and compare the spread with the improvement.",
  ],
  electrical: [
    "Tell me about a time an instrument or dataset gave a surprising result. How did you validate the reading?",
    "What information would you need to estimate a device’s battery life?",
    "Start with usable energy in watt-hours and typical power in watts. Include sleep and active periods, then allow for losses.",
  ],
  chemical: [
    "Describe a task where a small change in inputs affected the result. How did you trace the cause?",
    "How would you check an unexplained gap in a material balance?",
    "Define the boundary and time window. Account for all inlet and outlet streams and any accumulation before suspecting a measurement error.",
  ],
  aerospace: [
    "Tell me about a time you had to meet two conflicting performance targets. How did you prioritise them?",
    "How would you compare two lighter materials for a prototype?",
    "Compare mass for equivalent performance, then review stiffness, fatigue data and manufacturing constraints. State what needs testing.",
  ],
  systems: [
    "Give an example of a problem that appeared only when separate parts of a project came together. What did you do?",
    "How would you turn a vague requirement for a responsive system into a test?",
    "Define the action, load, timing boundaries and pass rate. For example, time 1,000 requests at the agreed peak load and report the share within target.",
  ],
  banking: [
    "Tell me about a time you challenged a number the team was relying on. How did you raise it and what changed?",
    "Before using another company to value a business, what would you compare?",
    "Two companies can sell similar products but have very different margins. Check how much each earns per pound of sales and explain why the difference could affect their valuations.",
  ],
  markets: [
    "Describe a quick decision you made with incomplete information. What did you tell the people relying on you?",
    "If a client asked for a price, how would you check that a quote was still useful?",
    "Check when the quote was posted and how much could actually trade at that price. A quote for 100 shares may say little about the cost of buying 10,000.",
  ],
  quant: [
    "Tell me about a result that looked almost too good. How did you test your doubts and explain them to the team?",
    "How would you check whether a trading rule worked beyond the data used to design it?",
    "Freeze the rule before trying it on a period you kept aside. Explain why changing it after seeing those results would weaken the test.",
  ],
  asset: [
    "When did you have to defend a decision after a disappointing result? What evidence made you stick with it or change course?",
    "What would make a benchmark a fair comparison for a fund?",
    "Compare the kinds of assets the fund can hold with those in the benchmark. A broad equity index can be misleading for a fund that mostly holds bonds.",
  ],
  private: [
    "Tell me about a project where a promising idea had a hidden downside. How did you get others to take it seriously?",
    "If a company relied on one big customer, how would you test the downside of buying it?",
    "Model what happens to cash flow if the contract ends. Consider which costs could fall and which payments the business would still have to make.",
  ],
  research: [
    "Tell me about a time you changed a recommendation after finding new evidence. How did you explain the change?",
    "A company reports higher sales. How would you check what drove the increase?",
    "Separate changes in units sold from changes in price. Look for one-off sales before assuming growth will continue.",
  ],
  wealth: [
    "When have you helped someone choose between an immediate need and a longer-term goal? How did you find out what mattered to them?",
    "Why might two clients with the same savings need different amounts of accessible cash?",
    "Compare the timing and size of upcoming payments. Someone with a deposit due soon may need more cash available even if both have the same long-term goals.",
  ],
  "corporate-banking": [
    "Tell me about a time you had to ask someone a difficult question before making a commitment. How did you maintain their trust?",
    "What would you check if a profitable borrower kept running short of cash?",
    "Compare customer payment dates with supplier and debt payments. A sale can count towards profit weeks before the money arrives.",
  ],
  "corporate-finance": [
    "Tell me about a time a project went off budget. What did you do and how did you bring the team with you?",
    "How would you separate the effect of higher prices from buying more units?",
    "Price the actual number of units at the planned rate. Compare that with the original budget to isolate volume, then with the actual bill to isolate price.",
  ],
  accounting: [
    "Tell me about a discrepancy you spotted under time pressure. Who did you involve and how did you put it right?",
    "If a bank statement and cash ledger disagreed, what would you check first?",
    "Start with the same closing date. Match individual transactions and check whether an unmatched payment was still clearing or had been entered twice.",
  ],
  audit: [
    "Describe a time you had to question a confident explanation. How did you keep the conversation constructive?",
    "How could you check that a sale recorded just before year end belonged in that period?",
    "Read the contract to identify when control passes, then compare that with dated evidence of delivery or acceptance. The invoice date alone may be misleading.",
  ],
  tax: [
    "Tell me about a time you had to explain a complicated rule to someone. How did you check that they understood?",
    "Before looking up the treatment of an unfamiliar transaction, what facts would you gather?",
    "Identify the parties, relevant countries, dates and purpose. Explain how the agreement and payment records would help you verify what actually happened.",
  ],
  deals: [
    "When did you uncover a detail that changed a group decision? How did you show why it mattered?",
    "If a seller reported a jump in profit, how would you check whether it could last?",
    "Ask for a breakdown of the increase. Separate one-off gains, such as a property sale, from earnings the business might repeat.",
  ],
  risk: [
    "Tell me about a risk you raised when the team wanted to move quickly. How did you decide what action was proportionate?",
    "How would you test the effect of a sharp fall in sales on a business?",
    "Set a specific decline in sales and trace it through to cash left after fixed bills. Identify what would make the business run out of cash.",
  ],
  insurance: [
    "Tell me about a time you had to be fair to two people with different needs. What evidence shaped your decision?",
    "If total claim costs rose, what two drivers would you investigate?",
    "Check the number of claims and the average cost per claim. Then check how many policies were in force to see whether the claim rate changed.",
  ],
  actuarial: [
    "Describe a time someone needed a precise answer but the evidence was uncertain. How did you communicate the uncertainty?",
    "How would you show how sensitive a claims forecast is to inflation?",
    "Keep the assumed number of claims fixed. Compare total costs under two rates of claims inflation over the same period and explain the difference.",
  ],
  consulting: [
    "Describe a time you persuaded a group to tackle a different problem from the one they first identified. What happened?",
    "If a retailer’s profit fell, how would you narrow down the cause?",
    "Separate changes in revenue from changes in cost. Then use store or product data to locate the largest difference and decide whom to interview.",
  ],
  "tech-consulting": [
    "Tell me about a time you helped someone adopt a new tool despite their reservations. What did you change after listening?",
    "How would you test whether the new tool really saves time?",
    "Compare similar tasks before and after adoption. Include time spent fixing mistakes so that a faster first step does not hide more work later.",
  ],
  software: [
    "Tell me about a time a change you made caused a problem for others. How did you own the mistake and resolve it?",
    "What test would help prevent the same problem in a software release?",
    "Recreate the smallest example that shows the fault. Write a test that fails before the fix and passes afterwards, then run it on future changes.",
  ],
  data: [
    "Tell me about a time two people read the same evidence differently. How did you help them reach a decision?",
    "Two dashboards show different user counts. What would you check first?",
    "Check the dates and what counts as a user. One dashboard might count visits while the other counts each person only once.",
  ],
  ai: [
    "Describe a time you found a weakness in your own work. How did you explain it to someone who wanted to use the result?",
    "When might a model with 95% accuracy be of little use?",
    "If only five cases in a hundred need attention, a model that flags none can still be 95% accurate. Check how many important cases it catches.",
  ],
  product: [
    "Tell me about a time you had to say no to a popular idea. How did you decide and handle the reaction?",
    "What would you measure to see if a shorter sign-up process helped users?",
    "Track how many people who start sign-up complete it. Check whether those new users also reach the first useful action in the product.",
  ],
  security: [
    "Tell me about a time you needed to uphold a rule while helping someone meet a deadline. How did you find a way forward?",
    "How would you decide what access a temporary teammate needs?",
    "Start with the work they need to do. Request only the permissions for that task, get the owner’s approval and set a date to remove them.",
  ],
  cloud: [
    "Describe a time demand exceeded your team’s capacity. How did you prioritise and keep people informed?",
    "What would you monitor to see if a service was struggling at peak times?",
    "Compare response times and failed requests with normal traffic. Check how long the slowest requests take, since an average can hide delays.",
  ],
  fintech: [
    "Tell me about a time you caught a mistake before it affected someone else. How did you help your team prevent a repeat?",
    "If a customer retried a payment after a timeout, how would you avoid charging them twice?",
    "Give the original payment a unique reference. Use the same reference when retrying and check the existing transaction before processing another charge.",
  ],
};

export function interviewFor(id: string, name: string, company: string) {
  const [story, followUp, reference] = Object.hasOwn(questions, id)
    ? questions[id]
    : questions.banking;
  const prompt: MockPrompt = {
    kind: "Behavioural",
    topic: name,
    prompt: story,
    followUp: (company ? `Imagine you’re at ${company}. ` : "") + followUp,
    criteria: [
      "I described a specific situation and what was at stake.",
      "I explained what I did and why.",
      "I shared the outcome and what I learnt.",
      "I answered the follow-up with a concrete example or check.",
    ],
  };
  return { prompt, reference };
}
