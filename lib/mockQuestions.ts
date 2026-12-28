import {
  calc,
  option,
  randomFor,
  shuffle,
  type Calculation,
  type MockQuestion,
  type Random,
} from "./mockItemsCore.ts";
import { financeCases } from "./mockItemsFinance.ts";
import { techCases } from "./mockItemsTech.ts";
import { extensions } from "./mockExtensions.ts";
import { sectorItems } from "./sectorItems.ts";
export type { MockQuestion } from "./mockItemsCore.ts";

const work: Record<string, [string, string, string]> = {
  law: ["legal team", "client briefing", "completion date"],
  engineering: ["design team", "prototype test report", "measured output"],
  banking: ["deal team", "valuation model", "net debt figure"],
  markets: ["trading desk", "position report", "closing quote"],
  quant: ["quant team", "strategy backtest", "execution cost assumption"],
  asset: ["fund team", "portfolio report", "benchmark return"],
  private: ["investment committee", "buyout model", "entry valuation"],
  accounting: ["audit team", "reconciliation", "closing balance"],
  risk: ["risk committee", "stress report", "exposure estimate"],
  insurance: ["pricing team", "reserve review", "estimated claim cost"],
  research: ["research team", "earnings model", "revenue estimate"],
  wealth: ["advisory team", "portfolio review", "planned withdrawal"],
  software: ["engineering team", "release plan", "build number"],
  data: ["analytics team", "performance dashboard", "active user count"],
  ai: ["model team", "validation report", "holdout sample size"],
  product: ["product team", "experiment report", "activation rate"],
  security: ["controls team", "access inventory", "review date"],
  cloud: ["platform team", "capacity forecast", "peak demand estimate"],
};
const technology = new Set([
  "software",
  "data",
  "ai",
  "product",
  "security",
  "cloud",
]);
const towns = [
  "Leeds",
  "Cardiff",
  "Manchester",
  "Bristol",
  "Belfast",
  "York",
  "Bath",
  "London",
  "Edinburgh",
  "Glasgow",
];
const groups = [
  "Amber",
  "Cedar",
  "Slate",
  "Aster",
  "Orchid",
  "Iris",
  "Lime",
  "Teal",
  "Moss",
  "Ruby",
];

type PickItem = <T>(items: T[], section: string) => T;
function numerical(r: Random, client: string, site: string, pick: PickItem) {
  const x = r(3, 9),
    y = r(12, 23),
    p = r(4, 15) * 5,
    q = r(5, 17) * 5;
  const t = [
    [client, "Assigned", "Completed"],
    [site, String(x * 20), String((x * p) / 5)],
    ["Remote", String(y * 20), String((y * q) / 5)],
  ];
  const items: Calculation[] = [
    [
      "Completion rates",
      `What percentage of assigned cases did the ${site} group complete?`,
      p,
      `Divide completed by assigned. 100 × ${(x * p) / 5} ÷ ${x * 20}`,
      [100 - p, q],
    ],
    [
      "Remaining volumes",
      `How many ${client} cases are still incomplete across both groups?`,
      (x * (100 - p)) / 5 + (y * (100 - q)) / 5,
      `Subtract both completed counts from total assignments. ${(x + y) * 20} − ${(x * p) / 5} − ${(y * q) / 5}`,
      [(x * p) / 5 + (y * q) / 5],
    ],
    [
      "Target gap",
      `For ${client}, how many more completed cases would bring the remote group to exactly 90% of its assigned cases?`,
      (y * (90 - q)) / 5,
      `Deduct current completions from the target. ${y * 20} × 90% − ${(y * q) / 5}`,
      [(y * (100 - q)) / 5, 18 * y],
    ],
    [
      "Rate comparison",
      `For ${client}, find the absolute gap in percentage points between the two completion rates.`,
      Math.abs(q - p),
      `The two percentages are ${p} and ${q}. The absolute difference is |${p} − ${q}|`,
      [Math.abs((x * p) / 5 - (y * q) / 5), p + q],
    ],
    [
      "Weighted totals",
      `Each completed ${site} case earns 3 points and each completed remote case earns 2. Find the total.`,
      (3 * x * p) / 5 + (2 * y * q) / 5,
      `Weight completions, not assignments. 3 × ${(x * p) / 5} + 2 × ${(y * q) / 5}`,
      [(2 * x * p) / 5 + (3 * y * q) / 5],
    ],
  ];
  const n = r(7, 18),
    cost = r(22, 59),
    hours = r(3, 7);
  const budgets: Calculation[] = [
    [
      "Unit economics",
      `${client} has a £${cost * n + hours} budget. After a fixed £${hours} charge, how many whole licences at £${cost} each can it buy?`,
      n,
      `Remove the fixed charge before dividing. (${cost * n + hours} − ${hours}) ÷ ${cost}`,
    ],
    [
      "Productivity",
      `${client} has ${x} reviewers who clear ${x * n} tickets per hour in total. At the same individual rate, how many could ${x + 2} reviewers clear in ${hours} hours?`,
      (x + 2) * n * hours,
      `Scale the individual hourly rate. ${n} × ${x + 2} × ${hours}`,
    ],
    [
      "Budget variance",
      `${client} expects to spend £${cost * 100} but costs rise ${p}% before a fixed £${n * 10} rebate. How much above budget in pounds is final spending?`,
      cost * p - n * 10,
      `Only the uplift less the rebate is above budget. ${cost * 100} × ${p}% − ${n * 10}`,
    ],
    [
      "Break-even",
      `${client} sells seats at £${cost + hours}. Each costs £${hours} to deliver and the fixed fee is £${cost * n - 1}. How many seats must be sold to cover all costs?`,
      n,
      `Contribution per seat is £${cost}. Round up to a whole seat. ceil(${cost * n - 1} ÷ ${cost})`,
    ],
    [
      "Capacity planning",
      `${client} needs ${n} reports with ${hours} pages each. Each page takes ${x} minutes to check. How many minutes of checking are required?`,
      n * hours * x,
      `Multiply the pages in all reports by minutes per page. ${n} × ${hours} × ${x}`,
    ],
  ];
  return [calc(r, pick(items, "table"), t), calc(r, pick(budgets, "budgets"))];
}

function logic(r: Random, client: string, pick: PickItem) {
  const [a, b, c, d] = shuffle(
    ["Imani", "Leo", "Nora", "Ravi", "Suki", "Toby", "Maya", "Jack"],
    r,
  );
  const labels = [a, b, c, d];
  const slot = r(0, 3);
  const variants = [
    [
      `${c} speaks immediately after ${b}. ${d} speaks last and ${a} speaks before ${b}.`,
      `${d} is fourth, so ${a} must precede the adjacent pair ${b} and ${c}.`,
    ],
    [
      `${a} speaks before ${c}. ${b} is second and ${d} follows immediately after ${c}.`,
      `The adjacent pair ${c} and ${d} cannot occupy second place, so they must be third and fourth.`,
    ],
    [
      `${d} speaks later than ${b}. ${c} is third and ${a} is immediately before ${b}.`,
      `Only the first two slots can contain the pair ${a} and ${b}, leaving the last slot for ${d}.`,
    ],
    [
      `${b} is earlier than ${c}, who is earlier than ${d}. ${a} is earlier than ${b}.`,
      `The three earlier-than rules form a single chain from ${a} to ${d}.`,
    ],
  ];
  const [facts, why] = pick(variants, "order");
  const order = option(
    "Deductive logic",
    `Each of four speakers at ${client} speaks once. ${facts} Who speaks ${["first", "second", "third", "fourth"][slot]}?`,
    labels[slot],
    labels.filter((x) => x !== labels[slot]),
    why + " Order: " + labels.join(" → ") + ".",
  );
  const first = r(3, 26),
    gap = r(2, 9),
    inc = r(1, 6);
  const patterns: [
    string,
    (last: number, step: number, seq: number[]) => number,
  ][] = [
    [
      `The gaps grow by ${inc}. Add ${gap + 6 * inc} next`,
      (v, i) => v + gap + i * inc,
    ],
    [
      `Alternate adding ${gap + inc} and subtracting ${inc}. Next subtract ${inc}`,
      (v, i) => v + (i % 2 ? gap + inc : -inc),
    ],
    [`Double, then add ${inc}`, (v) => 2 * v + inc],
    [
      `Odd positions rise by ${gap}, even positions by ${gap + inc}. Next add ${gap} to the fifth term`,
      (v, i, list) =>
        i === 1 ? first + 40 : list[i - 2] + gap + (i % 2 ? inc : 0),
    ],
    [
      `From the third term add the previous two plus ${inc}`,
      (v, i, list) => (i === 1 ? gap : v + list[i - 2] + inc),
    ],
    [
      `Alternate doubling and adding ${gap}. Next add ${gap}`,
      (v, i) => (i % 2 ? v * 2 : v + gap),
    ],
    [
      `Add consecutive squares starting with 1. Next add 36`,
      (v, i) => v + i * i,
    ],
  ];
  const [rule, next] = pick(patterns, "sequence");
  const list = [first];
  for (let i = 1; i <= 6; i++) list.push(next(list[i - 1], i, list));
  const answer = list.pop()!;
  return [
    order,
    calc(r, [
      "Inductive logic",
      `Which number best continues this sequence? ${list.join(", ")}, …`,
      answer,
      rule,
      [list[5] + gap, list[5] + list[4], 2 * list[5]],
    ]),
  ];
}

function evidence(r: Random, client: string, site: string, pick: PickItem) {
  const a = r(20, 49),
    b = r(8, 15),
    n = r(3, 7),
    p = r(55, 89);
  const x = option;
  const evidenceItems = [
    x(
      "Evidence quality",
      `${client} surveyed ${a * 100} volunteers. ${p}% preferred the new interface. Which claim is supported?`,
      `Most respondents preferred the new interface.`,
      [
        "Most eligible users prefer the new interface.",
        "The change increased average productivity.",
        "Every team favoured the new interface.",
      ],
      `The figure is above 50% for respondents. A voluntary sample does not establish representativeness, productivity or subgroup results.`,
    ),
    x(
      "Causal inference",
      `${client} cut processing time from ${a} to ${b} minutes in the same week it added ${n} analysts and changed software. What can you conclude?`,
      "Time fell, but the software effect is uncertain.",
      [
        "The software caused the whole reduction.",
        "Staffing caused the whole reduction.",
        "The changes contributed equal amounts.",
      ],
      "Two changes occurred together without a comparison group. The before-and-after figures show a fall but cannot allocate cause.",
    ),
    x(
      "Interpreting samples",
      `${client} checked every tenth record after a random start. ${n} out of ${a} sampled records had errors. Which statement follows?`,
      `At least ${n} records in the full file had errors.`,
      [
        `Exactly ${n} records in the full file had errors.`,
        "The unsampled records were all correct.",
        "Every block of ten contained an error.",
      ],
      "The observed errors are part of the file. The sample leaves the remaining records unobserved.",
    ),
    x(
      "Comparing evidence",
      `${client} reports average response time falling from ${a} to ${b} minutes. The median rose by ${n} minutes. Which reading is justified?`,
      "The two measures moved in opposite directions.",
      [
        "Most individual responses became faster.",
        "The slowest response definitely improved.",
        "The report must contain an arithmetic error.",
      ],
      "A few extreme values can shift the mean differently from the median. Neither statistic identifies every individual change.",
    ),
    x(
      "Selection effects",
      `${client} reports that ${p}% of employees who finished an optional course met a target, compared with ${p - n}% of non-participants. Why is a causal interpretation uncertain?`,
      "Employees selected themselves into training.",
      [
        "The groups necessarily had identical skills.",
        "The target cannot be measured numerically.",
        "A percentage gap always proves causation.",
      ],
      "Course participants may differ in prior preparation. The observed association alone cannot isolate a course effect.",
    ),
  ];
  const verbal = [
    x(
      "Reading rules",
      `At ${site}, all reports over ${a} pages require manager approval. Approval may also be requested voluntarily. A ${b}-page report has approval. Which conclusion follows?`,
      "Its length alone did not require approval.",
      [
        "Approval proves its length was misstated.",
        "Short reports may never receive approval.",
        "It must have broken the approval rule.",
      ],
      `${b} is below the threshold of ${a}. A short report can still be approved through the voluntary route.`,
    ),
    x(
      "Reading rules",
      `Every file archived by ${site} has an owner. Of ${a} submissions, ${n} have no owner. What must be true?`,
      "None of the ownerless submissions is archived.",
      [
        "All submissions with owners are archived.",
        "Every unarchived file lacks an owner.",
        "All submissions will eventually be archived.",
      ],
      "Ownership is necessary to archive a submission. Having an owner alone does not guarantee archiving.",
    ),
    x(
      "Reading rules",
      `${site} publishes a digest only if two reviewers sign off and at least ${b} replies are logged. There were ${a} replies. One reviewer declined and only one signed. What follows?`,
      "The digest cannot yet be published.",
      [
        "Enough replies guarantee publication.",
        "A decline counts as a second sign-off.",
        "A surplus of replies replaces one reviewer.",
      ],
      "Both conditions are necessary. The reply count is sufficient but the second signature is missing.",
    ),
    x(
      "Verbal inference",
      `${site} assigned every urgent ticket to a specialist. Of ${a} tickets, ${n} urgent cases were resolved today. What is certain?`,
      `At least ${n} resolved tickets had a specialist.`,
      [
        "Only urgent tickets had specialists.",
        "Every specialist resolved a ticket today.",
        `Exactly ${n} tickets were urgent.`,
      ],
      "The resolved urgent cases satisfy the assignment rule. Neither all assignments nor the total urgent count is given.",
    ),
    x(
      "Reading rules",
      `A ${site} pilot accepts cases with at least ${b} observations unless marked incomplete. A complete case has exactly ${b} observations. How does this rule apply?`,
      "It meets the stated entry condition.",
      [
        "It needs one additional observation.",
        "It is excluded by the exception.",
        "Its eligibility depends on the mean value.",
      ],
      `“At least” includes equality. The case has ${b} observations and is complete.`,
    ),
  ];
  return [pick(evidenceItems, "evidence"), pick(verbal, "verbal")];
}

function judgement(
  r: Random,
  team: string,
  output: string,
  metric: string,
  client: string,
  pick: PickItem,
) {
  const mins = r(10, 45),
    n = r(2, 9),
    day = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"][r(0, 4)];
  const delivery = [
    [
      `The ${team} at ${client} needs the ${output} in ${mins} minutes. Two sources disagree on the ${metric}. Policy requires unresolved differences to be disclosed. What should you do?`,
      "Check the source dates and tell the lead what remains unresolved.",
      "Average both figures to keep the deadline and remove the caveat.",
      "Use the newest upload and postpone the discrepancy discussion.",
      "Delay every deliverable until the figures match, without an update.",
      "Checking dates may explain the conflict. Prompt disclosure lets the lead assess the impact while you investigate.",
    ],
    [
      `The ${team} is using your ${output}. You discover the ${metric} is wrong in ${n} sections. Team policy requires prompt correction with a record of who was affected. What comes first?`,
      "Flag the error to recipients, identify affected sections and log the fix.",
      "Replace the shared copy now and mention the edit at the next review.",
      "Record a correction privately and wait for recipients to ask about it.",
      "Change one example and leave recipients to adjust the other sections.",
      "People may already be relying on the error. Flagging its scope and recording the correction protects decisions and traceability.",
    ],
    [
      `${client} requires independent sign-off of the ${output}. The assigned reviewer is unavailable until ${day}. An authorised backup can review it in ${mins} minutes. What preserves the process with the least delay?`,
      "Give the backup the evidence and request a documented review.",
      "Wait until the assigned reviewer returns, regardless of the delay.",
      "Record a self-review as independent and release the current draft.",
      "Send the unreviewed draft for reliance and request approval later.",
      "The backup is independent and authorised, making a documented review possible without waiting for the original reviewer.",
    ],
    [
      `The ${team} asks you to reproduce the ${metric} in ${client}’s ${output}. The definition changed ${n} days ago. The report must use the definition valid on its reporting date. What is the first step?`,
      "Match the report date to the version history before recalculating.",
      "Apply the newest definition to all dates for a single comparison.",
      "Copy the prior result because its original reviewer approved it.",
      "Use whichever definition produces the smaller reported change.",
      "The report date determines the required version. Matching dates first avoids confusing a definition change with a change in performance.",
    ],
    [
      `The ${team} needs the ${output} from ${client} by ${day}. One input may be ${mins} minutes late. The lead wants an honest estimate and the earliest useful output. How should you respond?`,
      "Explain the dependency and offer verified sections with a revised time.",
      "Promise the original time because the delay has yet to be confirmed.",
      "Withhold all progress until every missing input becomes available.",
      "Insert last week’s number and describe the entire report as final.",
      "Sharing completed work and a conditional estimate meets both needs without presenting estimates as verified facts.",
    ],
  ];
  const people = [
    [
      `${client} asks for ${n} slides on the ${output} for first-time readers. They need to decide whether a change in the ${metric} matters. What should lead the briefing?`,
      "The decision, the size of the change and its main uncertainty.",
      "A full chronology of meetings and drafts prepared by the team.",
      "A list of technical abbreviations followed by the raw source data.",
      "The latest number alone, leaving its impact to the discussion.",
      "First-time readers need the decision and scale of the change before methodology. Naming uncertainty prevents false precision.",
    ],
    [
      `Your ${team} must resolve ${n} open items before ${day}. Two colleagues think the other owns the same item. Which response best prevents a missed handover?`,
      "Agree a named owner, deadline and completion check with both.",
      "Leave both colleagues on the list until one reports completion.",
      "Remove the unclear item from the list and revisit it after delivery.",
      "Ask each to work independently without discussing responsibilities.",
      "A named owner and checkpoint make responsibility explicit without duplicating the work.",
    ],
    [
      `${client} requests a summary of the ${output}. Recipients are authorised only for aggregates. The appendix has ${n} individual records. What is the appropriate response?`,
      "Prepare an approved aggregate view and check the recipient list.",
      "Keep the appendix but ask recipients to ignore the detailed rows.",
      "Replace only the names and include all individual-level values.",
      "Send the entire file to one recipient to summarise for the others.",
      "The authorisation applies to the level of detail. Removing names alone still leaves individual records.",
    ],
    [
      `Your ${team} has ${mins} minutes to compare two proposed changes to the ${output}. The lead requires a fair comparison using one criterion agreed before the meeting. What should you present?`,
      "Both options against that criterion, with assumptions shown.",
      "Each option against the separate measure it performs best on.",
      "The option supported by more senior staff without the comparison.",
      "A new measure chosen after seeing which option performs best.",
      "A consistent decision rule and disclosed assumptions support a fair comparison and meet the brief.",
    ],
    [
      `In a ${client} handover, the incoming analyst has ${mins} minutes to reproduce the ${metric} in the ${output}. Which handover best supports repeatability?`,
      "A dated input source, calculation steps and a check value.",
      "A screenshot of the result and the date of the next meeting.",
      "Only the latest output and a list of everyone who reviewed it.",
      "A high-level explanation without the version or assumptions.",
      "A reproducible handover identifies the input version, operation and expected result, allowing independent verification.",
    ],
  ];
  return [delivery, people].map((items, i) => {
    const [question, right, a, b, c, reason] = pick(items, "judgement" + i);
    return option(
      i ? "Communication" : "Workplace judgement",
      question,
      right,
      [a, b, c],
      reason,
    );
  });
}

// Rotate four families per paper through whole decks of 12 or 36. Both
// deck sizes preserve the aligned triples used for personalised starters.
// Keep the last four fixed so only the previous deck is needed at a seam.
function technicalMix<T>(role: string, set: number, cases: T[]) {
  const block = Math.floor(((set - 1) * 4) / cases.length);
  const offset = ((set - 1) * 4) % cases.length;
  const boundary = cases.length - 4;
  const deck = (index: number) =>
    shuffle(cases, randomFor(role + "/skills", index));
  const order = deck(block);
  if (block && offset < boundary) {
    const last = new Set(deck(block - 1).slice(boundary));
    const first = order.slice(0, boundary);
    first.sort((a, b) => Number(last.has(a)) - Number(last.has(b)));
    order.splice(0, boundary, ...first);
  }
  return order.slice(offset, offset + 4);
}

/** Each form draws four distinct technical families and eight mixed items. */
export function assessmentSet(role: string, set: number): MockQuestion[] {
  if (!Object.hasOwn(work, role)) throw new RangeError("Unknown role");
  if (!Number.isInteger(set) || set < 1 || set > 100)
    throw new RangeError("Set must be 1 to 100");
  const r = randomFor(role, set);
  const [team, output, metric] = work[role];
  const location = ((set - 1) * 37 + role.length * 13) % 100;
  const site = towns[location % 10],
    client = groups[Math.floor(location / 10)] + " " + site;
  const specialist =
    role === "law" || role === "engineering"
      ? technicalMix(role, set, sectorItems(role, r, client))
      : technicalMix(role, set, [
          ...(technology.has(role)
            ? techCases(role, r)
            : financeCases(role, r)),
          ...extensions(role, r),
        ]).map((item) => calc(r, item));
  const technical = specialist.map((q) => ({ ...q, technical: true }));
  // Rotate each section independently and keep the first item of a new
  // cycle distinct from the previous cycle's last item.
  const pick: PickItem = (items, section) => {
    const cycle = Math.floor((set - 1) / items.length);
    const deck = (i: number) =>
      shuffle(items, randomFor(role + "/" + section, i));
    const order = deck(cycle);
    if (cycle && order[0] === deck(cycle - 1).at(-1))
      [order[0], order[1]] = [order[1], order[0]];
    return order[(set - 1) % order.length];
  };
  const combined = [
    ...technical,
    ...numerical(r, client, site, pick),
    ...logic(r, client, pick),
    ...evidence(r, client, site, pick),
    ...judgement(r, team, output, metric, client, pick),
  ];
  return shuffle(combined, r).map((q) => {
    const choices = shuffle(q.choices, r);
    return { ...q, choices, answer: choices.indexOf(q.choices[q.answer]) };
  });
}
