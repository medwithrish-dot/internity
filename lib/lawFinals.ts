import * as exhibits from "./lawExhibits.ts";
import { shuffle, type MockQuestion, type Random } from "./mockItemsCore.ts";

// These are fictional clauses, procedural orders and client instructions.
// Each case supplies its own decision rule. No knowledge of a jurisdiction is assumed.
type Four<T> = [T, T, T, T];
export type Brief = [
  skill: string,
  prompt: string,
  answers: Four<string>,
  key: number,
  reasoning: string,
  exhibit?: string[][],
];
export type Case = (r: Random) => Brief;

const money = (values: Four<number>) =>
  values.map((v) => `£${v}k`) as Four<string>;

const commercial: Case[] = [
  exhibits.serviceCredits,
  (r) => {
    const x = r(14, 22),
      y = r(8, 12);
    return [
      "Warranty basket",
      `A supply agreement groups losses from the same fault before applying a £15k minimum per fault. Once qualifying losses exceed £30k, the supplier pays only the excess. Seal failures cost £${x}k and £${y}k. Two unrelated faults cost £21k and £13k. What is payable?`,
      money([x + y - 9, x + y + 4, x + y + 21, x + y - 15]),
      0,
      `The two seal losses count as one £${x + y}k fault. Include £21k, drop the separate £13k, then deduct the basket once. £${x + y + 21}k less £30k leaves £${x + y - 9}k.`,
    ];
  },
  (r) => {
    const days = r(2, 5),
      delay = r(1, 3);
    return [
      "Parallel cure periods",
      `The customer may cancel on the first day after both deadlines expire. The supplier has ${days} full days after notice to send a repair plan and six full days after notice to fix the fault. A customer access delay extends only the repair deadline, day for day. Notice arrives on day 4. Nothing is fixed or filed. Access was delayed ${delay} days. When can the customer first cancel?`,
      [
        `Day ${11 + delay}`,
        `Day ${10 + delay}`,
        `Day ${11 + days + delay}`,
        `Day ${5 + days}`,
      ],
      0,
      `Both periods start on day 5. The plan is due on day ${4 + days} and repairs on day ${10 + delay}. The later deadline must pass, so cancellation starts on day ${11 + delay}.`,
    ];
  },
  (r) => {
    const consent = r(0, 1);
    return [
      "Permitted transfers",
      `A customer can transfer payment rights to its bank without approval. Transferring service duties always needs supplier consent. The customer must remain liable for service failures ${consent ? "unless the supplier releases it in writing" : "even after supplier consent"}. Which clause implements the brief exactly?`,
      [
        "The bank can take receivables freely. Duties need consent. Liability continues unless released in writing.",
        "The bank can take receivables freely. Duties need consent. Liability continues in every case.",
        "The bank can take receivables and duties freely. Liability ends only on written release.",
        "All transfers need consent. Consent to transfer duties also releases the customer.",
      ],
      consent ? 0 : 1,
      `The bank exception covers money alone. Consent allows someone else to perform, while ${consent ? "only a written release ends liability" : "the customer stays liable regardless of consent"}.`,
    ];
  },
  (r) => {
    const n = r(11, 18),
      overlap = r(1, 4),
      duration = r(10, 16);
    return [
      "Idle-time exclusions",
      `A port charges £1k per hour after ${n} chargeable hours. Loading lasts ${n + duration} hours including stoppages. A storm stops work for six hours and a crane fault for four. The stops overlap for ${overlap} h. Storm time is free unless the crane was also down. Crane faults always count. What is the charge?`,
      money([
        duration - 6 + overlap,
        duration - 6,
        duration - 10,
        duration,
      ]),
      0,
      `Only the ${6 - overlap} hours of storm without a crane fault are free. Subtract those hours from ${n + duration}, then remove the ${n}-hour allowance. The remaining ${duration - 6 + overlap} hours cost £${duration - 6 + overlap}k.`,
    ];
  },
];
const employment: Case[] = [
  exhibits.rota,
  (r) => {
    const prior = r(0, 1);
    return [
      "Independent appeal",
      `A grievance appeal needs two managers. Both must be outside the employee’s reporting line and neither may have proposed the original decision. At least one must have completed appeals training. Noor and Bea are trained. Noor supervises the employee. Bea ${prior ? "proposed the decision" : "only observed the hearing"}. Joe and Liv are independent but untrained. Which panel can sit?`,
      ["Noor and Joe", "Bea and Liv", "Joe and Liv", "No pair qualifies"],
      prior ? 3 : 1,
      `Noor falls within the reporting line. Joe and Liv cannot sit together without training. ${prior ? "Bea proposed the decision, leaving no eligible trained manager." : "Observation alone leaves Bea eligible, so she can sit with Liv."}`,
    ];
  },
  (r) => {
    const weeks = r(6, 10),
      sick = r(1, 3);
    return [
      "Bonus reference period",
      `A bonus is twice average pay over the latest ${weeks} weeks worked. Skip unpaid leave and replace it with earlier worked weeks. Of the latest ${weeks} calendar weeks, ${sick} were unpaid and all others paid £600. The preceding ${sick} weeks each paid £${600 + weeks * 10}. What bonus is due?`,
      [1200 + sick * 20, 1200, 1200 + weeks * 20, 1200 + sick * 10].map(
        (x) => `£${x}`,
      ) as Four<string>,
      0,
      `Replace the ${sick} unpaid weeks. Each replacement adds £${weeks * 10} above the £600 baseline. Spread that premium over ${weeks} worked weeks, then double the average of £${600 + sick * 10}.`,
    ];
  },
  (r) => {
    const n = r(1, 2);
    return [
      "Attendance trigger",
      `The review policy counts incidents in days 1–30. Exclude approved training. Merge absences for the same reason when the next absence starts within three days after the previous one ends. Days 1–2 and 5 were migraines, day 7 was training, days 12–14 were flu and day ${16 + n} was flu. Review starts at three incidents. What does the policy require?`,
      [
        "Two incidents, no review",
        "Three incidents, start review",
        "Four incidents, start review",
        "Five incidents, start review",
      ],
      n === 1 ? 0 : 1,
      `Day 5 is three days after day 2, so both migraines count once. Ignore training. The second flu absence starts ${n + 2} days after day 14, so it ${n === 1 ? "merges with the first" : "counts separately"}.`,
    ];
  },
  (r) => {
    const night = r(0, 1);
    return [
      "Comparator evidence",
      `A pay audit compares workers with the same grade and shift at the same site. Strip out location and overtime allowances before comparing base pay. A grade B night worker in Hull earns £37k including £2k overtime. Which record establishes a higher comparable base salary?`,
      [
        `Hull B, ${night ? "night" : "day"}, £38k including £2k location pay`,
        `Hull B, ${night ? "day" : "night"}, £39k including £3k overtime`,
        "Hull B, night, £40k including £5k overtime",
        "York B, night, £41k with no allowances",
      ],
      night ? 0 : 1,
      `The reference salary is £35k. The £40k package falls to the same figure. The £${night ? 38 : 39}k record matches site, shift and grade and leaves £36k after allowances.`,
    ];
  },
];

const property: Case[] = [
  exhibits.rent,
  (r) => {
    const notice = r(0, 1);
    return [
      "Break clause",
      `A tenant can end a lease on day 90 by serving notice at least 30 days earlier, clearing basic rent by day 90 and returning keys before day 90. Service after 17:00 counts next day. The notice arrives at ${notice ? "17:00" : "17:01"} on day 60. Keys go back on day 89 and rent clears on day 90. A service charge remains unpaid. Which requirement fails?`,
      [
        "Notice timing only",
        "Basic rent only",
        "The service charge condition",
        "None of the conditions",
      ],
      notice ? 3 : 0,
      `Service counts on day ${notice ? 60 : 61}, leaving ${notice ? 30 : 29} days. The return deadline is strict, but the rent deadline includes day 90. The clause has no service charge condition.`,
    ];
  },
  (r) => {
    const rent = 10 * r(6, 9),
      sales = r(10, 16) * 100;
    const add = (sales - 800) * 0.05;
    return [
      "Turnover rent",
      `Annual rent is £${rent}k plus 5% of net sales above £800k. Gross receipts are £${sales + 120}k, including £80k tax and £40k refunded sales, both excluded from net sales. The tenant has paid £${rent - 10}k on account. What balance is due?`,
      money([10 + add, 16 + add, 10 + sales * 0.05, add]),
      0,
      `Net sales are £${sales}k. The excess generates £${add}k turnover rent. Another £10k of fixed rent remains due, so the total balance is £${10 + add}k.`,
    ];
  },
  (r) => {
    const allocated = r(0, 1);
    return [
      "Shared repair costs",
      `A block spends £120k on roof repairs and recovers £20k from insurance. The tenant holds 30 of 100 floor units. Twenty units stand vacant. The lease allocates net costs by ${allocated ? "occupied" : "total"} floor area, with each tenant capped at £35k. The landlord absorbs any excess. How much can this tenant be charged?`,
      money([30, 35, 36, 37.5]),
      allocated ? 1 : 0,
      `Deduct the insurance payment first. The tenant’s fraction is 30/${allocated ? 80 : 100}, giving £${allocated ? 37.5 : 30}k before the cap. The charge is £${allocated ? 35 : 30}k.`,
    ];
  },
  (r) => {
    const free = r(0, 1);
    return [
      "Access reservation",
      `A shop buyer needs deliveries through the yard between 06:00 and 10:00 every day, including by couriers. The owner may shut the route for repairs ${free ? "only if an equivalent route is open" : "only outside those hours"}. Which reservation gives both sides precisely those rights?`,
      [
        "Buyer and couriers, daily 06:00–10:00. Repair closures within that window require equivalent access.",
        "Buyer and couriers, daily 06:00–10:00. No repair closure within that window.",
        "Buyer and staff only, daily 06:00–10:00. Repairs require substitute access.",
        "Buyer and couriers, weekdays 06:00–10:00. No repair closure during deliveries.",
      ],
      free ? 0 : 1,
      `The grant must cover couriers and weekends. ${free ? "An absolute ban on closures removes the agreed substitute-route option." : "An equivalent route does not give the owner permission to close during the agreed hours."}`,
    ];
  },
];

const privacy: Case[] = [
  exhibits.deletion,
  (r) => {
    const end = r(32, 45),
      cleared = r(0, 1);
    return [
      "Retention hold",
      `A policy deletes records at the end of day 30 unless under investigation. Held records must be deleted at the later of the original deadline and five days after release. A hold starts on day 22 and ends on day ${end}. A second hold begins two days later and ${cleared ? "ends on day " + (end + 4) : "remains open"}. When is deletion due?`,
      ["Day 30", `Day ${end + 5}`, `Day ${end + 9}`, "No fixed date yet"],
      cleared ? 2 : 3,
      `The second hold begins before the first release window expires. ${cleared ? "Use the later release on day " + (end + 4) + " and add five days." : "Deletion waits until five days after the open hold ends."}`,
    ];
  },
  (r) => {
    const restricted = r(0, 1);
    return [
      "Supplier access map",
      `A contract requires approval for any third party able to read customer records, even through remote support. Storage of unreadable backups is exempt. A host stores encrypted backups without keys. A helpdesk can view live names. A monitoring firm sees only ${restricted ? "error totals" : "screenshots with customer names"}. Which approvals are needed?`,
      [
        "Host and helpdesk",
        "Helpdesk only",
        "Helpdesk and monitoring firm",
        "All three suppliers",
      ],
      restricted ? 1 : 2,
      `Map actual reading rights. The host has no key and the helpdesk can read names. ${restricted ? "Totals alone reveal no records." : "The screenshots give the monitoring firm readable records too."}`,
    ];
  },
  (r) => {
    const n = r(12, 21);
    return [
      "Deletion audit",
      `A deletion job targets ${n * 10} distinct profiles. It deletes ${n * 10 - 16} from live storage and ${n * 10 - 12} from backups. Exactly five profiles survive in both. A profile counts as removed only when gone from both locations. How many complete removals can be certified?`,
      [n * 10 - 23, n * 10 - 28, n * 10 - 16, n * 10 - 5].map(
        String,
      ) as Four<string>,
      0,
      `Sixteen remain live and twelve remain in backups. Five are in both groups, so 16 + 12 − 5 = 23 distinct profiles remain. Subtract these from ${n * 10} for ${n * 10 - 23} complete removals.`,
    ];
  },
  (r) => {
    const minutes = r(1, 4) * 10;
    return [
      "Escalation clock",
      `Support must alert the client within six hours of the first credible report. An unverified automated alert does not count. A separate written summary is due four hours after client notification, even overnight. An alert fires Monday at 12:00, a customer confirms exposure at 16:${minutes}, and the client is told at 21:50. Which pair gives the latest permitted alert and summary times?`,
      [
        `Mon 22:${minutes} and Tue 01:50`,
        `Mon 22:${minutes} and Tue 02:${minutes}`,
        "Mon 18:00 and Tue 01:50",
        "Mon 18:00 and Mon 22:00",
      ],
      0,
      `Confirmation starts the six-hour clock, ending at 22:${minutes}. The summary runs from the actual 21:50 notification, so it must arrive by 01:50 on Tuesday.`,
    ];
  },
];

const restructuring: Case[] = [
  exhibits.creditor,
  (r) => {
    const x = r(16, 24);
    return [
      "Secured shortfall",
      `A lender is owed £60m. Its security realises £40m, and the shortfall ranks equally with £60m of other unsecured claims. A separate £${x}m pot is split in proportion to unsecured claims. How much does the lender recover in all?`,
      [40 + x / 4, 40 + x / 3, 40 + x / 2, 40].map(
        (v) => `£${Number(v.toFixed(2))}m`,
      ) as Four<string>,
      0,
      `After taking £40m, the lender has a £20m unsecured claim in an £80m pool. Its quarter of the pot adds £${x / 4}m, giving £${40 + x / 4}m overall.`,
    ];
  },
  (r) => {
    const sale = r(13, 19);
    return [
      "Bridge liquidity",
      `A company opens Monday with £12k. It must keep £5k available at every instant. It pays £15k Monday morning, receives £${sale}k that evening, then pays £22k on Tuesday before collecting £30k. What minimum credit line keeps the cash floor intact if funds can be drawn as needed?`,
      money([30 - sale, 25 - sale, 5, 30]),
      0,
      `Before borrowing, cash would fall to −£3k on Monday morning and −£${25 - sale}k before Tuesday’s receipt. The second dip is deeper. Add the £5k reserve to that shortfall for a £${30 - sale}k line.`,
    ];
  },
  (r) => {
    const value = r(19, 27),
      change = r(0, 1);
    return [
      "Creditor alternatives",
      `A proposed recovery plan must leave each class at least as well off as liquidation, measured by present value. Discount all year-one receipts by multiplying by 0.8. Class A gets £${value}m now either way. Class B would receive £20m now in liquidation. The plan offers B £4m now and £${change ? 20 : 19}m in a year. Does the plan pass?`,
      [
        "Yes, with B strictly better off.",
        "Yes, both classes break even.",
        "No, B falls short by £0.8m.",
        "No, A needs a strict gain.",
      ],
      change ? 1 : 2,
      `A is unchanged, which the test allows. B receives £4m + 0.8 × £${change ? 20 : 19}m = £${change ? 20 : 19.2}m today. ${change ? "Equality meets the test." : "That is £0.8m less than liquidation."}`,
    ];
  },
  (r) => {
    const waiver = r(0, 1);
    return [
      "Standstill exception",
      `Lenders promise no enforcement for 30 days. A missed payment lifts the restriction only if unpaid for five full days after notice, unless all lenders extend that period. Notice arrives day 10. ${waiver ? "All lenders" : "All but one lender"} agree to add three days. The payment is still outstanding. When can enforcement first start?`,
      ["Day 15", "Day 16", "Day 19", "Day 31"],
      waiver ? 2 : 1,
      `Days 11–15 are the five full days. ${waiver ? "The unanimous extension adds days 16–18. The first enforcement day is 19." : "One holdout defeats the extension. Enforcement can start on day 16."}`,
    ];
  },
];

const arbitration: Case[] = [
  exhibits.arbitrator,
  (r) => {
    const offset = r(3, 7);
    return [
      "Hearing time zones",
      `The tribunal sits at UTC+1. A witness at UTC+${offset} is available from 14:00 to 18:00 local time. A 90-minute examination needs a 15-minute connection test immediately before it and a 30-minute debrief immediately after. All three must fit the witness’s window. When can examination start in tribunal time?`,
      [
        `${15 - offset}:15 to ${17 - offset}:00`,
        `${15 - offset}:00 to ${17 - offset}:30`,
        `${14 - offset}:15 to ${16 - offset}:00`,
        `${15 - offset}:15 to ${17 - offset}:30`,
      ],
      0,
      `In witness time the first start is 14:15 and the last is 16:00, allowing two hours for examination and debrief. Subtract ${offset - 1} hours from both to convert to tribunal time.`,
    ];
  },
  (r) => {
    const agreement = r(0, 1);
    return [
      "Scope of reference",
      `The tribunal can decide disputes under the supply agreement alone. It may hear a separate maintenance dispute only if both parties sign a joinder and the tribunal approves. The parties sign. The tribunal ${agreement ? "approves the joinder but reserves costs" : "acknowledges receipt and reserves its decision"}. A late delivery claim arises under supply and a repair claim under maintenance. What can be heard now?`,
      [
        "Delivery alone",
        "Repairs alone",
        "Both claims",
        "Neither until costs are settled",
      ],
      agreement ? 2 : 0,
      `Delivery falls inside the original reference. ${agreement ? "Approval completes the two joinder steps. A costs reservation does not undo approval." : "Receipt falls short of approval, so the repair claim stays outside for now."}`,
    ];
  },
  (r) => {
    const window = r(4, 8),
      service = r(2, 12),
      due = service + window,
      closure = r(1, 2),
      rolled = due + closure,
      reply = rolled + 3;
    return [
      "Document production order",
      `An order gives ${window} calendar days after service to object, then three calendar days after the objection deadline to reply. Move each deadline that falls on a closed day to the next open day before starting the next period. The objection was filed on the day of service. When is the reply due?`,
      [rolled, due + 3, reply, reply + 1].map(
        (d) => "Day " + d,
      ) as Four<string>,
      3,
      `Count from day ${service + 1}. The objection deadline falls on day ${due} and moves to day ${rolled}. Adding three days takes you to day ${reply}, also closed. File the reply by day ${reply + 1}. Early filing does not start the clock.`,
      [
        ["Event", "Project day"],
        ["Service", String(service)],
        [
          "Closed days",
          [...Array.from({ length: closure }, (_, i) => due + i), reply].join(
            ", ",
          ),
        ],
      ],
    ];
  },
  (r) => {
    const extra = r(1, 5) * 5;
    return [
      "Hearing allocation",
      `Each side receives 180 minutes. Examination time counts against the questioner. Tribunal questions are free. Interpretation time is split equally. The claimant spends 80 minutes questioning, the respondent 100, the tribunal ${extra} and interpreters 40. The claimant transfers ${extra} of its remaining minutes to the respondent. What balances remain, claimant first?`,
      [
        `${80 - extra} and ${60 + extra}`,
        `${80 + extra} and ${60 - extra}`,
        `${100 - extra} and ${80 + extra}`,
        `${80 - extra} and 60`,
      ],
      0,
      `After 20 minutes of interpretation each, the sides have 80 and 60 minutes left. Tribunal questions cost neither party time. Transfer ${extra} from the claimant to the respondent, preserving their combined 140 minutes.`,
    ];
  },
];

const disputes: Case[] = [
  exhibits.evidence,
  (r) => {
    const linked = r(0, 1);
    return [
      "Independent corroboration",
      `A hearing officer accepts a delivery date only if two independent first-hand sources agree. Each original observation counts once. A gate log records Tuesday from a camera. A manager's email quotes that log. A driver records Tuesday ${linked ? "after checking the manager’s email, with no memory of the day" : "from personal recollection before seeing either record"}. The invoice lists Wednesday as the billing date. Which finding follows?`,
      [
        "Tuesday has three independent sources.",
        "Tuesday has two independent sources.",
        "Tuesday has one independent source.",
        "Wednesday contradicts the delivery log.",
      ],
      linked ? 2 : 1,
      `The manager repeats the camera evidence. The driver ${linked ? "relies on that same chain, leaving one observation" : "supplies a second independent observation"}. Billing and delivery can fall on different days.`,
    ];
  },
  (r) => {
    const bid = r(40, 62),
      interest = r(2, 6),
      excess = r(0, 1);
    return [
      "Settlement comparison",
      `The claimant gets enhanced costs only if the award plus interest strictly beats the offer, excluding costs on both sides. The offer was £${bid + 8}k including £8k costs. Judgment gives £${bid - interest + excess}k damages, £${interest}k interest and £4k costs. Which comparison decides the issue?`,
      [
        `£${bid + excess}k versus £${bid}k. Enhanced costs apply.`,
        `£${bid + excess}k versus £${bid}k. No enhancement.`,
        `£${bid + 4 + excess}k versus £${bid + 8}k. No enhancement.`,
        `£${bid - interest + excess}k versus £${bid}k. No enhancement.`,
      ],
      excess ? 0 : 1,
      `Strip £8k from the offer and exclude the £4k award for costs. Adding interest brings judgment to £${bid + excess}k. ${excess ? "It clears the offer by £1k." : "Equality falls short of a strict win."}`,
    ];
  },
  (r) => {
    const shared = r(3, 7),
      both = r(1, 2);
    return [
      "Disclosure review",
      `A disclosure order covers emails that mention price or delivery, except those marked private. A search finds 22 price emails, 18 delivery emails and ${shared} that match both. Of the private emails, six match price, four match delivery and ${both} match both. How many distinct emails must be produced?`,
      [30 - shared + both, 30 - shared, 30 - shared - both, 30 + both].map(
        String,
      ) as Four<string>,
      0,
      `The searches return ${40 - shared} distinct emails. The private subset contains 6 + 4 − ${both} = ${10 - both}. Subtract this subset just once to leave ${30 - shared + both}.`,
    ];
  },
  (r) => {
    const gain = r(9, 14),
      cost = r(3, 6);
    return [
      "Loss avoided",
      `A cancelled order would have paid £42k. Of £18k costs, £7k was already sunk and the rest was avoided. The cancellation freed the same machinery for an otherwise impossible job worth £${gain}k, costing £${cost}k. The settlement restores the original net position, with no penalty. How much should it pay?`,
      money([31 - gain + cost, 24 - gain + cost, 31 - gain, 42 - gain + cost]),
      0,
      `Compare the two futures. The £7k is spent either way. The lost receipt less avoided costs is £42k − £11k = £31k. Credit the replacement job’s net £${gain - cost}k, leaving £${31 - gain + cost}k.`,
    ];
  },
];

const corporate: Case[] = [
  exhibits.corporateVote,
  (r) => {
    const shift = r(0, 2),
      yes = 56 + shift;
    return [
      "Dual approval test",
      `A sale needs at least 75% of eligible votes cast and support from more than half of all five eligible holders. An interested director is excluded from both tests. Three eligible holders vote ${yes} shares for the deal, one votes ${76 - yes} against and one abstains with 12. The director votes 20 in favour. What is the outcome?`,
      [
        "Both tests pass.",
        "Only the holder count passes.",
        "Only the share vote passes.",
        "Neither test passes.",
      ],
      yes >= 57 ? 0 : 1,
      `The abstainer counts towards the five holders but casts no votes. Three of five support the sale. The share threshold is ¾ × 76 = 57. With ${yes} votes the sale ${yes >= 57 ? "passes" : "falls short"}.`,
    ];
  },
  (r) => {
    const allocation = 10 * r(3, 8);
    return [
      "Pre-emption allocation",
      `A company offers ${allocation * 10} shares to A, B and C in their 5:3:2 ownership ratio. C declines. A and B both ask for every spare share. Redistribute in their original ratio, rounding A down and giving B the balance. How many new shares does B receive in total?`,
      [
        3 * allocation + Math.ceil((2 * allocation * 3) / 8),
        4 * allocation,
        3 * allocation,
        3 * allocation + Math.floor((2 * allocation * 5) / 8),
      ].map(String) as Four<string>,
      0,
      `B starts with ${3 * allocation}. Of the ${2 * allocation} spare shares, A gets the whole number below or equal to 5/8 of that pool, or ${Math.floor((2 * allocation * 5) / 8)}. B receives the balance, bringing its total to ${3 * allocation + Math.ceil((2 * allocation * 3) / 8)}.`,
    ];
  },
  (r) => {
    const late = r(0, 1);
    return [
      "Completion checklist",
      `The parties must close two days after the last condition is met or validly waived. The buyer alone can waive the audit, both parties must waive landlord consent, and clearance cannot be waived. The buyer waives the audit on day 3 and landlord consent on day 4. Clearance arrives on day 6. The seller joins the landlord waiver on day ${late ? 8 : 5}. The landlord consents on day 11. When must they close?`,
      ["Day 6", "Day 8", "Day 10", "Day 13"],
      late ? 2 : 1,
      `The joint waiver becomes effective on day ${late ? 8 : 5}. The last outstanding condition is ${late ? "that waiver on day 8" : "clearance on day 6"}. Add two days. The landlord’s later reply changes nothing.`,
    ];
  },
  (r) => {
    const x = r(16, 30);
    return [
      "Deferred price adjustment",
      `A seller gets £60k plus half the first £40k of qualifying profit above £100k. Reported profit is £${100 + x}k after a £12k integration cost and includes a £6k disposal gain. The contract adds back integration costs but excludes disposal gains. How much is due in total?`,
      money([63 + x / 2, 60 + x / 2, 66 + x / 2, 57 + x / 2]),
      0,
      `Reverse the cost and strip out the gain. Adjusted profit is £${106 + x}k, so the excess of £${6 + x}k stays below the £40k limit. Half that excess plus £60k gives £${63 + x / 2}k.`,
    ];
  },
];

const publicLaw: Case[] = [
  exhibits.tender,
  (r) => {
    const evidence = r(0, 1);
    return [
      "Changing decision grounds",
      `A grant panel must circulate any new reason for refusal and give five clear days to reply. New evidence on an existing reason needs only two clear days. It has already raised cost. On day 8 it circulates ${evidence ? "a higher estimate for the same materials" : "a first objection to the building’s location"}. Only full days between circulation and vote count. What is the earliest vote?`,
      ["Day 10", "Day 11", "Day 13", "Day 14"],
      evidence ? 1 : 3,
      `${evidence ? "The estimate supports the existing cost objection. Days 9 and 10 are clear." : "Location is a new reason. Days 9 through 13 must be left clear."} The vote can take place on day ${evidence ? 11 : 14}.`,
    ];
  },
  (r) => {
    const chair = r(0, 1);
    return [
      "Quorum after recusals",
      `A committee needs three eligible members, including a chair or deputy. A conflicted member must withdraw. An alternate can replace a withdrawn ordinary member only. The chair, deputy and two ordinary members attend. One ordinary member and ${chair ? "both officers have" : "the deputy have"} conflicts. One eligible alternate attends. What is the position?`,
      [
        "Proceed with four eligible members.",
        "Proceed with three including the chair.",
        "Defer with just two and no presiding officer.",
        "Defer because a deputy must attend every vote.",
      ],
      chair ? 2 : 1,
      `One ordinary member remains and the alternate fills the other ordinary seat. ${chair ? "Neither officer can preside, and the alternate cannot fill either officer’s seat." : "The eligible chair supplies both the third seat and the required officer."}`,
    ];
  },
  (r) => {
    const floor = r(0, 1) ? 70 : 75;
    return [
      "Tender award rule",
      `Reject bids below ${floor} on quality before scoring. Add 60% of quality to 40% of affordability. If scores tie, higher quality wins. Which bidder should receive the award?`,
      ["Birch", "Moor", "Tarn", "Vale"],
      floor === 70 ? 1 : 2,
      `Birch scores 82 and Tarn also scores 82, with Tarn ahead on quality. Vale misses the quality floor. Moor scores 83 but ${floor === 70 ? "clears the floor, so wins" : "falls below 75, so Tarn wins"}.`,
      [
        ["Bidder", "Quality", "Affordability"],
        ["Birch", "80", "85"],
        ["Moor", "73", "98"],
        ["Tarn", "90", "70"],
        ["Vale", "69", "100"],
      ],
    ];
  },
  (r) => {
    const valid = r(0, 1);
    return [
      "Emergency delegation",
      `A director may close a site for seven days without consultation if waiting risks immediate harm and a second director signs before action. Without a second signature the director may still suspend services for 24 hours if the risk is recorded first. A flood presents immediate danger. The risk is logged at 09:00 and a second director signs at ${valid ? "09:55" : "10:05"}. What was the widest permitted step at 10:00?`,
      [
        "Close the site for seven days.",
        "Suspend for up to 24 hours under the fallback.",
        "Suspend only after a consultation has opened.",
        "Take no step until the next board meeting.",
      ],
      valid ? 0 : 1,
      `The danger test is met. ${valid ? "Both signatures are in place before action, so the full power applies." : "The second signature is too late for the full power. The earlier risk log permits the temporary suspension."}`,
    ];
  },
];

const banking: Case[] = [
  exhibits.collateral,
  (r) => {
    const debt = r(65, 75),
      earnings = r(25, 32);
    return [
      "Borrowing headroom",
      `A facility limits net debt to three times adjusted earnings. Only £5m of the £9m cash balance is unrestricted and deductible. Earnings of £${earnings}m exclude £7m in proposed savings, of which at most £3m may be added. Debt is £${debt}m. New borrowing is spent immediately. What is the largest compliant draw?`,
      [14, 18, 26, 5].map(
        (v) => `£${3 * earnings + v - debt}m`,
      ) as Four<string>,
      0,
      `The earnings cap permits £${3 * (earnings + 3)}m of net debt. Existing net debt is £${debt - 5}m after deducting unrestricted cash. The difference is £${3 * earnings + 14 - debt}m. Spending the draw means no extra cash deduction.`,
    ];
  },
  (r) => {
    const all = r(0, 1);
    return [
      "Lender voting rights",
      `A waiver or principal cut needs lenders holding two thirds of non-defaulting commitments or more. A principal cut also needs every affected lender, including defaulters. A (£50m) and B (£10m) support both proposals. C (£30m) and defaulting D (£15m) oppose both. The cut affects ${all ? "A, B and D" : "only A and B"}. Which proposals pass?`,
      ["Both pass.", "Only the waiver.", "Only the cut.", "Neither passes."],
      all ? 1 : 0,
      `The voting base is £90m and £60m meets the two-thirds test exactly. The cut ${all ? "fails because D still has a veto as an affected lender" : "has the separate consent of everyone whose principal would fall"}.`,
    ];
  },
  (r) => {
    const owed = r(23, 33),
      breach = r(0, 1);
    return [
      "Cross-default trigger",
      `A loan defaults when other facilities totalling more than £${owed}m have been called in early and remain unpaid. A missed instalment alone does not count. A bank calls £${owed - 5}m, a bond trustee calls £8m and a lease payment of £4m is late. The borrower repays £${breach ? 2 : 3}m of the bond before the test. Which entry belongs in the report?`,
      [
        `Default at £${owed + 1}m`,
        `No default at £${owed}m`,
        `Default at £${owed + 3}m`,
        `Default at £${owed}m`,
      ],
      breach ? 0 : 1,
      `Count only the outstanding amounts called early. The lease is merely overdue. £${owed - 5}m + £8m − £${breach ? 2 : 3}m = £${owed + breach}m, which ${breach ? "exceeds" : "equals"} the strict threshold.`,
    ];
  },
  (r) => {
    const x = r(21, 36),
      y = r(4, 8);
    return [
      "Mandatory prepayment",
      `Disposal proceeds first cover £3m costs. From the balance, £${y}m is set aside for reinvestment. Half the remainder must go to lenders immediately. Any unused reserve goes to lenders in full after 90 days. The asset sells for £${2 * x + y + 3}m and £2m of the reserve is spent. What is the total mandatory repayment by day 90?`,
      [x + y - 2, x + y, x, x + (y - 2) / 2].map(
        (v) => `£${v}m`,
      ) as Four<string>,
      0,
      `After costs and the reserve, £${2 * x}m remains. The immediate payment is £${x}m. The full unspent reserve of £${y - 2}m brings total payments to £${x + y - 2}m.`,
    ];
  },
];

const privateEquity: Case[] = [
  exhibits.equityBridge,
  (r) => {
    const price = r(90, 110),
      loan = r(36, 44),
      need = price - loan;
    return [
      "Escrow funding",
      `A £${price}m buyout price includes £15m of shares issued to management and £8m paid into escrow at closing. The buyer must also refinance £20m of old debt and pay £4m fees. A £${loan}m loan is drawn, with £2m withheld by the lender. What cash must the fund contribute at closing?`,
      [11, 3, 26, 9].map((v) => `£${v + need}m`) as Four<string>,
      0,
      `Escrow still takes cash. Remove only the £15m share issue from price. Add debt and fees for £${price + 9}m cash uses. Loan proceeds are £${loan - 2}m net, leaving £${need + 11}m for the fund.`,
    ];
  },
  (r) => {
    const pool = r(12, 22);
    return [
      "Exit waterfall",
      `At exit, a fund first recovers £50m. Management then gets the next £5m. The balance is split 80:20 between the fund and management until management has received £9m in total. Everything thereafter goes to the fund. If £${55 + pool}m is available, how much goes to management?`,
      [Math.min(9, 5 + pool / 5), pool / 5, 5, 5 + (pool + 5) / 5].map(
        (v) => `£${v}m`,
      ) as Four<string>,
      0,
      `After the £50m and £5m tiers, £${pool}m remains. A fifth is £${pool / 5}m, but the first £5m already counts towards the cap. Management receives £${Math.min(9, 5 + pool / 5)}m in total.`,
    ];
  },
  (r) => {
    const buyer = r(0, 1);
    return [
      "Compulsory sale rights",
      `Holders of at least 70% of voting shares may compel a sale to an unrelated buyer if every voting share receives the same price and form of payment. A fund with 68 voting shares joins a manager with four. There are 100 voting and 20 non-voting shares. An unrelated buyer offers £10 cash for each voting share ${buyer ? "except the manager’s, paid in buyer shares worth £10 each" : "including the manager’s"}. Which condition fails?`,
      [
        "Only the voting threshold.",
        "Only equal treatment.",
        "Both conditions.",
        "Neither condition.",
      ],
      buyer ? 1 : 3,
      `The coalition has 72 of 100 votes. Non-voting shares stay outside the denominator. ${buyer ? "Matching value cannot cure the different form of payment." : "Every voting share receives identical cash consideration."}`,
    ];
  },
  (r) => {
    const vested = r(4, 7);
    return [
      "Management departure",
      `A departing manager holds 10,000 shares, with ${vested * 10}% vested. The company buys vested shares at £8 each and the rest at the lower of £3 cost and £8 market value. A £4k loan is deducted only after valuation. What does the manager receive?`,
      money([26 + 5 * vested, 30 + 5 * vested, 8 * vested - 4, 76]),
      0,
      `Value ${vested * 1000} vested shares at £8 and ${(10 - vested) * 1000} unvested shares at £3. The total is £${30 + 5 * vested}k. Deduct the loan once for £${26 + 5 * vested}k.`,
    ];
  },
];

const competition: Case[] = [
  exhibits.cleanRoom,
  (r) => {
    const local = r(12, 18),
      unknown = r(5, 9);
    return [
      "Diversion evidence",
      `After a price rise, 50 customers leave a supplier. Of those, ${local} switch to its proposed merger partner, ${50 - local - unknown} go elsewhere and ${unknown} cannot be traced. The review asks what percentage of all departures went to the partner. Without assuming missing customers resemble respondents, which interval is tightest?`,
      [
        `${2 * local}% to ${2 * (local + unknown)}%`,
        `${2 * local}% to 100%`,
        `0% to ${2 * (local + unknown)}%`,
        `${2 * (local - unknown)}% to ${2 * local}%`,
      ],
      0,
      `All 50 departures belong in the denominator. The partner took at least ${local} and at most ${local + unknown} if every untraced customer chose it. Both endpoints are feasible.`,
    ];
  },
  (r) => {
    const included = r(0, 1);
    return [
      "Scope of supply",
      `A team counts only units deliverable to the island within 48 hours, regardless of origin. Of 200 island sales, 40 need a week. Another 80 mainland units are available, ${included ? "all within 48 hours" : "only 40 within 48 hours"}. The merging firms account for 60 qualifying island units and 12 qualifying mainland units. What is their combined share of qualifying units?`,
      ["30%", "36%", "45%", "25.7%"],
      included ? 0 : 1,
      `Exclude the 40 slow units. The eligible pool is 160 + ${included ? 80 : 40} = ${included ? 240 : 200}. Both firms’ qualifying units total 72, giving ${included ? 30 : 36}%.`,
    ];
  },
  (r) => {
    const cost = r(34, 42),
      margin = 50 - cost;
    const loss = r(1, 2) * 5;
    return [
      "Price-rise test",
      `A review tests a £5 price rise from £50 on 100 sales. Variable cost stays at £${cost} per unit. The forecast loses ${loss} sales, with no change in fixed costs. How much does total contribution (sales less variable costs) change?`,
      [
        500 - loss * (margin + 5),
        500 - loss * margin,
        500 - loss * 5,
        500 - loss * 50,
      ].map(
        (x) => `${x >= 0 ? "Gain" : "Loss"} of £${Math.abs(x)}`,
      ) as Four<string>,
      0,
      `The remaining ${100 - loss} units earn £5 more each. Each lost sale gives up the old £${margin} contribution. £${(100 - loss) * 5} less £${margin * loss} gives a £${500 - loss * (margin + 5)} gain.`,
    ];
  },
  (r) => {
    const recent = r(0, 1);
    return [
      "Clean team protocol",
      `Only external advisers may see individual rivals’ bids. Managers can receive an average only if it covers at least four independent bidders and the newest bid is at least six months old. Two subsidiaries share one parent and count as one bidder. A file covers those subsidiaries and three unrelated firms. Its newest bid is ${recent ? 5 : 6} months old. The file cannot be split. What is the most managers may receive now?`,
      [
        "The full file without the firms’ names.",
        "An overall average only.",
        "An average for each parent.",
        "Nothing from this file.",
      ],
      recent ? 3 : 1,
      `There are four independent bidders after consolidation. ${recent ? "The five-month-old bid blocks release of the file average." : "The six-month boundary is inclusive, so the overall average passes."} Separate parent figures would fail the minimum group size.`,
    ];
  },
];

const intellectualProperty: Case[] = [
  exhibits.imageRights,
  (r) => {
    const channel = r(0, 1);
    return [
      "Rights clearance",
      `A trailer needs rights to both its score and its recording. The composer allows paid and unpaid online use in the UK only. The label allows unpaid online use worldwide but paid use only in Ireland. The producer wants a ${channel ? "paid" : "non-commercial, unpaid"} campaign in the UK and Ireland. Where do the existing permissions overlap?`,
      ["UK only", "Ireland only", "Both markets", "Neither market"],
      channel ? 3 : 0,
      `The composer excludes Ireland in both cases. In the UK the label ${channel ? "excludes paid use, leaving no overlap" : "allows unpaid use, so both permissions cover the campaign"}.`,
    ];
  },
  (r) => {
    const units = r(11, 18),
      prior = r(5, 8);
    return [
      "Royalty reconciliation",
      `A licence charges £1 on each of the first 10,000 net units and £2 thereafter, subject to a £20k annual minimum. The licensee ships ${units + 2},000 units and accepts 2,000 returns. £${prior}k has already been paid towards this year’s royalties. What remains due?`,
      money([
        Math.max(20, 2 * units - 10) - prior,
        Math.max(20, 2 * units - 10),
        units - prior,
        2 * units + 10 - prior,
      ]),
      0,
      `Net units are ${units},000. The rates give £10k + £${2 * (units - 10)}k. Apply the £20k floor to this total before deducting the £${prior}k payment, leaving £${Math.max(20, 2 * units - 10) - prior}k.`,
    ];
  },
  (r) => {
    const signed = r(0, 1);
    return [
      "Chain of title",
      `A studio can assign only assets it owns. Its policy gives it staff-created backgrounds automatically. A freelancer’s character transfers only on signature and final payment. A stock font is licensed for use but cannot be assigned. Staff finish the backgrounds, the freelancer is paid ${signed ? "after signing" : "but never signs"}, and the studio uses the font. Which assets can it assign outright?`,
      [
        "Backgrounds alone",
        "Backgrounds and character",
        "Character and font",
        "All three",
      ],
      signed ? 1 : 0,
      `Staff work transfers automatically. The character ${signed ? "passes because both conditions are met" : "stays with the freelancer without signature"}. The studio’s permission to use the font confers no power to assign it.`,
    ];
  },
  (r) => {
    const archive = r(0, 1);
    return [
      "Expiry drafting",
      `A publisher wants to leave existing digital editions accessible after expiry, bar new downloads, and ${archive ? "let existing readers print their copies" : "bar printing even by existing readers"}. Which survival wording does exactly that?`,
      [
        "Existing editions remain readable and printable. No downloads or new editions.",
        "Existing editions remain view-only. No printing, downloads or new editions.",
        "Readers may download existing editions solely for personal use. No new editions.",
        "Only previously downloaded editions may be kept. Remove online access.",
      ],
      archive ? 0 : 1,
      `The clause must preserve online reading and forbid distribution of fresh copies. It must also ${archive ? "permit readers to print" : "exclude printing"}. Allowing a personal download would widen the grant.`,
    ];
  },
];

// Keep the five specialist tasks first so callers can prioritise them.
// The other three groups cover adjacent work in the same kinds of matters.
const tracks: Record<string, Four<Case[]>> = {
  law: [commercial, corporate, intellectualProperty, disputes],
  disputes: [disputes, arbitration, commercial, employment],
  "corporate-law": [corporate, privateEquity, banking, competition],
  "public-law": [publicLaw, disputes, employment, privacy],
  "banking-law": [banking, restructuring, privateEquity, commercial],
  "private-equity-law": [privateEquity, corporate, banking, restructuring],
  "competition-law": [competition, corporate, publicLaw, disputes],
  "ip-law": [intellectualProperty, commercial, privacy, disputes],
  "employment-law": [employment, disputes, publicLaw, privacy],
  "property-law": [property, commercial, banking, disputes],
  "privacy-law": [privacy, commercial, intellectualProperty, publicLaw],
  "restructuring-law": [restructuring, banking, corporate, privateEquity],
  arbitration: [arbitration, disputes, commercial, competition],
};

export function lawFinals(id: string, r: Random): MockQuestion[] {
  if (!Object.hasOwn(tracks, id)) return [];
  return tracks[id].flat().map((make) => {
    const [skill, prompt, options, key, explanation, table] = make(r);
    const choices = shuffle(options, r);
    return {
      skill,
      prompt,
      technical: true,
      choices,
      answer: choices.indexOf(options[key]),
      explanation,
      ...(table ? { table } : {}),
    };
  });
}
