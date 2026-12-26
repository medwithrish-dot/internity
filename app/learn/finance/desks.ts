import type { Field } from "../../mocks/paths";

export type Desk = {
  name: string;
  track: Field;
  work: string;
  example: string;
  upside: string;
  challenge: string;
  task: string;
};

// Every exercise uses a fictional mandate. The track links to the closest
// broad practice family, which can span several different jobs.
function desk(
  name: string,
  track: Field,
  work: string,
  example: string,
  upside: string,
  challenge: string,
  task: string,
): Desk {
  return { name, track, work, example, upside, challenge, task };
}
export const desks = [
  desk(
    "Mergers & acquisitions",
    "banking",
    "Advise an owner on buying or selling a company. A junior compares similar deals, checks forecasts and prepares material for clients.",
    "A food distributor wants a rival’s delivery routes. Build a price range, then ask whether the combined business would actually need fewer depots.",
    "You see how strategy, valuation and negotiation affect a real decision.",
    "Several parties can change the timetable. A late revision to one assumption may force a full recheck.",
    "Write a six-line acquisition note. Include a cost saving, a reason it might fail and a price at which you would walk away.",
  ),
  desk(
    "Equity capital markets",
    "banking",
    "Help companies issue shares. Compare listed peers, follow investor demand and explain how issuing new shares changes existing ownership.",
    "A company has 80 million shares and issues 20 million more. An investor with 8 million shares falls from 10% to 8% ownership if they buy none.",
    "You connect a company’s growth plans to what investors are willing to pay.",
    "Market conditions can close a launch window after months of preparation.",
    "Show the same £20m fundraising at £1 and £2 per new share. Explain the difference to an existing shareholder.",
  ),
  desk(
    "Debt capital markets",
    "banking",
    "Help issuers borrow through bonds. Track benchmark yields, credit spreads and upcoming maturities to compare funding routes.",
    "A benchmark yields 4%. Investors demand another 125 basis points for the company’s credit risk. The indicative yield is 5.25%.",
    "A good fit if macroeconomics and precise comparisons both interest you.",
    "Small yield moves matter and quoted terms can become stale quickly.",
    "Calculate what a 0.5 percentage point rise would add to the annual cost of a new £60m loan if it repriced in full.",
  ),
  desk(
    "Leveraged finance",
    "banking",
    "Structure borrowing for acquisitions and other highly indebted businesses. Analysts model debt repayment, interest and downside scenarios.",
    "Debt of £150m against £30m EBITDA gives 5× leverage. A fall to £25m pushes leverage to 6× even without more borrowing.",
    "You learn to model what protects lenders when a business underperforms.",
    "Cash timing, fees and loan terms can make a simple valuation model inadequate.",
    "Build base and downside debt schedules. State which year would leave the least cash after interest and investment.",
  ),
  desk(
    "Restructuring",
    "banking",
    "Help a financially stretched company or its creditors assess options. Map cash needs, claims and who would be repaid first under stated terms.",
    "A business can have valuable equipment but miss payroll tomorrow. Your first question is how much cash is usable and when receipts arrive.",
    "You solve urgent problems involving competing interests.",
    "Outcomes affect employees and creditors. Information is incomplete and discussions can be difficult.",
    "Sketch four weeks of receipts and payments. Move the biggest receipt back two weeks and find the lowest cash balance.",
  ),
  desk(
    "Corporate banking",
    "risk",
    "Manage lending relationships with companies. Review financial statements, evaluate borrowing capacity and coordinate cash management or currency services.",
    "A wholesaler pays suppliers 30 days before customers pay it. A seasonal facility could bridge that timing gap.",
    "You follow businesses over several years and learn about their operations.",
    "A popular client may still be a poor credit risk. You must explain limits clearly.",
    "Write a one-page credit recommendation with a source of repayment, two warning signs and one condition on the facility.",
  ),
  desk(
    "Sales & trading",
    "markets",
    "Sales teams understand clients’ objectives and explain possible trades. Traders quote prices, execute orders and manage the risk left on the desk.",
    "A client wants to buy a large block. The displayed offer covers only a fraction. Decide whether speed or the average execution price matters more.",
    "You receive fast feedback and work close to changing markets.",
    "Time pressure and competing client needs require discipline. A profitable outcome can follow a poor decision.",
    "Quote a bid and offer for an imaginary asset, then explain which side a buyer pays and why a large order might cost more.",
  ),
  desk(
    "Quantitative trading",
    "quant",
    "Turn hypotheses into measurable rules. Study probabilities, simulate outcomes and check whether an apparent advantage survives costs.",
    "A signal wins 55% of £1 bets and loses 45%. Its expected gain is 10p per bet before costs. At 12p per trade the expected result becomes −2p.",
    "You can test ideas with mathematics and code.",
    "Patterns found after many trials can disappear on new data. Simple backtests often ignore execution.",
    "Simulate a biased coin, vary transaction costs, then explain why a profitable strategy may lose ten times in a row.",
  ),
  desk(
    "Equity research",
    "research",
    "Build a view of a public company. Read filings, model earnings and explain which assumptions differ from market expectations.",
    "Sales beat forecasts, yet the shares fall. Higher discounting and weaker margins could outweigh the sales surprise.",
    "You develop deep sector knowledge and practise defending a written view.",
    "Reporting seasons concentrate deadlines. You must update an argument when evidence changes.",
    "Choose one listed business. Explain its revenue drivers, the strongest opposing view and a fact that would change your conclusion.",
  ),
  desk(
    "Asset management",
    "asset",
    "Invest a portfolio against a mandate. Analysts compare opportunities and portfolio managers decide position sizes within risk constraints.",
    "A fund holds 10% in a company. A 20% fall there subtracts two percentage points from portfolio return if other holdings are flat.",
    "You connect research with decisions and evaluate results over time.",
    "A sound view can take years to play out. Benchmark and client constraints may limit your options.",
    "Design a fictional fund for a client who needs cash next year. Explain how the cash deadline affects what the fund can own.",
  ),
  desk(
    "Wealth management",
    "wealth",
    "Help individuals or families plan around goals and uncertain cash needs. Junior work includes portfolio reviews, meeting preparation and plain-language explanations.",
    "A client has tuition payments due soon and a retirement goal decades away. A single time horizon would hide an important constraint.",
    "You build long relationships and translate technical choices into everyday language.",
    "Trust takes time. Recommendations have to fit a person’s circumstances and tolerance for loss.",
    "Draft five questions for a first meeting. Include timing, liquidity, existing commitments and the impact of a loss.",
  ),
  desk(
    "Private equity",
    "private",
    "Invest in private businesses and work with management to improve them. Review a market, model an acquisition and test how much equity remains on exit.",
    "Buy a business for £100m with £60m debt. Sell at £110m with £40m debt. Equity rises from £40m to £70m before costs, a 1.75× multiple.",
    "You examine the commercial and operational detail behind an investment.",
    "Diligence is intensive, deals can fall through and the outcome may take years to observe.",
    "Separate the £30m equity gain above into price movement and debt repayment. Identify which assumption you would stress first.",
  ),
  desk(
    "Venture capital",
    "private",
    "Back young companies with limited operating histories. Analysts meet founders, estimate market size and test customer retention and unit economics.",
    "A £2m investment at an £8m pre-money valuation gives 20% of a £10m post-money company, before any other changes.",
    "You can learn about new products and industries directly from founders.",
    "There may be little evidence and many businesses will struggle. A strong story can obscure weak economics.",
    "Estimate a market from customers × purchases per year × price. Say what evidence would make you halve your estimate.",
  ),
  desk(
    "Risk management",
    "risk",
    "Identify exposures, test loss scenarios and challenge business decisions. Credit risk concerns repayment, market risk concerns prices and operational risk concerns process failures.",
    "A £1m exposure with a 2% default probability and a 40% loss if default occurs has a simple expected loss of £8,000 over the period.",
    "You can see how risks interact across an institution.",
    "You need to challenge confident colleagues and explain uncertainty in a model.",
    "Double the probability above, then change the loss severity. Explain why the expected loss alone cannot describe the worst case.",
  ),
  desk(
    "Accounting & audit",
    "accounting",
    "Prepare or test financial information. Audit teams examine evidence behind balances and whether transactions belong in the reporting period.",
    "A company invoices in December but delivers in January. Inspect the contract and delivery evidence before deciding when revenue belongs.",
    "You learn how reported figures are assembled and where errors can arise.",
    "Year-end testing can be repetitive and deadlines often overlap.",
    "Trace a sale from order to dispatch, invoice and bank receipt. Name the document you would use to test each step.",
  ),
  desk(
    "Actuarial & insurance",
    "insurance",
    "Estimate the cost and timing of uncertain events. Actuaries study claim frequency, claim size and how experience differs from forecasts.",
    "For 1,000 policies, 4 claims per 100 policies at £1,500 each imply £60,000 expected claims before expenses and uncertainty margins.",
    "You use statistics to inform long-term pricing and reserve decisions.",
    "Rare events make estimates uncertain and professional study can take considerable time.",
    "Increase claim frequency by 10% and average severity by 20%. Explain why the total change is 32%.",
  ),
  desk(
    "Financial planning & analysis",
    "accounting",
    "Work inside a business to forecast performance, compare results with budgets and help managers decide where to spend.",
    "An events team sells more tickets than planned but misses its profit target. Separate the effect of volume from discounts and staffing costs.",
    "You see how operational decisions affect the accounts.",
    "Reporting cycles recur and several departments may provide incompatible assumptions.",
    "Make a budget for a society event. Explain a £200 profit shortfall using a price change and two cost movements.",
  ),
  desk(
    "Finance technology & data",
    "data",
    "Build tools or analyse data for financial teams. Reconcile sources, design checks and explain the business impact of missing or late records.",
    "A dashboard doubles revenue when invoices join to multiple payment lines. Group the payments by invoice before joining and compare totals.",
    "You can combine coding with an understanding of how a business makes money.",
    "Correct-looking output can hide incomplete data. Changes need careful testing and documentation.",
    "Create a tiny invoice table with two partial payments. Show the incorrect total, fix it and write a test that catches a repeat.",
  ),
];
