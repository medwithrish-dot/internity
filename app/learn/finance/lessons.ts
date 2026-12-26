export const lessons = [
  [
    "Read a business through three statements",
    "Start with a fictional parts supplier, North Quay. Its income statement records sales and expenses over a period. Its balance sheet is a snapshot of assets, liabilities and equity. The cash flow statement explains how cash changed through operations, investment and financing.",
    "North Quay delivers an order on credit for £120. The parts cost £80 and were already in stock. Ignore tax. Sales rise by £120, inventory falls by £80, receivables rise by £120 and profit increases by £40. No cash has arrived. The £40 net rise in assets matches the increase in equity.",
    "The customer pays next month. Does profit rise a second time?",
    "No. Cash increases by £120 and receivables fall by £120. The company recognised revenue on delivery under the assumptions of this example.",
  ],
  [
    "Separate sales growth from margin growth",
    "A margin is a profit measure divided by revenue. Always name the measure. Gross profit deducts direct cost of sales. Operating profit also reflects operating expenses. A bigger company can produce less profit if it earns less per pound of sales.",
    "Revenue rises from £10m to £12m while operating margin falls from 18% to 14%. Operating profit moves from £1.80m to £1.68m. The margin fell four percentage points and profit fell about 6.7%. These are different comparisons.",
    "What operating margin on £12m would preserve last year’s profit?",
    "£1.8m divided by £12m gives 15%. Ask whether a lower selling price or a higher cost per unit caused the decline before proposing a fix.",
  ],
  [
    "Trace cash tied up in growth",
    "For a simple operating model, working capital is inventory plus trade receivables less trade payables. Credit to customers delays collection. Credit from suppliers delays payment. An increase in net working capital usually uses cash.",
    "Inventory grows by £40k, receivables by £70k and payables by £30k. Net working capital increases by £80k. That explains £80k of cash use, even if every new order is profitable.",
    "The customer pays £20k earlier than expected. How much cash is now tied up?",
    "£60k. The earlier payment reduces the increase in receivables to £50k. Check whether a discount was required to secure it.",
  ],
  [
    "Bridge enterprise value to a share price",
    "Enterprise value is a measure of the whole operating business. Common equity value is the portion attributable to ordinary shareholders. In the simplest case, subtract debt and add excess cash. A real deal may require further adjustments for other claims.",
    "Comparable firms trade around eight times EBITDA, earnings before interest, tax, depreciation and amortisation. With £6m recurring EBITDA, £15m debt, £3m excess cash and 9m shares, North Quay has an implied enterprise value of £48m and equity value of £36m, or £4 per share.",
    "A £1m gain in EBITDA was a one-off. At the same multiple, what price per share follows after removing it?",
    "Revised EBITDA is £5m. Enterprise value is £40m and equity value is £28m. £28m divided by 9m is about £3.11 per share. The result depends on whether the remaining earnings really are repeatable.",
  ],
  [
    "Build a discounted cash flow",
    "A discounted cash flow model converts expected future cash into today’s value. For cash flows available to all providers of capital, forecast operating profit after tax, add back non-cash charges and deduct capital investment and the rise in operating working capital. Use a discount rate consistent with those cash flows.",
    "A two-year project pays £11m after year one and £12.1m after year two. At 10%, the first payment is worth £11m ÷ 1.1 = £10m today. The second is worth £12.1m ÷ 1.1² = £10m. The project ends there.",
    "The project costs £19m today. What is its net present value? What if the discount rate rises?",
    "£20m less £19m gives £1m. Raising the rate reduces both present values. In a continuing business, separately justify the value beyond the explicit forecast and test the assumptions that drive it.",
  ],
  [
    "Understand bonds, yields and spreads",
    "A conventional fixed-rate bond pays stated coupons and repays principal at maturity if the issuer meets its obligations. Yield is the discount rate that equates promised cash flows with the market price. One basis point is 0.01 percentage points.",
    "A one-year bond pays £105 at maturity including its coupon. At a 5% yield it costs £100. At a 7% yield it costs £105 ÷ 1.07, about £98.13. A higher required yield lowers the price of the same payment.",
    "A comparable government bond yields 4%. What is the corporate bond’s spread at a 7% yield?",
    "Three percentage points, or 300 basis points. The spread can reflect credit and liquidity risk. Comparing issuers sensibly also requires comparable maturity and currency.",
  ],
  [
    "Read a quote and hedge a currency payment",
    "A bid is the price a dealer offers to buy. The offer is the price at which it sells. State the units before converting a quote. In dollars per pound, a higher number buys more dollars for each pound.",
    "North Quay must pay a supplier $125,000. At $1.25 per pound it needs £100,000. At $1.20 per pound it needs about £104,167. The dollar invoice stayed fixed while the sterling cost moved.",
    "A contract fixes the conversion rate at $1.24 per pound. How much would be payable in pounds, ignoring fees?",
    "About £100,806. The purpose is to make the future cost predictable. A favourable move in spot rates could mean the fixed contract costs more than waiting.",
  ],
  [
    "Think about risk in a portfolio",
    "A portfolio’s single-period return is the sum of each starting weight times that holding’s return. Diversification depends on how exposures move together. Two companies selling to the same customers may share a risk even if their names and products differ.",
    "A fictional portfolio starts with 60% in a fund returning 8% and 40% in a fund returning −3%. The result is 4.8 percentage points minus 1.2 percentage points, or 3.6%, before fees.",
    "The benchmark returned 4%. What was the active return? Can one year settle whether the manager is skilled?",
    "The portfolio trailed by 0.4 percentage points, or 40 basis points. One period cannot separate repeatable decisions from luck. Compare the mandate, risks, costs and a longer record.",
  ],
  [
    "Make a decision under uncertainty",
    "Expected value weights each possible outcome by its probability. Start by writing the net result of every branch, including any cost paid whether you win or lose. Check that the probabilities add to one.",
    "An experiment costs £5k. It has a 30% probability of producing a £20k benefit and otherwise produces nothing. Expected net benefit is 0.30 × £20k − £5k = £1k. The most likely single outcome is still a £5k loss.",
    "What probability of success gives a break-even expected result?",
    "£5k ÷ £20k = 25%. Ask how the success probability was estimated and whether the business can afford the downside. A positive average alone does not answer either question.",
  ],
  [
    "Explain a deal in a minute",
    "Use a real public announcement when practising. Separate verified terms from your interpretation. Identify the buyer, seller, consideration and source of funding. Then explain what has to happen for the buyer’s argument to work.",
    "North Quay considers paying £30m for a supplier with £3m of recurring EBITDA. Management expects £0.75m in annual savings. That implies 10× standalone EBITDA or 8× if all savings arrive, before implementation costs.",
    "Half the savings arrive. What multiple does the price imply, and what question would you put to management?",
    "£30m ÷ £3.375m is about 8.89×. Ask which contracts can actually be combined, when they expire and what it costs to move suppliers. That links a number in the model to an operational decision.",
  ],
] as const;

export const steps = [
  [
    "Check eligibility",
    "Make a shortlist by graduation date, location, programme type and deadline. A spring insight programme may introduce several teams or focus on one division. Check the employer’s vacancy for the exact criteria, assessment rules and adjustments process.",
    "Record the official link, time zone, rolling or fixed deadline and one reason you want this specific opportunity.",
  ],
  [
    "Choose two divisions",
    "Compare the actual tasks below. A student who likes reading accounts could enjoy either equity research or lending. Research asks what an investor might pay. Lending asks whether the borrower can repay. Try a short example of both before committing.",
    "Write two lines on the task you enjoyed and the part you found frustrating.",
  ],
  [
    "Collect evidence for the CV",
    "Read the job description and underline three skills. Beside each, write down a real decision you made, what you produced and who used it. Tutor work, caring responsibilities, society roles and independent projects can supply useful evidence.",
    "Draft one bullet per skill and verify every number against your own records.",
  ],
  [
    "Write the motivation answer",
    "Connect a specific piece of the team’s work to your own experience. For example, analysing payment delays for a society could lead to an interest in working capital and a bank’s cash management team. Read one public case and explain exactly what you want to learn.",
    "Remove the firm’s name. If the paragraph fits every competitor, replace a generic compliment with one researched detail.",
  ],
  [
    "Ask for a useful conversation",
    "Start with an alumnus or a society speaker who has done the work. A short request might read, “I compared two lenders for our finance society and got stuck on covenant headroom. Would you have ten minutes to explain how your team tests it?” Keep the example true and give them an easy way to decline.",
    "Prepare one question about a day-to-day decision. Afterwards, thank the person and write down what changed your view.",
  ],
  [
    "Prepare for an online assessment",
    "Run a timed baseline without outside help. Log the cause of each miss as a misunderstood instruction, a wrong method, an arithmetic slip or a time decision. Redo two examples slowly, then take a fresh set under time pressure.",
    "Write a specific next rule such as “label the denominator before dividing”. Recheck the invitation for permitted tools.",
  ],
  [
    "Record and review an answer",
    "Pick a decision you can explain from memory. Give enough context to establish the stakes, then describe your action, an alternative you considered and the outcome. Replay once for substance and once for clarity. In the second take, move your strongest detail earlier.",
    "Keep the facts, your role and the result unchanged. Compare both takes and note which sentence made your contribution easiest to understand.",
  ],
  [
    "Contribute in a group case",
    "Read the decision the group must make. Suggest a time split, agree the criteria and surface a trade-off. If two colleagues disagree on a figure, check whether one used annual and the other monthly data. Invite quieter members to test the recommendation.",
    "Close with a recommendation, one number, a risk and a next step. Credit someone else’s contribution when you use it.",
  ],
  [
    "Make the spring week count",
    "Before each session, read about the team and prepare a question tied to its work. During shadowing, ask what changed a decision and what the analyst checked. Keep confidential material out of your notes. Observe the work you would actually do at entry level.",
    "At the end of each day record one surprising task, one skill gap and one follow-up question.",
  ],
  [
    "Prepare for a conversion interview",
    "Check how this particular programme handles progression. Be ready to describe how your understanding changed during the week and why one division now interests you. If there is no further interview, use the notes to improve your next application.",
    "Write a 90-second answer using a specific session, your own action and a capability you plan to build next.",
  ],
] as const;
