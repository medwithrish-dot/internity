import { foundations } from "./foundations.ts";
import { challenges, financeCourses } from "./financeCourses.ts";
import { actuarialCourses } from "./actuarial.ts";
import { challenge } from "../../../lib/challenge.ts";
import { specialisms } from "../../../lib/specialisms.ts";
import { subjectProblem } from "../../../lib/subjectProblem.ts";
import { lawCourses } from "./lawCourses.ts";
import { engineeringCourses } from "./engineeringCourses.ts";

type Step = {
  title: string;
  idea: string;
  worked: string;
  trace?: { output: string; explanation: string };
  question: string;
  options: string[];
  answer: number;
  why: string;
};
function step(
  title: string,
  idea: string,
  worked: string,
  question: string,
  options: string[],
  answer: number,
  why: string,
): Step {
  return { title, idea, worked, question, options, answer, why };
}
function pythonStep(
  title: string,
  idea: string,
  worked: string,
  output: string,
  explanation: string,
  question: string,
  options: string[],
  answer: number,
  why: string,
): Step {
  return {
    ...step(title, idea, worked, question, options, answer, why),
    trace: { output, explanation },
  };
}
export type Course = {
  id: string;
  title: string;
  group: "Finance" | "Technology" | "Law" | "Engineering";
  level: "Beginner" | "Intermediate" | "Advanced";
  summary: string;
  practice: [string, string];
  steps: Step[];
  hasIntroduction?: boolean;
};

const original: Course[] = [
  {
    id: "accounting",
    title: "Reading a set of accounts",
    group: "Finance",
    level: "Beginner",
    summary: "Follow a furniture order from invoice to cash.",
    practice: ["Analyse a financial exhibit", "/games/banking/exhibits"],
    steps: [
      step(
        "Follow the sale",
        "Harbour Furniture delivers a table for £900 on credit. It cost £540 to make. Revenue records the sale on delivery under this contract. Gross profit deducts the cost of what was sold. Neither tells you whether the customer paid.",
        "Sales                 £900\nCost of tables       −£540\nGross profit          £360\nGross margin     360 ÷ 900 = 40%",
        "A second order sells for £1,000 and costs £650. What is its gross margin?",
        ["35%", "53.8%", "65%"],
        0,
        "The £350 profit is 35% of the £1,000 selling price. Dividing by cost gives the markup instead.",
      ),
      step(
        "Locate the missing cash",
        "A receivable is money a customer owes. Before payment the first sale increases receivables by £900 and reduces inventory by £540. Ignoring tax and other costs, net assets rise by £360.",
        "Before payment    £900 receivable\nOn payment       −£900 receivable\n                 +£900 cash",
        "How much extra profit does collecting this £900 create?",
        ["£900", "£360", "£0"],
        2,
        "Collection swaps one asset for another. The profit was already recognised on delivery.",
      ),
      step(
        "Reconcile operations",
        "Start with profit. Add back non-cash charges such as depreciation. Deduct increases in receivables and inventory, then add increases in supplier bills still unpaid. Each adjustment explains a difference between earnings and available cash.",
        "Profit                      £600\nDepreciation                +£80\nRise in receivables        −£200\nOperating cash              £480",
        "If unpaid supplier bills also increased by £70, with no other changes, what is operating cash?",
        ["£410", "£550", "£670"],
        1,
        "Add £70 to £480. The expense affected profit but the supplier has yet to receive the money.",
      ),
    ],
  },
  {
    id: "valuation",
    title: "Valuing a business",
    group: "Finance",
    level: "Intermediate",
    summary:
      "Build an investment banking valuation from operating profit to price per share.",
    practice: ["Try a banking case", "/games/banking"],
    steps: [
      step(
        "Choose the right comparison",
        "A buyer is looking at a packaging company. EBITDA approximates earnings before interest, tax, depreciation and amortisation. Compare enterprise value (EV), the value attributed to operations here, with EBITDA from the same period. Check peers for similar growth, margins and capital needs.",
        "Peer EV              £96m\nPeer EBITDA          £12m\nEV ÷ EBITDA            8×\nTarget EBITDA         £5m\nIndicated EV         £40m",
        "A second peer trades at 7×. What EV does that imply for the same target?",
        ["£28m", "£35m", "£40m"],
        1,
        "Multiply £5m by 7. This is a comparison based on one peer. Different economics can justify a different multiple.",
      ),
      step(
        "Find what belongs to shareholders",
        "In a simple transaction with only debt and equity, subtract borrowings from EV and add excess cash. Divide what remains by the number of shares. Check for other claims and restrictions before applying this shortcut to a real company.",
        "Enterprise value       £40m\nBorrowings             −£9m\nExcess cash            +£3m\nEquity value           £34m\n17m shares             £2 each",
        "If the buyer instead agrees to an EV of £35m, what is the equity value on the same assumptions?",
        ["£41m", "£35m", "£29m"],
        2,
        "£35m less £9m plus £3m leaves £29m. Debt holders have a claim ahead of ordinary shareholders.",
      ),
      step(
        "Cross-check a forecast",
        "A cash-flow valuation discounts each expected future payment back to today. A £110 payment in one year at a 10% discount rate is worth £100 today. A larger rate reduces present value for a fixed positive payment.",
        "Present value = cash flow ÷ (1 + rate)ᵗ\n£121 in year 2 at 10%\n£121 ÷ 1.10² = £100",
        "A project pays £55 after year one and £121 after year two, then ends. At 10%, what is the combined present value?",
        ["£150", "£160", "£176"],
        0,
        "Discount each payment over its own period. £55 ÷ 1.1 = £50 and £121 ÷ 1.21 = £100.",
      ),
    ],
  },
  {
    id: "investing",
    title: "Portfolio performance",
    group: "Finance",
    level: "Beginner",
    summary:
      "Explain what drove a fund’s return and whether its benchmark is useful.",
    practice: ["Explore investment careers", "/learn/finance#compare"],
    steps: [
      step(
        "Count the income",
        "A fund owns a share priced at £20 at the start of a year. It ends at £21 and pays £1 in cash. Total return includes both the price movement and distributions. Ignore taxes, fees and reinvestment in this example.",
        "Gain = £21 − £20 + £1 = £2\nReturn = £2 ÷ £20 = 10%",
        "If the closing price were £19 with the same dividend, what would total return be?",
        ["−5%", "0%", "5%"],
        1,
        "The £1 fall exactly cancels the £1 dividend.",
      ),
      step(
        "Weight each holding",
        "A holding’s contribution equals its starting portfolio weight times its return over the period. For a portfolio without flows or rebalancing, the contributions add up to the total return.",
        "70% in A × 10% = +7 percentage points\n30% in B × −5% = −1.5 points\nFund return = 5.5%",
        "Keep the weights and A’s return. If B returns zero, what does the fund earn?",
        ["7%", "5%", "10%"],
        0,
        "A contributes seven percentage points and B contributes none. Averaging the two returns would assume equal weights.",
      ),
      step(
        "Choose a benchmark",
        "A benchmark is a comparison portfolio. Match the fund’s opportunity set, currency and time period. Compare like-for-like returns including distributions. A positive gap alone cannot establish why the fund performed differently.",
        "Fund return                  5.5%\nComparable benchmark         4.0%\nExcess return               +1.5 points",
        "Which comparison best fits a UK small-company equity fund measured in sterling?",
        [
          "Global bond index",
          "US technology price index",
          "UK small-company total return index in sterling",
        ],
        2,
        "The third choice best matches the assets and currency and includes income. Risk exposures and fees still need checking.",
      ),
    ],
  },
  {
    id: "markets",
    title: "Trading and execution",
    group: "Finance",
    level: "Intermediate",
    summary: "Read a quote and calculate the cost of completing a trade.",
    practice: ["Code a trading cost in Python", "/coding/python/spread"],
    steps: [
      step(
        "Read both sides",
        "In a two-way quote the dealer buys at the bid and sells at the offer. A customer crossing immediately pays the offer to buy and receives the bid to sell. Assume enough size is available and ignore fees.",
        "Bid 98p     Offer 101p\nSpread 3p × 200 units = £6",
        "What does an immediate purchase of 200 units cost at that quote?",
        ["£196", "£199", "£202"],
        2,
        "Buy at 101p. Multiplying by 200 gives 20,200 pence, or £202.",
      ),
      step(
        "Combine fills",
        "A large order may fill at several prices. The volume-weighted price is total value divided by total quantity. A small fill should have less influence than a large one.",
        "100 units × 101p = 10,100p\n300 units × 103p = 30,900p\n41,000p ÷ 400 = 102.5p",
        "If both fills were 100 units, what would the average price be?",
        ["102p", "102.5p", "103p"],
        0,
        "Equal volumes give the simple midpoint between the two fill prices.",
      ),
      step(
        "Measure execution cost",
        "Compare the actual fill with a stated benchmark. For a buy, paying more than the benchmark is an adverse difference. Multiply the difference per unit by quantity and add fees.",
        "Average buy price     102.5p\nBenchmark             101.0p\nCost on 400 units        £6",
        "What is total cost relative to that benchmark with a £2 order fee?",
        ["£4", "£8", "£6"],
        1,
        "Add one fee to the £6 price difference. The fee applies once to the order.",
      ),
    ],
  },
  {
    id: "quant",
    title: "Probability for trading",
    group: "Finance",
    level: "Advanced",
    summary:
      "Test a trading signal, update odds and set a break-even threshold.",
    practice: ["Try probability drills", "/games/markets/trader"],
    steps: [
      step(
        "Build a count table",
        "A price rises on 20 of 100 observed days. A model flashes on 15 of those 20 and on 10 of the other 80. When you already know the model flashed, only the 25 flagged days belong in your denominator.",
        "              Up    Other\nFlagged       15       10\nSilent         5       70\nP(up | flag) = 15/25 = 60%",
        "Among days with no flag, how often did the price rise?",
        ["5/100", "5/75", "5/20"],
        1,
        "Five rises occurred on 75 silent days. The sample frequency is an estimate, not a guarantee about future days.",
      ),
      step(
        "Price the uncertainty",
        "Suppose a fictional game pays a net £3 on a rise and loses £2 otherwise. Weight each outcome by its probability. Positive expected value describes a long-run average under the model. Any single round can still lose.",
        "EV = 0.60 × £3 − 0.40 × £2\n   = £1 per play before fees",
        "A fixed £0.40 fee applies to every play. What is expected value now?",
        ["£0.60", "£0.76", "£1.40"],
        0,
        "The fee applies whether you win or lose. Subtract £0.40 once from the £1 expectation.",
      ),
      step(
        "Find the threshold",
        "Let p be the chance of a rise. Break even when probability-weighted profit equals zero. Write out both the winning and losing terms and include fees before solving.",
        "3p − 2(1 − p) − 0.40 = 0\n5p = 2.40\np = 48%",
        "What win rate breaks even if the fee increases to £0.75?",
        ["25%", "45%", "55%"],
        2,
        "Set 5p − 2 − 0.75 to zero. £2.75 divided by £5 gives 55%. Test estimates on fresh data before drawing conclusions.",
      ),
    ],
  },
  {
    id: "consulting",
    title: "Profitability cases",
    group: "Finance",
    level: "Beginner",
    summary:
      "Diagnose a falling margin, size an intervention and defend a recommendation.",
    practice: ["Try a reasoning case", "/games/reasoning"],
    steps: [
      step(
        "Break down the problem",
        "A repair shop charges £50 a visit. Materials cost £20 per visit and monthly rent is £3,000. Contribution per visit is what remains to cover fixed costs. When profit falls, ask whether volume, price or costs changed.",
        "150 visits × (£50 − £20) = £4,500\nMonthly profit = £4,500 − £3,000 = £1,500",
        "At 120 visits with no other change, what is monthly profit?",
        ["£600", "£900", "£3,600"],
        0,
        "120 visits contribute £3,600. Subtract £3,000 in fixed costs. £900 is the fall in profit.",
      ),
      step(
        "Find break-even volume",
        "Divide fixed costs by contribution per visit. Round up when the answer is fractional. Ensure the shop can perform that many visits before recommending a change.",
        "£3,000 ÷ £30 = 100 visits to break even",
        "If materials rise to £26 per visit, how many visits cover the same rent?",
        ["116", "125", "150"],
        1,
        "Each repair now contributes £24. The shop needs 3,000 ÷ 24 = 125 visits.",
      ),
      step(
        "Test a proposal",
        "An advert costs £600 and is expected to bring 30 extra visits. Count only business caused by the advert and check spare capacity. The revised £24 contribution applies.",
        "30 extra × £24 − £600 = £120 net gain\n25 extra visits would just cover the advert",
        "There is room for only 20 extra visits. What is the strongest response?",
        [
          "Approve because demand is 30",
          "Approve because sales exceed £600",
          "Renegotiate or test a cheaper campaign",
        ],
        2,
        "The shop can earn at most £480 of extra contribution, leaving a £120 loss. A cheaper trial could also test the demand assumption.",
      ),
    ],
  },
  {
    id: "python",
    title: "Your first Python function",
    group: "Technology",
    level: "Beginner",
    summary:
      "Trace a function call, choose a branch and add up a list using indentation.",
    practice: [
      "Write a running balance in Python",
      "/coding/python/cash-warning",
    ],
    steps: [
      pythonStep(
        "Return a value",
        "Start a function with def, followed by a name and the input names in parentheses. A colon introduces the body. Indent its lines by four spaces. The return statement sends a result to the caller. Here print displays that result.",
        "def solve(price, count):\n    total = price * count\n    return total\n\nprint(solve(4, 3))",
        "12",
        "The call gives price the value 4 and count the value 3. The function multiplies them, stores 12 in total and returns 12. The final line prints it.",
        "What does solve(7, 0) return?",
        ["7", "0", "Nothing"],
        1,
        "The second argument is zero. Multiplication produces zero and return passes it back.",
      ),
      pythonStep(
        "Choose a branch",
        "The first ten units are free. Each extra unit costs £2. The if condition includes ten because <= means less than or equal to. The indented return runs only when that condition holds. The second return sits one level further out.",
        "def solve(n):\n    if n <= 10:\n        return 0\n    return (n - 10) * 2\n\nprint(solve(10))\nprint(solve(11))",
        "0\n2",
        "The first call stops at return 0. For 11, the condition is false, so the calculation is (11 − 10) × 2. Testing both sides of the boundary helps catch an accidental < in place of <=.",
        "What fee does solve(13) return?",
        ["26", "3", "6"],
        2,
        "Only three units exceed the free ten. Multiplying those three by two gives six.",
      ),
      pythonStep(
        "Visit a list",
        "A list stores items in order. Each time through the for loop, change takes the next value. The += operation adds it to the running total. Align return with for so it runs after the whole loop.",
        "def solve(changes):\n    total = 0\n    for change in changes:\n        total += change\n    return total\n\nprint(solve([4, -2, 3]))",
        "5",
        "Start at zero. After each entry the balance is 4, then 2, then 5. For an empty list the loop would skip straight to return and give zero.",
        "If a function returned total immediately after the first addition inside that loop, what would it return?",
        ["4", "5", "0"],
        0,
        "Returning exits the function. The remaining −2 and 3 would never be processed.",
      ),
    ],
  },
  {
    id: "algorithms",
    title: "Choosing an algorithm",
    group: "Technology",
    level: "Intermediate",
    summary: "Recognise when to index, sort or shrink a search range.",
    practice: ["Search quote history in Python", "/coding/python/first-quote"],
    steps: [
      pythonStep(
        "Count repeated work",
        "A linear search may inspect every item. Answering n queries by scanning n rows each time can take n² comparisons. Big O describes how the work grows. Count the comparisons in this example, where neither requested ID appears.",
        "rows = [5, 6, 7]\nqueries = [8, 9]\nchecks = 0\nfor target in queries:\n    for row in rows:\n        checks += 1\n        if row == target:\n            break\nprint(checks)",
        "6",
        "For target 8 the inner loop checks all three rows. It repeats for 9. If a target matches, break exits only the inner loop so Python can try the next target.",
        "Triple both the row and query counts. How does the worst-case work scale?",
        ["3×", "6×", "9×"],
        2,
        "Both factors triple, so the product grows by 3 × 3.",
      ),
      pythonStep(
        "Index by key",
        "A Python set stores distinct values. Build one from a list, then use in to check membership. A set typically gives constant-time membership checks in exchange for extra memory.",
        "rows = [8, 2, 8]\nseen = set(rows)\nprint(8 in seen)\nprint(len(seen))",
        "True\n2",
        "Membership succeeds for 8. The set contains just 8 and 2 because the second 8 adds no new value. len counts those two distinct entries.",
        "You also need the number of times each ID occurs. Which Python structure fits best?",
        ["A dictionary of counts", "A set alone", "A single boolean"],
        0,
        "Use a dictionary such as counts = {} and update counts[key] = counts.get(key, 0) + 1 for each entry. The default zero starts a new count. A set only records whether the key occurs.",
      ),
      pythonStep(
        "Find the first match",
        "For a sorted list, binary search can locate the first time at or after a target. Start high one past the last index. Use // for integer division. If the midpoint qualifies, keep it as a candidate while checking earlier entries.",
        "times = [2, 5, 5, 9]\ntarget = 5\nlow, high = 0, len(times)\nwhile low < high:\n    mid = (low + high) // 2\n    if times[mid] >= target:\n        high = mid\n    else:\n        low = mid + 1\nprint(low)",
        "1",
        "Index 2 holds 5, so high becomes 2. Index 1 also qualifies, reducing high to 1. Index 0 holds 2, so low becomes 1. Both bounds agree. If every time were earlier, the result would equal len(times).",
        "With times [1, 2, 7, 7, 8], what zero-based index is the first time at or after 6?",
        ["1", "2", "3"],
        1,
        "The first 7 is at index 2. Requiring an exact match would miss it.",
      ),
    ],
  },
  {
    id: "dynamic",
    title: "Dynamic programming",
    group: "Technology",
    level: "Advanced",
    summary: "Turn a project selection problem into small reusable decisions.",
    practice: [
      "Build a portfolio optimiser in Python",
      "/coding/python/project-hours",
    ],
    steps: [
      pythonStep(
        "Define a state",
        "Pick projects under a time budget. Each can be done once. Store the best score at every whole-hour capacity, starting with zero when nothing is available. A state is the answer to one smaller version of the problem.",
        "limit = 4\nbest = [0] * (limit + 1)\nfor hours in range(2, limit + 1):\n    best[hours] = 3\nprint(best)",
        "[0, 0, 3, 3, 3]",
        "Project A costs two hours and earns three points. The first two entries stay zero because A cannot fit. Python excludes the stop value from range, so the loop visits capacities 2, 3 and 4.",
        "With A alone, what is the best score in six hours?",
        ["3", "6", "9"],
        0,
        "A can be selected only once. Spare hours do not earn points.",
      ),
      pythonStep(
        "Compare two choices",
        "A costs two hours and earns three points. B costs three hours and earns five. For a five-hour budget, either skip B or take it and use the time left for earlier projects. The list below records scores with A alone.",
        "previous = [0, 0, 3, 3, 3, 3]\nhours = 5\nskip = previous[hours]\ntake = 5 + previous[hours - 3]\nprint(max(skip, take))",
        "8",
        "Skipping B gives three. Taking it leaves two hours for A, so the combined score is five plus three. max keeps the larger score.",
        "What is the best score for A and B with four hours available?",
        ["3", "5", "8"],
        1,
        "Both need five hours. B alone scores five, beating A’s three.",
      ),
      pythonStep(
        "Prevent accidental reuse",
        "A single list can replace a whole table if you update it backwards. Each smaller capacity then still contains the previous round’s answer. Use a step of −1 in range and stop just below the project cost.",
        "limit = 4\nbest = [0] * (limit + 1)\ncost, points = 2, 3\nfor h in range(limit, cost - 1, -1):\n    take = points + best[h - cost]\n    best[h] = max(best[h], take)\nprint(best)",
        "[0, 0, 3, 3, 3]",
        "At four hours, best[2] still holds zero. Adding the project gives three. Only afterwards does the loop visit three hours and then two, so the project cannot be counted twice.",
        "With A alone and an ascending loop, which impossible value appears at four hours?",
        ["0", "3", "6"],
        2,
        "At four hours the loop reads the newly updated two-hour value of three, then adds the same three points again.",
      ),
    ],
  },
  {
    id: "data",
    title: "Analytics and experiments",
    group: "Technology",
    level: "Beginner",
    summary: "Interpret a sign-up funnel and test a headline claim.",
    practice: ["Explore data reasoning", "/games/reasoning"],
    steps: [
      step(
        "Define the denominator",
        "A sign-up funnel follows a group through stages. Decide whether you are measuring visitors, sessions or completed forms. Track the same group for the same amount of time.",
        "1,000 unique visitors\n  400 start sign-up\n  100 finish\nVisitor completion = 100 ÷ 1,000 = 10%",
        "What percentage of people who started finished?",
        ["10%", "25%", "40%"],
        1,
        "Divide 100 completions by 400 starters. The visitor count answers a different question.",
      ),
      step(
        "Describe a change",
        "A rise from 10% to 12% is two percentage points. Relative change divides that difference by the original rate. Be clear which quantity you are reporting.",
        "Point change = 12 − 10 = 2\nRelative lift = 2 ÷ 10 = 20%",
        "Another version improves from 20% to 25%. What is its relative lift?",
        ["25%", "5%", "20%"],
        0,
        "Five percentage points divided by the original 20% gives a quarter.",
      ),
      step(
        "Challenge the conclusion",
        "A new page launched on a weekend with a large promotion. Higher sign-up rates could reflect a different mix of visitors. A randomised comparison during the same period helps separate the page change from the promotion.",
        "A and B each receive randomly assigned visitors\nPrimary measure · completed sign-ups per visitor\nGuardrail · cancellations within seven days",
        "Why check cancellations as well as sign-ups?",
        [
          "To increase the sample size",
          "To prove the new design worked",
          "To catch sign-ups that quickly reverse",
        ],
        2,
        "A higher completion rate may come at the cost of more accidental sign-ups. Check uncertainty and follow up over the same window.",
      ),
    ],
  },
  {
    id: "graphs",
    title: "Networks and dependencies",
    group: "Technology",
    level: "Advanced",
    summary: "Search a network and discover when a launch plan is impossible.",
    practice: ["Schedule tasks in Python", "/coding/python/chapter-order"],
    steps: [
      pythonStep(
        "Draw the dependency",
        "Represent each task as a node. A directed edge A → B means A must happen before B. Here a Python dictionary maps each task to the list of tasks it unlocks. This representation is called an adjacency list.",
        "next_tasks = {\n    'Design': ['Build', 'Review'],\n    'Build': ['Release'],\n    'Review': ['Release'],\n    'Release': [],\n}\nprint(next_tasks['Design'])",
        "['Build', 'Review']",
        "Looking up Design returns its two immediate successors. Release appears in both of their lists and has no successors of its own.",
        "How many direct prerequisites does Release have?",
        ["1", "2", "3"],
        1,
        "Build and Review point directly to Release. Design is an indirect prerequisite.",
      ),
      pythonStep(
        "Search by distance",
        "Breadth-first search uses a queue to explore immediate neighbours first. For equal-cost links this finds shortest paths. A deque supports adding on the right and taking from the left. Record distances when adding nodes so a second route cannot enqueue the same node again.",
        "from collections import deque\n\nedges = {'A': ['B', 'C'],\n         'B': ['D'], 'C': ['D', 'E']}\nqueue = deque(['A'])\ndistance = {'A': 0}\nwhile queue:\n    node = queue.popleft()\n    for nxt in edges.get(node, []):\n        if nxt not in distance:\n            distance[nxt] = distance[node] + 1\n            queue.append(nxt)\nprint(distance['D'])",
        "2",
        "A starts at zero. B and C enter the queue at distance one. B first reaches D at distance two. When C also reaches D, its distance is already recorded. A missing dictionary key here means the node has no outgoing links.",
        "If E appears first in layer 2, how many links are in a shortest path from A?",
        ["2", "3", "5"],
        0,
        "The starting node uses no link. Every layer adds one link.",
      ),
      pythonStep(
        "Find a cycle",
        "For scheduling, count incoming requirements. Process tasks with zero remaining requirements. Each finished task removes one requirement from its successors. If work remains and no task is ready, a cycle prevents completion. Here A unlocks B, B unlocks C and C is also required for B.",
        "edges = {'A': ['B'], 'B': ['C'],\n         'C': ['B']}\nneeds = {'A': 0, 'B': 2, 'C': 1}\nready = ['A']\ndone = []\nwhile ready:\n    node = ready.pop()\n    done.append(node)\n    for nxt in edges[node]:\n        needs[nxt] -= 1\n        if needs[nxt] == 0:\n            ready.append(nxt)\nprint(done)",
        "['A']",
        "A finishes first, reducing the count for B from two to one. B still needs C and C still needs B, so the ready list empties with two tasks unfinished.",
        "Which change would make the schedule feasible?",
        ["Run A twice", "Add A → C", "Remove C → B"],
        2,
        "Removing the circular dependency leaves a valid order A, B, C.",
      ),
    ],
  },
  {
    id: "systems",
    title: "Designing a reliable service",
    group: "Technology",
    level: "Intermediate",
    summary: "Estimate capacity, diagnose delays and avoid duplicate payments.",
    practice: ["Plan server capacity in Python", "/coding/python/batch-cap"],
    steps: [
      step(
        "Size the peak",
        "A ticket site receives 6,000 requests in the busiest minute. Divide by 60 to get an average over that minute. Shorter bursts could be higher. Assume each worker handles 25 requests per second sustainably.",
        "6,000 ÷ 60 = 100 requests per second\n100 ÷ 25 = 4 workers before spare capacity",
        "How many workers are needed to maintain this rate after one worker fails?",
        ["4", "5", "25"],
        1,
        "Five workers leave four after a failure. The estimate assumes balanced work and no other bottleneck.",
      ),
      step(
        "Observe slow requests",
        "An average can hide long waits. To understand the 95th percentile, sort observed times and look at the value at rank ceil(0.95 × count), counting from one. This is the nearest-rank convention.",
        "100 requests in order of duration\nRank 95 takes 400 ms\nAt least 95 requests took at most 400 ms",
        "What does a low average alongside a high 95th percentile suggest?",
        [
          "Some users may wait much longer",
          "Every request is fast",
          "The service received no traffic",
        ],
        0,
        "Inspect slow requests by route and time. A small slow group can be hidden by many fast responses.",
      ),
      step(
        "Make retries safe",
        "A payment request may succeed even if its response never arrives. A retry should carry the same operation identifier. The server needs a durable, atomic record of that identifier and the associated result.",
        "First request P7 → payment accepted\nResponse lost\nRetry P7 → return the recorded result",
        "Two identical retries arrive simultaneously. Which design prevents processing twice?",
        [
          "Use a fresh id for each retry",
          "Check only the user’s screen",
          "Enforce a unique claim for the operation before charging",
        ],
        2,
        "Only one worker may claim the operation. Other requests must wait for or retrieve its outcome, and the same identifier should reach the payment provider.",
      ),
    ],
  },
  ...financeCourses,
  ...actuarialCourses,
  ...lawCourses,
  ...engineeringCourses,
  ...specialisms.map((s, i): Course => {
    const [skill, example, n, working] = subjectProblem(s.id, 40);
    const [, task, a, method] = subjectProblem(s.id, 35);
    const [topic, brief, result, explain] = challenge(s.id, 83)!;
    const [, demo, answer, solution] = challenge(s.id, 65)!;
    const show = (x: number) => Number(x.toFixed(4)).toString();
    const select = (right: string, one: string, two: string, pos: number) => {
      const choices = [one, two];
      choices.splice(pos, 0, right);
      return choices;
    };
    return {
      id: s.id,
      title: s.name,
      group: s.role === "law" ? "Law" : "Engineering",
      level: "Intermediate",
      summary: s.purpose,
      practice: ["Try the 20 questions", "/plan/assessment?career=" + s.id],
      steps: [
        step(
          "Your first assignment",
          s.purpose + " " + s.routine,
          s.maths,
          s.question,
          select(s.solution, ...s.errors, i % 3),
          i % 3,
          s.solution + " " + s.fit,
        ),
        step(
          skill,
          s.maths,
          example + "\n" + working + " = " + show(n),
          task,
          select(show(a), show(a * 1.2 + 1), show(a * 0.75), (i + 1) % 3),
          (i + 1) % 3,
          method +
            " = " +
            show(a) +
            ". Keep the units in the question until the final step.",
        ),
        step(
          topic,
          s.project +
            " In the exercise below, identify which quantities change together and which stay fixed. Explain your decision as if a colleague had to reproduce it.",
          demo + "\n" + solution + " = " + show(answer),
          brief,
          select(show(result), show(result + 3), show(result - 2), (i + 2) % 3),
          (i + 2) % 3,
          explain + " = " + show(result) + ".",
        ),
      ],
    };
  }),
];

export const courses: Course[] = original.map((course) => {
  const intro = foundations[course.id];
  if (!intro) return course;
  return {
    ...course,
    hasIntroduction: true,
    steps: [
      intro,
      ...course.steps,
      ...(challenges[course.id] ? [challenges[course.id]] : []),
    ],
  };
});
