import { shuffle, type Question } from "./types.ts";
export function walk(i: number, n: number, p: number): number {
  if (i === 0 || i === n || p === 0.5) return i / n;
  if (!p) return 0;
  if (p === 1) return 1;
  const r = (1 - p) / p;
  return (1 - r ** i) / (1 - r ** n);
}
export const round = (x: number) =>
  Math.round((x + Number.EPSILON) * 100) / 100;
export function generate(seed: number) {
  const out: Question[] = [];
  const n = (seed % 12) + 3,
    a = n + 4,
    b = n * 2 + 1;
  function num(
    cat: number,
    skill: string,
    level: number,
    text: string,
    value: number,
    unit: string,
    hint: string,
    why: string,
    table?: string[][],
  ) {
    out.push({
      id: "v1-" + out.length + "-" + seed,
      cat,
      skill,
      level,
      text,
      unit,
      hint,
      why,
      key: String(round(value)),
      table,
    });
  }
  num(
    0,
    "Proportions",
    0,
    `A society spends £${n * 12} of its £${n * 80} budget. What percentage remains?`,
    85,
    "%",
    `Start with what was spent.`,
    `Divide ${n * 12} by ${n * 80} to get 15%. Subtract from 100 to leave 85%.`,
  );
  num(
    0,
    "Proportions",
    0,
    `Research and outreach share £${a * 50} in the ratio 3 to 2. How much goes to outreach?`,
    20 * a,
    "£",
    `Find the value of one part.`,
    `Five parts share £${a * 50}. Outreach gets two, or 2 × £${a * 10}.`,
  );
  num(
    0,
    "Proportions",
    1,
    `After a 20% student discount a pass costs £${8 * n}. What was the full price?`,
    n * 10,
    "£",
    `The reduced price represents 80%.`,
    `Divide ${8 * n} by 0.8. Adding 20% to the reduced price uses the wrong base.`,
  );
  num(
    0,
    "Proportions",
    1,
    `${n} analysts average 60 calls each. Another ${a} average 80. Find the overall mean.`,
    (60 * n + 80 * a) / (n + a),
    "calls",
    `Combine totals before dividing.`,
    `The groups made ${60 * n + 80 * a} calls between ${n + a} analysts. A simple average of 60 and 80 ignores group size.`,
  );
  num(
    0,
    "Proportions",
    0,
    `Offer rates fell from ${a * 3}% to ${a * 2}%. How many percentage points were lost?`,
    a,
    "points",
    `Points measure an absolute gap.`,
    `Subtract the new percentage from the old. Relative decline would be one third.`,
  );
  num(
    0,
    "Rates",
    1,
    `${n} identical printers produce ${n * 30} brochures in 6 minutes. How many minutes would ${a} printers need for ${a * 40} brochures?`,
    8,
    "minutes",
    `Work per printer per minute.`,
    `Each makes five per minute. Divide ${a * 40} by ${5 * a}.`,
  );
  num(
    0,
    "Profit & growth",
    1,
    `Sales grew by ${n}% then fell by ${n}%. Find the percentage loss overall.`,
    (n * n) / 100,
    "%",
    `Multiply the two growth factors.`,
    `(1 + r)(1 − r) = 1 − r². The loss is ${n}² / 100 percent.`,
  );
  num(
    0,
    "Profit & growth",
    1,
    `A retailer buys a device for £${a * 7} and sells it for £${a * 10}. What is its gross margin?`,
    30,
    "%",
    `Margin uses sales as denominator.`,
    `Gross profit £${3 * a} divided by revenue £${10 * a} gives 30%. Dividing by cost gives mark-up.`,
  );
  num(
    0,
    "Profit & growth",
    1,
    `Fixed costs are £${n * 100}. Each unit sells for £${a + 6} and costs £${a} to make. How many whole sales cover all costs?`,
    Math.ceil((n * 100) / 6),
    "units",
    `Find contribution per sale.`,
    `Each sale contributes £6. Divide fixed costs by six and round up, since part of a sale cannot cover the remainder.`,
  );
  num(
    0,
    "Exchange rates",
    1,
    `Convert £${100 * n} at €1.16 per pound. A 2% fee is deducted from the euros. How many euros arrive?`,
    116 * n * 0.98,
    "€",
    `Apply the fee after conversion.`,
    `£${n * 100} × 1.16 = €${116 * n}. Keep 98% of that amount.`,
  );
  num(
    0,
    "Profit & growth",
    2,
    `A fictional index triples in ${n} years. What constant annual compound rate would achieve this?`,
    100 * (3 ** (1 / n) - 1),
    "%",
    `Solve for the annual multiplier.`,
    `(1 + r)^${n} = 3. Take the ${n}th root, subtract one and convert to percent. The rule of 72 estimates doubling only.`,
  );
  num(
    0,
    "Discounted cash flows",
    2,
    `Pay £100 now and receive £${a * 20} in two years with no intermediate flows. What annual internal rate of return gives net present value zero?`,
    100 * (Math.sqrt(a / 5) - 1),
    "%",
    `Discount the future cash flow twice.`,
    `Solve 100 = ${a * 20} / (1 + r)² for r > −1. More complex cash flows can have multiple roots or none.`,
  );
  num(
    0,
    "Profit & growth",
    2,
    `Nominal revenue rises ${a}% while prices rise ${n}%. Find real percentage growth.`,
    100 * ((100 + a) / (100 + n) - 1),
    "%",
    `Divide the two indices.`,
    `Compare ${100 + a} units with ${100 + n} at today’s prices. Subtract one from the ratio and express as a percentage.`,
  );
  num(
    0,
    "Data interpretation",
    1,
    `In the ${n}-week audit, what percentage of all completed reviews came from Leeds?`,
    (100 * n) / (n + a),
    "%",
    `Use the completed column only.`,
    `Leeds finished ${n * 5} of ${5 * (a + n)} completed reviews. Requests still open do not count.`,
    [
      ["Team", "Received", "Completed"],
      ["Leeds", String(n * 8), String(n * 5)],
      ["Bath", String(a * 7), String(a * 5)],
    ],
  );
  num(
    0,
    "Data interpretation",
    1,
    `For venue ${a}, how much higher was total ticket revenue in May than April?`,
    a * 15 - n * 10,
    "£",
    `Multiply each row first.`,
    `May generated £${a * 15} and April £${n * 10}. Subtract April from May.`,
    [
      ["Month", "Tickets", "Price"],
      ["April", String(n), "£10"],
      ["May", String(a), "£15"],
    ],
  );
  num(
    0,
    "Mental maths",
    0,
    `Calculate ${25 * a} × ${4 * n}.`,
    100 * a * n,
    "units",
    `Pair factors that make 100.`,
    `This is 25 × 4 × ${a} × ${n}. Multiply the small numbers first.`,
  );
  num(
    0,
    "Mental maths",
    1,
    `Find ${n}.5% of 240.`,
    (n + 0.5) * 2.4,
    "units",
    `Half a percent is 1.2.`,
    `One percent is 2.4. Multiply by ${n} then add 1.2.`,
  );
  num(
    0,
    "Estimation",
    1,
    `Estimate √${n * n * 100 + 2 * n} to the nearest whole number.`,
    10 * n,
    "units",
    `Compare nearby squares.`,
    `${10 * n}² is ${n * n * 100}. The gap to the next square is ${20 * n + 1}, more than twice the difference.`,
  );
  num(
    0,
    "Mental maths",
    2,
    `What is the final digit after the decimal point of ${n * 10 + 7} × 0.63 × 0.49 written with exactly four decimal places?`,
    9,
    "digit",
    `Ignore decimal points and track the units digit.`,
    `7 × 3 × 9 = 189, ending in 9. The decimal shift is exactly four places. Rounding would break this shortcut.`,
  );
  num(
    1,
    "Probability",
    0,
    `A bag holds ${n} red and ${a} blue counters. One is drawn uniformly. Find the percentage chance of blue.`,
    (100 * a) / (n + a),
    "%",
    `Count all possible draws.`,
    `There are ${n + a} equally likely counters of which ${a} are blue.`,
  );
  num(
    1,
    "Sampling",
    1,
    `Draw two counters without replacement from ${n} gold and ${a} grey. What is the percentage chance both are gold?`,
    (100 * n * (n - 1)) / ((n + a) * (n + a - 1)),
    "%",
    `The second draw has fewer choices.`,
    `Multiply ${n}/${n + a} by ${n - 1}/${n + a - 1}. Reusing the original denominator assumes replacement.`,
  );
  num(
    1,
    "Combinations",
    1,
    `Choose an unordered panel of three from ${a} students. How many distinct panels are possible?`,
    (a * (a - 1) * (a - 2)) / 6,
    "panels",
    `Count ordered selections then remove repeats.`,
    `${a} × ${a - 1} × ${a - 2} counts each group 3! = 6 times. Divide by six.`,
  );
  num(
    1,
    "Binomial probability",
    2,
    `In ${n} independent fair coin flips, what percentage chance is there of exactly two tails?`,
    (100 * n * (n - 1)) / 2 / 2 ** n,
    "%",
    `Choose two positions for the tails.`,
    `There are ${(n * (n - 1)) / 2} favourable sequences among ${2 ** n} equally probable outcomes.`,
  );
  num(
    1,
    "Expected value",
    1,
    `A contract gains ${a * 3} points with probability 0.4 and loses ${n} otherwise. Find the expected gain.`,
    a * 3 * 0.4 - n * 0.6,
    "points",
    `Treat losses as negative.`,
    `Weight both outcomes. Compute 0.4 × ${a * 3} − 0.6 × ${n}. This is a long-run average.`,
  );
  num(
    1,
    "Geometric waiting time",
    1,
    `Each independent scan succeeds with probability 1/${a}. How many scans on average up to and including the first success?`,
    a,
    "scans",
    `After a miss the process starts again.`,
    `E = 1 + (1 − 1/${a})E. Rearrange to obtain E = ${a}.`,
  );
  num(
    1,
    "Order statistics",
    2,
    `Roll two independent fair ${a}-sided dice numbered from 1. What is the percentage chance the maximum is at least ${n}?`,
    100 * (1 - ((n - 1) / a) ** 2),
    "%",
    `Find the complement.`,
    `Both results must be below ${n} for the maximum to be too small. Subtract (${n - 1}/${a})² from one.`,
  );
  num(
    1,
    "Collisions",
    2,
    `Assume independent birthdays, uniform over 365 days. In a group of ${a} what is the percentage chance of a shared birthday?`,
    100 *
      (1 -
        Array.from({ length: a }, (_, k) => (365 - k) / 365).reduce(
          (p, x) => p * x,
          1,
        )),
    "%",
    `Build a group with no collisions.`,
    `The first date is unrestricted, then 364 of 365 remain, then 363, down to ${366 - a}. Multiply those fractions and subtract from one.`,
  );
  num(
    1,
    "Information theory",
    1,
    `One of ${a} sensors is faulty. Each simultaneous yes/no check reports whether the faulty sensor belongs to a chosen subset. Minimum checks to guarantee identification?`,
    Math.ceil(Math.log2(a)),
    "checks",
    `How many binary labels can k checks distinguish?`,
    `Assign distinct binary labels and test each bit. Use the smallest k with 2ᵏ ≥ ${a}.`,
  );
  num(
    1,
    "Random walks",
    3,
    `Start at 2 between absorbing states 0 and ${a}. Each independent step moves up one with probability 0.6 or down one otherwise. Percentage chance of reaching ${a} first?`,
    100 * walk(2, a, 0.6),
    "%",
    `Solve the boundary recurrence.`,
    `h(i) = 0.6h(i+1) + 0.4h(i−1) with endpoints 0 and 1. Successive differences shrink by 2/3. Sum the geometric series to get (1−(2/3)²)/(1−(2/3)^${a}).`,
  );
  num(
    1,
    "Bayes’ rule",
    2,
    `One in ${a} parcels is fragile. A scanner flags every fragile parcel and 10% of other parcels. What percentage of flagged parcels are fragile?`,
    100 / (1 + 0.1 * (a - 1)),
    "%",
    `Imagine ${a * 10} parcels.`,
    `Expect 10 true flags and ${a - 1} false flags. Divide 10 by the combined flags.`,
  );
  num(
    1,
    "Optimal stopping",
    2,
    `Roll a fair die numbered 1 to ${a}. Keep the score or replace it with one final roll. What is the expected score under optimal play?`,
    Array.from({ length: a }, (_, i) => Math.max(i + 1, (a + 1) / 2)).reduce(
      (s, v) => s + v,
      0,
    ) / a,
    "points",
    `Compute the replacement value.`,
    `Reroll when below ${(a + 1) / 2}. Average max(k, ${(a + 1) / 2}) over all ${a} first rolls.`,
  );
  num(
    1,
    "Continuous distributions",
    3,
    `A density is proportional to x² on [0, ${n}] and zero elsewhere. Find its mean.`,
    (3 * n) / 4,
    "units",
    `Normalise before integrating x times the density.`,
    `The integral of x² is ${n}³/3 over the interval. Divide the integral of x³, ${n}⁴/4, by this to get 3 × ${n}/4.`,
  );
  num(
    1,
    "Statistics",
    2,
    `X has variance ${n}, Y has variance ${a}, and their covariance is 2. Find Var(2X − Y).`,
    4 * n + a - 8,
    "units²",
    `Square coefficients on the variances.`,
    `Use 4 Var(X) + Var(Y) − 4 Cov(X,Y). The cross term carries the minus sign.`,
  );
  num(
    5,
    "Allocation",
    1,
    `Split ${2 * a + n} tasks between two desks. Desk A takes ${n} more than B. How many does B take?`,
    a,
    "tasks",
    `Write A in terms of B.`,
    `Subtract the extra ${n} tasks then halve the remaining ${2 * a}.`,
  );
  num(
    5,
    "Workflow",
    1,
    `After a ${n}-minute briefing, two teams work in parallel for ${a} and ${b} minutes. Both must finish before a 5-minute handover. Earliest total duration?`,
    n + Math.max(a, b) + 5,
    "minutes",
    `Only the slower branch constrains the finish.`,
    `Add ${n}, the larger of ${a} and ${b}, and 5. Adding both parallel times would overstate the delay.`,
  );
  return out;
}
const fixed: Question[] = [];
function choice(
  cat: number,
  skill: string,
  level: number,
  text: string,
  choices: string[],
  why: string,
  context?: string,
  diagram?: number[],
  correct = 0,
) {
  const id = "v1-fixed-" + fixed.length;
  fixed.push({
    id,
    cat,
    skill,
    level,
    text,
    choices: shuffle(choices, 321 * fixed.length + 71),
    key: choices[correct],
    why,
    context,
    diagram,
    hint: [
      "Try the statements separately before combining them.",
      "Count equally likely outcomes.",
      "Underline the exact words that prove or contradict the claim.",
      "Try constructing one counterexample.",
      "Track one feature at a time.",
      "Place mandatory links first.",
      "Consider immediate risk, authority and communication.",
      "Start with the meaning of each term.",
    ][cat],
  });
}
const suff = [
  "A alone",
  "B alone",
  "Both together only",
  "Either alone",
  "Neither, even together",
];
choice(
  0,
  "Data sufficiency",
  1,
  "Find positive integer x. A. x divides 15. B. x is even or equals 5. Which information suffices?",
  suff,
  "A allows 1, 3, 5 and 15. B allows every positive even number and 5. Only 5 satisfies both.",
  undefined,
  undefined,
  2,
);
choice(
  0,
  "Data sufficiency",
  2,
  "Is real x positive? A. x² = 9. B. x³ > 0. Which information suffices?",
  suff,
  "A allows both signs. An odd power has the same sign as its base so B gives a definite yes.",
  undefined,
  undefined,
  1,
);
choice(
  0,
  "Data sufficiency",
  2,
  "Find the product of real numbers x and y. A. x+y = 4. B. x²+y² = 10. Which information suffices?",
  suff,
  "Neither sum fixes the product alone. Squaring A gives 16 = 10 + 2xy so xy = 3.",
  undefined,
  undefined,
  2,
);
const tf = ["True", "False", "Cannot determine"];
const p0 =
  "A regional rail operator opened two quiet workspaces in March. Both are free for passengers holding a same-day ticket. At North Quay, passengers can reserve a desk online up to the evening before travel. At East Gate, desks are offered in order of arrival. Each site has ten desks, but two at East Gate are reserved for staff training every Wednesday morning. A review of demand will take place in September. Managers will decide then whether to extend the trial to other stations. No additional sites have yet been approved.";
choice(
  2,
  "Passage evidence",
  1,
  "Each site has the same number of desks.",
  tf,
  "Both have ten. Availability can differ from capacity.",
  p0,
  undefined,
  0,
);
choice(
  2,
  "Passage evidence",
  1,
  "An East Gate passenger can book a desk the night before.",
  tf,
  "East Gate operates in order of arrival. Only North Quay offers reservations.",
  p0,
  undefined,
  1,
);
choice(
  2,
  "Passage evidence",
  1,
  "Demand is higher at North Quay.",
  tf,
  "No usage figures are provided. Booking arrangements alone do not establish demand.",
  p0,
  undefined,
  2,
);
const p1 =
  "A software team is testing a new ticket queue. During April only requests marked urgent were routed through the trial. From May, all billing queries will join the trial as well. Other requests will remain with the original team unless marked urgent. A weekly summary records the number of closed tickets but excludes any ticket reopened before the report is compiled. The trial manager expects fewer delays, although the current report does not include response times. A separate survey will ask customers about their experience.";
choice(
  2,
  "Passage evidence",
  1,
  "All billing queries used the new queue in April.",
  tf,
  "Only urgent requests were routed through. The passage never says whether any non-urgent billing queries existed.",
  p1,
  undefined,
  2,
);
choice(
  2,
  "Passage evidence",
  1,
  "A ticket reopened before the report is counted as closed.",
  tf,
  "The summary explicitly excludes those tickets.",
  p1,
  undefined,
  1,
);
choice(
  2,
  "Passage evidence",
  1,
  "An urgent billing question will enter the trial in May.",
  tf,
  "Both urgency and the May expansion cover this case.",
  p1,
  undefined,
  0,
);
const p2 =
  "An insurance co-operative invited every member to vote on extending telephone support into the evening. Just under a third responded. Of those who replied, most preferred an extra hour on weekdays to a Saturday service. The board has agreed to pilot weekday evening calls in the northern branch for eight weeks. During the pilot, staff will record call volumes and offer callers an anonymous survey. The southern branch will retain its usual hours until the board has considered the evidence. The budget for next year is still under discussion.";
choice(
  2,
  "Passage evidence",
  1,
  "Most of the entire membership voted for evening calls.",
  tf,
  "Fewer than a third replied, so even unanimous replies would not constitute a majority of all members.",
  p2,
  undefined,
  1,
);
choice(
  2,
  "Passage evidence",
  1,
  "The northern branch will trial longer weekday hours.",
  tf,
  "The board agreed to an eight-week weekday evening pilot.",
  p2,
  undefined,
  0,
);
choice(
  2,
  "Passage evidence",
  1,
  "The co-operative can afford a permanent extension.",
  tf,
  "The budget is still under discussion. Nothing establishes affordability.",
  p2,
  undefined,
  2,
);
choice(
  1,
  "Symmetry",
  1,
  "Two different digits are drawn in order, uniformly without replacement from 1 to 8. Chance the second exceeds the first?",
  ["1/2", "7/16", "1/8", "3/4"],
  "Reversing a pair swaps greater and smaller. There are no ties. With replacement, 8 of 64 tie and 28 of 64 increase.",
);
choice(
  1,
  "Counting outcomes",
  2,
  "Three independent fair six-sided dice are rolled. Chance that the two largest both show six?",
  ["2/27", "1/36", "1/18", "1/216"],
  "Exactly two sixes give 3 × 5 outcomes. Three sixes add one more. Divide 16 by 216.",
);
choice(
  1,
  "Stopping time",
  3,
  "Three crates hold two tokens each. At each step choose a non-empty crate uniformly and remove one token. Expected steps until one crate is empty?",
  ["26/9", "8/3", "3", "7/2"],
  "The first two draws are certain. Surviving two needs different crates (2/3), then a third distinct crate (2/9 overall). Add 1 + 1 + 2/3 + 2/9.",
);
choice(
  3,
  "Assumptions",
  1,
  "“Moving inductions online will save travel costs because recruits can join from home.” Which assumption connects the reason to the claim?",
  [
    "Some recruits would otherwise incur travel costs",
    "Everyone prefers online meetings",
    "Recruitment will grow",
  ],
  "If nobody incurs travel costs there is nothing to save. Preference and growth are irrelevant.",
);
choice(
  3,
  "Deduction",
  1,
  "Every published note has approval. This note is approved. What must follow?",
  ["Its publication status is unknown", "It was published", "It was rejected"],
  "Approval is necessary, yet an approved draft may still be waiting for publication.",
);
choice(
  3,
  "Interpretation",
  1,
  "Absences fell the month a new rota began. What is justified from this alone?",
  [
    "The changes coincided",
    "The rota caused the fall",
    "The fall will continue",
  ],
  "Seasonal changes could also explain the fall. No comparison or forecast is supplied.",
);
choice(
  3,
  "Evaluation",
  1,
  "Should a library add Sunday hours to meet unmet demand? Which is the strongest supporting evidence?",
  [
    "Repeated capacity turnaways during a Sunday pilot",
    "A neighbouring site has new desks",
    "One tutor likes Sundays",
  ],
  "Turnaways directly measure local unmet demand. One preference cannot establish scale.",
);
choice(
  3,
  "Inference",
  2,
  "Seats were assigned by lottery. Seven of eight winners live nearby. What can we infer about the applicant pool?",
  [
    "At least seven applicants live nearby",
    "Most applicants live nearby",
    "All local applicants won",
  ],
  "The winners establish a lower bound. A sample this size does not prove a majority.",
);
choice(
  3,
  "Formal logic",
  2,
  "In classical logic every late file is flagged. No file was late. Is the rule satisfied?",
  ["Yes", "No", "Only if no file was flagged"],
  "A violation requires a late unflagged file. There is no late file. The rule does not forbid other flags.",
);
choice(
  3,
  "Sampling",
  1,
  "An app surveys only daily users. Which conclusion is least defensible?",
  [
    "All residents find it easy to use",
    "The survey reached regular users",
    "Occasional users were excluded",
  ],
  "The sample omits people who rarely use the app, potentially including those struggling with it.",
);
choice(
  5,
  "Ordering",
  0,
  "B precedes A. C immediately follows A. Which order is valid?",
  ["BAC", "ABC", "BCA", "CAB"],
  "Keep AC together. B must be before the pair.",
);
choice(
  5,
  "Scheduling",
  1,
  "A meeting lasts 45 minutes. The first desk is free 10.00–11.15, the second 10.30–12.00. When must it start to use both?",
  ["10.30", "10.00", "10.45", "11.15"],
  "The overlap is exactly 45 minutes from 10.30. Any later start overruns.",
);
choice(
  5,
  "Assignment",
  1,
  "Each team takes one distinct room. X cannot take 1 or 3. Y cannot take 3. Who takes room 1?",
  ["Y", "X", "Z", "Impossible"],
  "X takes 2. That leaves 1 and 3. Y can only take 1.",
);
choice(
  5,
  "Dependencies",
  2,
  "Launch needs audit and design. Audit requires data. Design and data can start now. Each step takes one day, with unlimited staff. Earliest launch completion?",
  ["Day 3", "Day 2", "Day 4", "Day 1"],
  "Data and design finish together on day 1. Audit follows on day 2. Launch finishes on day 3.",
);
choice(
  6,
  "Confidentiality",
  0,
  "A teammate asks you to send a client file to their personal inbox because their work laptop is offline. What should you do first?",
  [
    "Decline and help arrange approved access",
    "Send only the first page",
    "Ignore the message",
  ],
  "Protect access while helping resolve the blocker. Even an extract may be sensitive and silence leaves the problem unresolved.",
);
choice(
  6,
  "Quality control",
  1,
  "You find duplicate rows just before a client update. You cannot yet tell if the headline figure changes. What is the best first step?",
  [
    "Flag the uncertainty to the lead and check the affected total",
    "Quietly delete similar rows",
    "Send the figure and investigate later",
  ],
  "The lead needs timely information. Similar rows may be legitimate and sending an unchecked figure spreads the risk.",
);
choice(
  6,
  "AI verification",
  1,
  "A drafting assistant cites a report you cannot locate. Your manager wants a briefing today. What should you do?",
  [
    "Verify from an approved source or remove the claim and flag the gap",
    "Keep the precise-looking citation",
    "Ask the assistant to confirm its own citation",
  ],
  "Independent verification matters. Confidence or repeated generation cannot establish that a report exists.",
);
choice(
  6,
  "Prioritisation",
  1,
  "Two managers assign work due tonight. Each job needs the remaining afternoon. Your supervisor is available. What is most useful?",
  [
    "Explain both estimates now and agree priorities with the owners",
    "Choose the more interesting task silently",
    "Promise both jobs and rush them",
  ],
  "Make the capacity conflict visible early. Silent choices surprise stakeholders and rushing risks quality.",
);
choice(
  6,
  "Inclusion",
  0,
  "A remote teammate keeps being talked over during a decision. You are chairing. What is most constructive?",
  [
    "Pause and invite them to finish before the decision",
    "Ask privately after the decision",
    "Assume they agree",
  ],
  "An invitation restores a genuine opportunity to influence the decision. Later comments may arrive too late and silence does not signal agreement.",
);
choice(
  6,
  "Client service",
  1,
  "A client asks you to promise an earlier delivery date. Scheduling is outside your authority. What should you say?",
  [
    "Clarify their need and agree when you will confirm with scheduling",
    "Promise the date immediately",
    "Say no without checking",
  ],
  "A specific follow-up manages expectations while respecting authority. The alternatives either overpromise or miss a possible solution.",
);
choice(
  6,
  "Feedback",
  0,
  "A reviewer says your summary is hard to follow. You have time for one rewrite. What is the best response?",
  [
    "Ask which decision was unclear and test a revised opening",
    "Add all your background research",
    "Defend the original order",
  ],
  "Clarifying the reader’s need guides revision. More volume can obscure the decision and defensiveness misses useful input.",
);
choice(
  6,
  "Accountability",
  1,
  "You sent an outdated internal slide to a group preparing for a meeting. The correct version is approved. What next?",
  [
    "Notify recipients promptly, identify the error and share the correct version",
    "Only replace your own copy",
    "Wait for a question",
  ],
  "Recipients may act on the previous version. Explicit correction prevents confusion better than a silent edit or delay.",
);
choice(
  7,
  "Accounting",
  0,
  "A client pays a previously recognised invoice. Ignoring fees, what happens immediately?",
  [
    "Cash rises and receivables fall",
    "Revenue is recognised again",
    "Inventory rises",
  ],
  "The sale was already recognised. Collection swaps a receivable for cash.",
);
choice(
  7,
  "Valuation",
  1,
  "Holding positive future cash flows fixed, what does a higher discount rate do to their present value?",
  ["Decreases it", "Increases it", "Leaves it unchanged"],
  "Each denominator (1+r) to the power of time increases, shrinking each discounted amount.",
);
choice(
  7,
  "Insurance",
  1,
  "Claims are £64 and expenses £27 per £100 earned premium. Using earned premium for both, what is the combined ratio?",
  ["91%", "37%", "109%", "64%"],
  "Add claims and expenses then divide by earned premium. Ignoring expenses gives the loss ratio.",
);
choice(
  7,
  "Technology",
  1,
  "Which property lets a binary search discard half a list after one comparison with the middle value?",
  ["Sorted order", "Unique entries", "Even length"],
  "Order bounds all entries to one side. Duplicates and odd lengths are compatible with binary search.",
);
choice(
  7,
  "Markets",
  0,
  "A dealer quotes 98 bid and 101 ask. Ignoring fees, how much does a customer pay to buy one unit immediately?",
  ["101", "98", "99.5"],
  "The dealer sells at the ask. The bid applies to a customer selling, and the midpoint is not an executable quote here.",
);
choice(
  7,
  "Commercial reasoning",
  1,
  "Two proposals have the same fee. One includes unlimited revisions. What information best helps estimate the difference in delivery costs?",
  [
    "Expected revision volume and hours per change",
    "The proposal font",
    "The date of the first enquiry alone",
  ],
  "Estimate extra labour from likely scope and effort. Equal fees do not guarantee equal margins.",
);
choice(
  7,
  "Consulting",
  1,
  "Sales volume is flat and revenue has fallen for a single unchanged product. What must have fallen?",
  ["Average realised selling price", "Fixed costs", "Production capacity"],
  "Revenue equals units sold times realised price. Costs and unused capacity do not enter this identity.",
);
const shapes = ["Circle", "Triangle", "Square", "Diamond"];
for (const [name, seq, k, why] of [
  ["Sequence", [0, 1, 2, 0, 1], 2, "Repeat the three shapes in order."],
  ["Mirror", [1, 2, 0, 3, 0, 2], 1, "Reflect around the central diamond."],
  ["Alternating", [2, 1, 2, 0, 2, 3], 2, "All odd positions are squares."],
  ["Pairs", [3, 3, 1, 1, 0], 0, "Each shape appears twice consecutively."],
  [
    "Growing groups",
    [0, 1, 1, 2, 2, 2, 3, 3, 3],
    3,
    "Group sizes grow from one to four.",
  ],
  [
    "Rotation",
    [0, 1, 2, 3, 0, 1, 2],
    3,
    "After the square comes a diamond in this repeating four-shape cycle.",
  ],
] as const)
  choice(
    4,
    name,
    0,
    "Which shape comes next using the stated rule? " + name,
    shapes,
    why,
    undefined,
    [...seq],
    k,
  );
export const bank = [...generate(0), ...fixed];
export function sample(seed: number) {
  return [...generate(seed), ...fixed];
}
export const catalogue = bank.map(({ cat, level, skill, id }) => ({
  cat,
  level,
  skill,
  id,
}));
