import { seatTasks } from "./seatTasks.ts";
import { writingExercises } from "./lawWriting.ts";
import { firmTasks } from "./firmWriting.ts";
import type { Career } from "./careerPaths.ts";
const letters: Record<string, [string, string]> = {
  law: [
    "The venue contract says cancellation is free up to 14 days before a conference. The booking email says 21 days. Your client wants to cancel 17 days before the event.",
    "The documents point in different directions. Under the 14-day wording you are in time, while under 21 days you are late. Check the signed terms, which document takes priority and how notice must be sent. Ask the venue to confirm its position today before relying on free cancellation.",
  ],
  disputes: [
    "A carrier’s scan shows delivery at 08:05. The client’s warehouse log shows no entry before 09:00. The supplier wants payment today.",
    "A scan alone cannot place the goods inside this warehouse. Check the delivery address, signature, device time and gate records. Preserve both records and ask the supplier for its evidence before agreeing a payment response.",
  ],
  "corporate-law": [
    "A bid requires signed approvals from holders of 80% of voting shares. Holders of 68% have signed. A further 15% have agreed by phone. The buyer wants to announce completion.",
    "You have 68% in signed approvals and need another 12 percentage points. The calls could take you to 83% once documented. Verify voting rights and collect signatures before announcing that this condition is met.",
  ],
  "public-law": [
    "A grant panel promised to score price and community impact equally. Its published decision gives price 80% of the weight. A charity asks why its application failed.",
    "The published weights differ from the invitation. Ask for the scoring sheets and any notice changing the criteria. Check how both weightings affect the result and confirm the review deadline before deciding whether to challenge the process.",
  ],
  "banking-law": [
    "A loan requires net debt at most three times annual earnings. Debt is £15m net and earnings are £5.5m. The client plans to borrow and spend £2m tomorrow.",
    "The current ceiling is £16.5m, leaving £1.5m. If the full spend adds to net debt, £17m exceeds that ceiling by £0.5m. Check the testing date and definitions before discussing a smaller draw or lender consent.",
  ],
  "private-equity-law": [
    "A buyout needs £42m for shares and £3m for fees. The fund has committed £19m and a lender offers £27m, of which £4m is only available after completion.",
    "Only £42m is available at completion against £45m due. Confirm the release conditions with the lender and arrange £3m of bridging funds or agree a later fee payment before fixing the closing date.",
  ],
  "competition-law": [
    "A buyer claims its nearest rival is an online seller. In 40 recent lost bids only three went to that seller. The other 37 went to local suppliers. The buyer wants to rely on its claim in a briefing.",
    "The sample suggests local firms matter to these bidders. Check who was invited and how representative these customers are. Compare switching evidence across channels before drawing a wider conclusion.",
  ],
  "ip-law": [
    "An illustrator allowed a logo on UK packaging for a year. Eight months later the client plans a six-month European social campaign using the same artwork.",
    "The campaign changes the medium and territory and would run two months beyond the stated term. Check the licence and identify who controls those rights. Get written clearance covering all three changes before committing spend.",
  ],
  "employment-law": [
    "A manager attributes three late shifts to one employee. Two rota versions show different start times. The employee says only the earlier version reached them.",
    "The records do not yet establish which start time was communicated. Keep both versions, check message timestamps and ask the employee and manager separately what they received. Reconstruct each shift before reaching a view.",
  ],
  "property-law": [
    "A tenant has a five-year lease with a break at the end of year three. The written terms require six months’ notice. The client proposes giving notice four months before the break.",
    "The proposed notice is two months short under those terms. Check the exact service deadline, recipient and any conditions today. If the window has passed, explore a negotiated exit and budget for continuing rent.",
  ],
  "privacy-law": [
    "A supplier promises to delete customer records in 30 days. Its technical annex says a backup provider keeps copies for 90 days. The client promises deletion within 45 days across all systems.",
    "The backup schedule may exceed the customer promise by 45 days. Map what is copied, check deletion and restoration procedures, then require a compatible schedule or keep customer records outside the service until resolved.",
  ],
  "restructuring-law": [
    "A company has £180,000 available. Payroll of £120,000 and rent of £85,000 fall due on Friday. A £60,000 customer receipt is expected next Monday. The directors ask whether the week is covered.",
    "Friday’s payments exceed available cash by £25,000. Monday’s receipt would leave £35,000 after both payments but arrives too late. Verify receipt timing and escalate the shortfall now so the directors can review funding options with advisers.",
  ],
  arbitration: [
    "A witness recalls approval before a deadline of 15:00 London time. The message log reads 16:30 in a location two hours ahead of London. The other side says approval was late.",
    "On the stated offset the message time is 14:30 in London, 30 minutes early. Check the log’s time zone and whether it records sending or receipt. Confirm what counts as approval before relying on the timestamp.",
  ],
};

export type Brief = {
  id: string;
  unit?: "characters" | "words";
  published?: boolean;
  custom?: boolean;
  outline?: [string, number][];
  group:
    | "Programme practice"
    | "Long-form practice"
    | "Your application"
    | "Application"
    | "Behavioural"
    | "Technical"
    | "Assessment centre";
  title: string;
  prompt: string;
  limit: number;
  minutes: number;
  evidence?: [string, string][];
  checks: string[];
  example: string;
  challenge: string;
};
// Original scenarios for recruitment practice. All decisions turn on the given facts.
export function lawBriefs(
  c: Career,
  company: string,
  premium: boolean,
  selection?: string,
): Brief[] {
  if (c.role !== "law") throw new Error("Select a law path");
  const firm = company || "your chosen firm";
  const area = c.name.toLowerCase();
  const [scenario, reference] = letters[c.id];
  const motivation: Brief["group"] = "Application";
  const basic: Brief[] = [
    ...writingExercises(c, company, selection),
    {
      id: "why-law",
      group: motivation,
      title: "Why law?",
      limit: 200,
      minutes: 15,
      prompt:
        "Describe an experience that made you want to work as a solicitor. Which part of the work would you want to do again, and why?",
      checks: [
        "Start with a particular decision you helped someone make.",
        "Explain the part you enjoyed and what you did to explore it further.",
        "Connect it to a task a trainee might actually do.",
      ],
      example:
        "A student society cancelled an event. I compared our emails with the venue’s terms and found two different cancellation dates. I enjoyed turning that uncertainty into three questions the committee could take to the venue. That led me to try a contract drafting workshop.",
      challenge:
        "You could also solve problems in consulting. What would you miss if you chose that route?",
    },
    {
      id: "why-firm",
      group: motivation,
      title: "Why this firm?",
      limit: 250,
      minutes: 18,
      prompt: `What makes ${firm} a good place for you to train? Use one recent matter and one feature of the training available at the office you would join.`,
      checks: [
        "Check the date, team and client against the firm’s own materials.",
        "Describe a decision the client faced and why the work interested you.",
        "Link a verified training opportunity to something you want to learn.",
      ],
      example:
        "Try the name swap test. Cover the firm’s name. If another practice could fit every sentence, replace a general claim about reputation with a specific decision on a matter. Explain what you would want to ask the team.",
      challenge:
        "Suppose your preferred seat is unavailable. What else would still draw you to this office?",
    },
    {
      id: "practice",
      group: motivation,
      title: "Practice area",
      limit: 200,
      minutes: 15,
      prompt: `What interests you about ${area}? Explain how a trainee working on ${c.focus} could help a client make a decision.`,
      checks: [
        "Identify a client and their objective.",
        "Describe a specific task, the evidence needed and who reviews it.",
        "Explain why you want to do that work using your own experience.",
      ],
      example: `Take one example of ${c.focus}. Turn it into a short briefing. Explain what the client wants to achieve, what is unresolved and what the supervising solicitor needs before a meeting.`,
      challenge:
        "Which other team might you need to involve, and what question would you ask them?",
    },
    {
      id: "development",
      group: motivation,
      title: "Commercial awareness",
      limit: 300,
      minutes: 22,
      prompt: `Choose a business development from the past three months. How might it change a decision for a client of ${firm}? Pick a sector and connect it to ${area}.`,
      checks: [
        "Give a dated source and distinguish the news from your prediction.",
        "Trace the effect on a particular client’s costs, timing or customers.",
        "Compare two responses and identify one assumption to test.",
      ],
      example:
        "For example, a supplier cutting payment terms from 60 days to 30 may create a funding gap before customers pay. Compare negotiating a transition period with arranging short-term finance. Check the affected invoice dates before recommending either. Use your own recent story.",
      challenge: "Which client might benefit from the very same development?",
    },
    {
      id: "behaviour",
      group: "Behavioural",
      title: "Evidence from experience",
      limit: 250,
      minutes: 18,
      prompt: `Think about a time when you had to explain a difficult decision to someone affected by it. What did you do, and how would that help with ${c.focus}?`,
      checks: [
        "Describe the stakes in one sentence.",
        "Separate your own actions from what the group did.",
        "Give an observable result and what you changed next time.",
      ],
      example:
        "Instead of saying the group communicated well, describe the misunderstanding, the question you personally asked and the change it led to. Stick to events you could explain in detail in an interview.",
      challenge:
        "What would another person involved say you could have handled better?",
    },
    {
      id: "technical",
      group: "Technical",
      title: "Explain it to a client",
      limit: 180,
      minutes: 12,
      prompt:
        scenario +
        " Using only these facts, draft a plain-English email for your supervisor to review before it goes to the client. Explain the risk and next step.",
      checks: [
        "Open with the point that matters to the client.",
        "Name one fact you need to check.",
        "End with a specific next step for you or your supervisor.",
      ],
      example: reference,
      challenge:
        "The client wants an answer in one sentence. What can you say with confidence?",
    },
    {
      id: "service",
      group: "Assessment centre",
      title: "Client service review",
      limit: 300,
      minutes: 20,
      prompt:
        "A partner has budget for one improvement this quarter. Write a short recommendation, then present it in 90 seconds. Include a risk and a way to measure whether it works.",
      evidence: [
        [
          "Client feedback",
          "Of 60 responses, 26 mention a lack of updates, 18 mention surprise bills and 9 mention both. Respondents chose whether to reply.",
        ],
        [
          "Team lead",
          "A weekly status email takes 12 minutes per file across 30 active files. The team can spare four hours a week.",
        ],
        [
          "Finance",
          "A billing alert takes two hours a week across the team. A client lost last month cited an unexpected fee.",
        ],
        [
          "Pilot option",
          "You can trial either idea on a smaller group. No new staff are available.",
        ],
      ],
      checks: [
        "Recommend one action that fits the staffing limit.",
        "Check the overlap in feedback and the cost in hours.",
        "Address the best argument for the other option and set a review date.",
      ],
      example:
        "Pilot weekly updates on 20 files for four weeks. That uses four hours, while all 30 would need six. The concerns overlap, with 35 respondents reporting at least one. Billing alerts would take less time and one lost client cited fees. Compare repeat update requests per file against the previous month and ask clients for feedback before expanding.",
      challenge:
        "I lost a client over fees. Why should I fund your choice? If you chose alerts, explain why the larger number of complaints about updates did not decide it.",
    },
  ];
  basic.push(...seatTasks(c.id));
  if (!premium) return basic;
  return [
    ...basic,
    ...firmTasks(company, area, scenario, reference),
    {
      id: "seat",
      group: motivation,
      title: "Seat choices",
      limit: 220,
      minutes: 16,
      prompt: `Choose two seats offered by ${firm}. Describe one client objective that would need both teams. How would you carry learning from one seat into the next?`,
      checks: [
        "Verify both seats for your training route.",
        "Show how one team’s output influences the other.",
        "Name a skill you would transfer and how.",
      ],
      example:
        "An acquisition team may need a property team to check whether a critical site can stay open. A clear list of sites and deadlines from one team lets the other prioritise its checks.",
      challenge:
        "If you could choose just one seat, which would it be and why?",
    },
    {
      id: "feedback",
      group: "Behavioural",
      title: "Difficult feedback",
      limit: 200,
      minutes: 12,
      prompt:
        "Describe feedback you initially disagreed with. How did you decide what to change?",
      checks: [
        "State the criticism fairly.",
        "Give a specific change you tested.",
        "Compare your results before and after.",
      ],
      example:
        "Show the change in your work. A shorter briefing might have brought the decision onto the first page. Explain how the reader responded.",
      challenge: "Which part of the feedback would you still challenge?",
    },
    {
      id: "inbox",
      group: "Behavioural",
      title: "Competing deadlines",
      limit: 180,
      minutes: 10,
      prompt:
        "Your supervisor needs a summary in 30 minutes. Another team reports a discrepancy in a figure going to a client in ten minutes. Draft the two messages you would send now.",
      checks: [
        "Identify who owns the outgoing document.",
        "Ask for a check before it goes out and avoid guessing which figure is right.",
        "Give the first supervisor a revised plan or request help.",
      ],
      example:
        "Ask the sender to hold the disputed figure, identify both sources and agree who will verify them. Tell your supervisor what changed, how much time you need and which sections are ready.",
      challenge:
        "Neither person responds. Who else could help and what should stay on hold?",
    },
    {
      id: "change",
      group: "Technical",
      title: "Scope and cost",
      limit: 200,
      minutes: 15,
      prompt:
        "A client has agreed a fixed fee for a review of six contracts. Two days before delivery they send twelve further documents. Write to the supervising solicitor with two ways to manage this request.",
      checks: [
        "Identify the change without assuming the new documents are all contracts.",
        "Compare options for cost and timing.",
        "Seek authority before promising revised terms.",
      ],
      example:
        "Triage the new documents by relevance. Offer to keep the original deadline for priority items or agree a revised scope and timetable for the full review. Confirm the original engagement terms before discussing fees.",
      challenge:
        "The client refuses to change either fee or deadline. What could you clarify before escalating?",
    },
    {
      id: "board",
      group: "Assessment centre",
      title: "Board recommendation",
      limit: 650,
      minutes: 60,
      prompt:
        "Write a board memo for a fictional retailer considering two fulfilment suppliers. Recommend a route, compare first-year costs and explain what must be resolved before signing. Allow 15 minutes to read, 35 to write and 10 to edit.",
      evidence: [
        [
          "Board email",
          "We need 120,000 parcels in year one, with a hard launch in eight weeks. Budget is £310,000. A launch delay costs £12,000 per week.",
        ],
        [
          "Pine proposal",
          "£25,000 setup and £2.20 per parcel. Launch in seven weeks. Price assumes at least 110,000 parcels will be billed.",
        ],
        [
          "Reed proposal",
          "£12,000 setup and £2.35 per parcel. Launch in ten weeks unless an extra £9,000 is paid for an eight-week slot.",
        ],
        [
          "Sales forecast",
          "The central forecast is 120,000. A major account could leave, reducing volume to 90,000. Reed bills actual volume.",
        ],
        [
          "Operations call",
          "Pine’s timetable assumes a completed systems test by Friday. The test manager says sign-off may slip by two weeks.",
        ],
        [
          "Procurement note",
          "Reed’s expedited slot is held until noon tomorrow. Its draft permits a subcontractor to handle customer details. Our policy requires prior approval.",
        ],
        [
          "Finance note",
          "Compare full-year invoice costs plus any delay losses. Ignore tax and discounting. No penalty terms are agreed yet.",
        ],
      ],
      checks: [
        "Give the board a decision, a condition and a fallback.",
        "Test both volume scenarios and account for the minimum charge and delay.",
        "Name an owner and deadline for each unresolved risk.",
      ],
      example:
        "Seek a written hold on Reed’s expedited slot while checking subcontractor approval. At 120,000 parcels Pine costs £289,000 and expedited Reed £303,000. Standard Reed costs £294,000 plus £24,000 delay. At 90,000 Pine still costs £267,000 versus £232,500 for expedited Reed. Pine has one week of slack. If the full two-week test slip carries through, the one-week delay brings it to £301,000 and misses the hard launch. Ask operations to verify the critical path today. If launch is secure and volume committed, Pine is attractive.",
      challenge:
        "Sales now guarantees 120,000 parcels. What single fact would still make you reject the cheaper bid?",
    },
    {
      id: "panel",
      group: "Assessment centre",
      title: "Group pitch and partner challenge",
      limit: 250,
      minutes: 20,
      prompt:
        "Read the papers and prepare a two-minute pitch on which office initiative to fund. Work alone or agree a recommendation with a group. Invite one objection before deciding.",
      evidence: [
        [
          "Partner brief",
          "Choose one project. You have £18,000 and 90 trainee hours. We want repeat work from existing clients within six months.",
        ],
        [
          "Client workshops",
          "Three events at £5,000 and 25 trainee hours each. Six of the ten invited clients attended a similar event last year. Two later instructed the firm.",
        ],
        [
          "Digital guide",
          "Production costs £12,000 and takes 70 hours. Two updates at £2,000 and 12 hours each are required within six months.",
        ],
        [
          "Client interviews",
          "Four clients requested practical checklists. One major client wants live questions answered privately.",
        ],
        [
          "Team email",
          "The knowledge team could cover eight hours of updates if its manager agrees. Approval is pending.",
        ],
      ],
      checks: [
        "Test hours as well as spend.",
        "Distinguish client demand from proof of new instructions.",
        "Acknowledge a colleague’s alternative and propose a measurable next step.",
      ],
      example:
        "The workshops fit at £15,000 and 75 hours. The guide costs £16,000 but needs 94 hours, falling to 86 if support is approved. Prior instructions do not prove the events caused them. Compare repeat instructions with a similar group after six months, and offer a private follow-up.",
      challenge:
        "The knowledge team just approved the hours. Defend your recommendation again, then make the strongest case against it.",
    },
  ];
}
