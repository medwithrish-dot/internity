import { reasoningInterview, casesByPack } from "./reasoningInterview.ts";
import { disciplines } from "./interviewDisciplines.ts";
import { questions, references, caseNotes } from "./interview.ts";
import { roles, shuffle } from "./types.ts";
export type Topic = keyof typeof questions;
export type InterviewPrompt = {
  card?: import("./concepts.ts").Concept;
  id: string;
  topic: Topic;
  prompt: string;
  reference?: string;
  field?: string;
};
export const topics = Object.keys(questions) as Topic[];
export const packs = [
  [
    "general",
    "Build a clear introduction, explain an initiative and handle a decision.",
    "motivation-0",
    "behavioural-0",
    "case-1",
  ],
  [
    "banking",
    "Value cash flows, explain financing and defend your interest in banking.",
    "motivation-1",
    "technical-1",
    "behavioural-17",
  ],
  [
    "quant",
    "Calculate an expectation, talk about uncertainty and test assumptions.",
    "technical-2",
    "behavioural-20",
    "technical-4",
  ],
  [
    "insurance",
    "Explain losses, reserves and what makes a sample representative.",
    "technical-6",
    "behavioural-5",
    "motivation-2",
  ],
  [
    "consulting",
    "Structure a case and explain how you would influence a client.",
    "case-0",
    "behavioural-15",
    "motivation-3",
  ],
  [
    "law",
    "Consider client priorities, commercial risks and professional boundaries.",
    "behavioural-23",
    "motivation-1",
    "behavioural-10",
  ],
  [
    "technology",
    "Explain a data structure, debug a change and discuss complexity.",
    "technical-5",
    "behavioural-33",
    "strengths-1",
  ],
  [
    "accounting",
    "Walk through transactions and explain how you would verify an error.",
    "technical-3",
    "behavioural-7",
    "technical-7",
  ],
  [
    "engineering",
    "Explain a model, test an assumption and defend your design decision.",
    "behavioural-7",
    "motivation-1",
    "strengths-1",
  ],
];
const specialist: [string, string][][] = [
  [],
  [
    [
      "Why can a profitable business run short of cash?",
      "A credit sale may be recognised before collection. Also consider inventory, capital spending and debt repayments. Walk through a timing example.",
    ],
    [
      "Two firms earn the same operating profit. Why might buyers pay different amounts?",
      "Discuss growth, durability, reinvestment requirements, risk and cash conversion. Distinguish the value of the operations from the equity value.",
    ],
    [
      "How would you check whether two companies make useful valuation peers?",
      "Start with revenue mix, markets, margins, growth and capital intensity. Check the same reporting period and consistent definitions before comparing multiples.",
    ],
  ],
  [
    [
      "A fair coin is tossed until the first head. What is the expected number of tosses?",
      "One toss is certain. After tails the process restarts. E = 1 + E/2 so E = 2.",
    ],
    [
      "A ticket pays 10 points on a six and zero otherwise. What is its fair value for a risk-neutral player using a fair die?",
      "The expected payoff is 10/6, about 1.67 points. This assumes no costs and risk neutrality.",
    ],
    [
      "Pick two different numbers uniformly from 1 to 5, in order. How likely is an increasing pair?",
      "Pair every ordered draw with its reversal. With no ties exactly half increase. There are 10 increasing pairs out of 20.",
    ],
  ],
  [
    [
      "Why might an insurer set money aside for events that nobody has reported yet?",
      "Losses can occur before a policyholder files a claim. Distinguish the event date from the reporting date and estimate delays from historical experience.",
    ],
    [
      "Claim frequency is 4% per policy year and mean severity is £2,000 per claim. Estimate annual loss cost per policy.",
      "Interpreting frequency as 0.04 claims per year gives £80. Explain that expenses, uncertainty and other pricing considerations sit outside this simple estimate.",
    ],
    [
      "Why might a fall in average claim size be misleading?",
      "The mix of customers or reporting delays could have changed. Segment comparable cohorts and allow for outstanding claims before interpreting the movement.",
    ],
  ],
  [
    [
      "A shop sees fewer transactions but higher sales. What would you investigate first?",
      "Break revenue into transactions times average basket value. Split basket changes by price and quantity, then check mix, discounts and margin.",
    ],
    [
      "How would you estimate demand for a bike hire service on campus?",
      "Define a time period and eligible population. Multiply by likely take-up and trips per user, consider capacity and seasonality, and validate against a trial.",
    ],
    [
      "A pilot improves retention at one site. What would you check before expanding it?",
      "Check baseline comparability, how people were selected, the time window, implementation costs and alternative explanations. Suggest a staged comparison.",
    ],
  ],
  [
    [
      "A supplier wants a longer exclusive arrangement. What would you ask the client before a partner meeting?",
      "Clarify commercial objectives, alternatives, reliance on this supplier, cost of switching and consequences of disruption. Flag issues for qualified review.",
    ],
    [
      "A client asks for an immediate answer on a term you have not researched. How do you respond?",
      "Clarify urgency, state what needs checking and agree a response time with your supervisor. Avoid offering an unsupported conclusion.",
    ],
    [
      "Two teams want the same deal to close quickly. Why might their priorities still differ?",
      "Contrast certainty, timing, price, risk allocation and obligations after completion. Ask which constraints are essential for each side.",
    ],
  ],
  [
    [
      "How would you detect duplicate student IDs in a list?",
      "Insert IDs into a set and check membership before adding each one. Expected linear time and linear extra space. Discuss sorting as an alternative.",
    ],
    [
      "A submission is saved twice when a user retries on a slow connection. How would you investigate and fix it?",
      "Trace one request, reproduce with a delayed reply and check the database. A stable request ID with a uniqueness constraint can make retries safe. Test concurrent submissions.",
    ],
    [
      "How would you test a function returning the largest value in a list?",
      "Clarify the empty-list contract. Cover one item, all negatives, repeated maxima and a maximum at either end. Compare with a simple known result.",
    ],
    [
      "When would you use a queue instead of a stack?",
      "A queue removes the earliest item first, useful for breadth-first traversal. A stack removes the most recent, useful for nested delimiters. Give a small example.",
    ],
    [
      "How would you decide whether to cache the results of a slow query?",
      "Measure latency and repeated reads, define how stale results can be and separate users in the cache key. Consider invalidation, memory, monitoring and rollback.",
    ],
    [
      "Why might an average response time hide a poor user experience?",
      "A small group may have very slow requests. Compare the median with tail percentiles, then segment by device, route or workload and inspect outliers.",
    ],
  ],
  [
    [
      "A bank statement and a cash ledger disagree. How would you reconcile them?",
      "Match dates and amounts, identify transactions in transit, fees and duplicates. Verify source documents and route any proposed adjustments for review.",
    ],
    [
      "Why spread the cost of equipment across periods?",
      "An asset can provide benefits across several periods. Explain useful life, residual value and the difference between the cash payment and periodic depreciation.",
    ],
    [
      "A firm collects cash before delivering a service. Explain the timing issue.",
      "Use a simplified example where the firm still owes the full service. Cash increases and an obligation remains. Recognise revenue as the service is delivered under the agreed terms.",
    ],
  ],
];
export const bank: InterviewPrompt[] = topics.flatMap((topic) =>
  questions[topic].map((prompt, i) => ({
    id: topic.toLowerCase() + "-" + i,
    topic,
    prompt,
    reference:
      topic === "Reasoning"
        ? reasoningInterview[i][1]
        : topic === "Technical"
          ? references[i]
          : topic === "Case"
            ? caseNotes[i]
            : undefined,
  })),
);
specialist.forEach((list, i) =>
  list.forEach(([prompt, reference], j) =>
    bank.push({
      id: packs[i][0] + "-" + j,
      topic: "Technical",
      field: roles[i],
      prompt,
      reference,
    }),
  ),
);
for (const d of disciplines) {
  const field = roles[d.sector === "law" ? 5 : 8];
  const items: [Topic, [string, string]][] = [
    ...d.technical.map((item): [Topic, [string, string]] => [
      "Technical",
      item,
    ]),
    ["Case", d.case],
    ["Behavioural", d.experience],
  ];
  items.forEach(([topic, [prompt, reference]], i) =>
    bank.push({
      id: "path-" + d.id + "-" + i,
      field,
      topic,
      prompt,
      reference,
    }),
  );
}
export const byId = (id: string) => bank.find((x) => x.id === id);
export function rolePool(index: number) {
  const [, , ...ids] = packs[index];
  return [
    ...bank.filter((q) => q.field === roles[index]),
    ...ids.map((id) => byId(id)!),
    ...reasoningPool(index),
  ];
}
function reasoningPool(role: number) {
  return (casesByPack[packs[role][0]] ?? []).map((i) =>
    byId("reasoning-" + i)!,
  );
}
export function choose(type: string, n: number, seed: number, role: number) {
  const focus = shuffle(reasoningPool(role), seed);
  if (type === "Reasoning") {
    return [
      ...focus,
      ...shuffle(
        bank.filter((q) => q.topic === "Reasoning" && !focus.includes(q)),
        seed,
      ),
    ].slice(0, n);
  }
  if (type === "Pack") {
    const pack = rolePool(role);
    const regular = shuffle(
      pack.filter((q) => q.topic !== "Reasoning"),
      seed,
    );
    const result = regular.slice();
    for (let i = 0; i < focus.length; i++)
      result.splice((role === 2 || role === 3 ? 1 : 2) + 3 * i, 0, focus[i]);
    return result.slice(0, n);
  }
  if (type !== "Mixed") {
    const relevant = bank.filter(
      (q) => q.topic === type && q.field === roles[role],
    );
    const shared = bank.filter((q) => q.topic === type && !q.field);
    return [...shuffle(relevant, seed), ...shuffle(shared, seed)].slice(0, n);
  }
  const pool = bank.filter((q) => !q.field || q.field === roles[role]);
  const first = topics.map((t) =>
    t === "Reasoning" && focus.length
      ? focus[0]
      : shuffle(
          pool.filter((q) => q.topic === t),
          seed,
        )[0],
  );
  return Array.from(
    new Set([...shuffle(first, seed), ...shuffle(pool, seed)]),
  ).slice(0, n);
}
export const coaching: Record<
  Topic,
  { tip: string; points: string[]; probe: string }
> = {
  Reasoning: {
    tip: "State what you are estimating or proving. Say why each assumption is reasonable, show the calculation and check an extreme case.",
    points: [
      "I defined the quantity or constraint",
      "I justified the assumptions I used",
      "I explained the links between steps",
      "I tested a boundary or alternative",
    ],
    probe: "Which assumption matters most, and what happens if it fails?",
  },
  Behavioural: {
    tip: "Use STAR. Briefly describe the situation and your task. Spend most of the answer on your actions, the result and what you learnt.",
    points: [
      "I set out the situation and what I owned",
      "I explained a decision and why I made it",
      "I gave an outcome I can support",
      "I identified what I would change",
    ],
    probe: "What did you personally contribute that changed the outcome?",
  },
  Motivation: {
    tip: "Pick a real detail about the role. Link it to something you chose to do and what it taught you.",
    points: [
      "I named a specific part of the role",
      "I connected it to a real experience",
      "I explained why this team appeals to me",
      "I described what I want to learn",
    ],
    probe:
      "Which experience gave you the strongest evidence that you enjoy this work?",
  },
  Strengths: {
    tip: "Name a task you genuinely enjoy. Give an example of how you use that strength and where it has limits.",
    points: [
      "I answered the question directly",
      "I described a specific example",
      "I explained what energised me",
      "I acknowledged a limit or trade-off",
    ],
    probe: "When might leaning too heavily on that strength create a problem?",
  },
  Technical: {
    tip: "State assumptions, explain your method, then test the result with a small example or boundary case.",
    points: [
      "I clarified the goal",
      "I made assumptions explicit",
      "I explained each step",
      "I checked the result or a trade-off",
    ],
    probe: "Which assumption would change your answer the most?",
  },
  Case: {
    tip: "Clarify the decision, break it into drivers, work through the numbers and close with a recommendation and a risk.",
    points: [
      "I clarified the objective",
      "I structured the analysis",
      "I used the available evidence",
      "I recommended a next step and a caveat",
    ],
    probe: "What one extra piece of information would you ask the client for?",
  },
};
