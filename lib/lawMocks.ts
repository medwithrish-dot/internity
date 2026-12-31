import {
  randomFor,
  shuffle,
  calc,
  option,
  type MockQuestion,
} from "./mockItemsCore.ts";
import type { MockPrompt } from "./mockInterviews.ts";

// Each fact pattern supplies its own fictional rule. Order is the saved set ID.
const files =
  `The cold chain|A vaccine courier wants to reject a delayed shipment.|Rejection requires a continuous temperature excursion above 8°C lasting over 30 minutes.|Two 18-minute excursions were separated by ten minutes at 5°C.|No single excursion exceeds 30 minutes.|The two excursions total 36 minutes.|the time-stamped temperature trace|a 34-minute uninterrupted excursion at 9°C|a pharmacist|distinguished two events that others had grouped together
The stadium roof|A stadium operator wants to withhold the final construction payment.|Withholding requires a safety defect recorded by an independent inspector before handover.|An independent inspector logged a loose support one day before handover.|The independent record predates handover.|The contractor has already ordered a replacement.|the inspector’s dated defect register|the only inspection taking place after handover|the venue manager|raised a concern despite pressure to finish
The audio archive|A museum wants to license a recording to a podcast.|External distribution requires permission from both the narrator and the producer.|The producer signed yesterday. The narrator agreed only to on-site playback.|The narrator has not approved external distribution.|The podcast will be free to listeners.|the narrator’s signed rights schedule|both parties granting worldwide podcast rights|a curator|checked whether permission covered a wider audience
The rescue round|A founder wants to issue new shares without first offering them to existing investors.|The exemption requires written support from holders of at least 75% of all voting rights.|Two holders with 45% and 30% of the total voting rights signed. No one else signed.|The supporters reach exactly 75% of all rights.|Most individual investors abstained.|the voting register and signed consents|the smaller signatory holding 29% instead of 30%|a first-time founder|had to explain an unpopular decision
The ferry concession|An operator wants to claim compensation for cancelled crossings.|Each crossing qualifies only if a port order was the sole cause of cancellation.|A closure order applied, but an engine fault would independently have prevented sailing.|The order was not the only effective cause.|Passenger numbers were unusually low.|the engineer’s log and closure order|the ship being fully operational and the order the sole cause|the fleet director|tested an alternative explanation
The cinema lease|A cinema wants to break its lease early.|The break requires vacant possession and all base rent paid. Service charges are excluded.|The cinema has vacated and paid base rent. A service charge remains disputed.|The outstanding charge is expressly excluded.|The landlord has yet to find another tenant.|the handover record and rent ledger|a month of base rent remaining unpaid|the tenant’s finance manager|separated a core obligation from a side issue
The sports data feed|A club wants to share player statistics with a sponsor.|Only aggregate results covering at least ten players with no individual identifiers may be shared.|The report covers 14 players but includes a player number beside each result.|The player numbers identify individual records.|The sponsor paid for the analysis.|a copy of the proposed export|a single team average for 14 players without identifiers|a club secretary|protected sensitive information
The robotics licence|A manufacturer wants to move software to a backup machine.|A backup installation is permitted only while the primary machine is offline.|The primary machine has been disconnected for repair and remains offline.|The primary is offline during the proposed installation.|The replacement is a newer model.|the primary machine’s operating log|the primary machine already running again|a production supervisor|found a temporary solution within a strict constraint
The arbitration bundle|A respondent wants to add a late witness statement.|After the deadline a statement needs permission from the panel, even if both parties agree.|Both parties agreed by email. The panel acknowledged receipt but gave no permission.|Acknowledging receipt is not permission.|The other side agreed in writing.|the panel’s procedural order|a signed panel direction admitting the statement|a witness coordinator|corrected a misunderstanding about authority
The grain facility|A borrower wants to include grain in its borrowing base.|Only insured grain in a listed warehouse qualifies. Grain in transit is excluded.|The insured stock reached a listed warehouse yesterday and remains there.|Both storage and insurance requirements are satisfied.|The invoice has yet to be paid.|the warehouse receipt and insurance certificate|the shipment still being on the road|the borrower’s treasurer|verified a claim using two independent sources
The design award|An agency wants to submit a client campaign for an award.|Entry requires a public launch and the client’s specific written approval for competitions.|The campaign launched last week. The client approved only portfolio use.|Portfolio approval does not cover award entries.|The campaign is already visible online.|the client’s permissions email|the client expressly authorising this award entry in writing|a creative director|adapted a proposal to a client’s boundaries
The hotel rota|A hotel wants to change a team’s shift pattern.|The agreed process requires either 14 complete days of notice or written consent from every affected worker.|Ten days of notice were given and every affected worker signed the new rota as consent.|Unanimous written consent is an independent route.|Notice fell four days short.|the signed rota and list of affected workers|one affected employee declining to sign|a shift coordinator|won agreement from people with conflicting schedules
The freight rebate|A retailer wants a rebate on its shipping bill.|The rebate applies only above 500 completed shipments. Returns do not count.|The month recorded 508 shipments including eight returns and no other exclusions.|Exactly 500 eligible shipments do not exceed the threshold.|The retailer spent more than last month.|the completed shipment and returns ledger|only seven of the 508 shipments being returns|a retail buyer|spotted a small detail that changed a calculation
The public library|A council wants to renew a library contract without a new competition.|The fictional tender terms allow one extension of no more than 12 months on unchanged prices.|No extension has been used. The proposed term is 12 months at current prices.|The proposal uses the single permitted extension within the cap.|The supplier has changed its logo.|the extension history and signed price schedule|a previous six-month extension already having been used|a council officer|worked through a process with limited resources
The food hall|A food hall wants to grant a new vendor exclusive selling rights.|Exclusivity needs approval from every existing vendor selling the same category of food.|Two of the three affected vendors agreed. The third has not replied.|One affected vendor has not approved.|The landlord supports the arrangement.|the vendor category register and consent forms|the third affected vendor adding written approval|a small business owner|managed a stakeholder who did not respond
The rescue sale|An administrator wants to accept a bid for equipment.|The mandate permits bids at or above 90% of independent valuation after deducting sale fees.|The valuation is £200,000. The bid is £185,000 with £5,000 of sale fees.|Net proceeds reach the £180,000 floor.|A rival bidder asked for more time.|the valuation report and net proceeds statement|sale fees rising to £6,000|a creditors’ representative|weighed speed against a better potential result
The venue deposit|A promoter wants a refund after a cancelled concert.|A refund requires cancellation by the venue. A postponement does not count unless no replacement date is offered within seven days.|The venue postponed the show and offered another date on day six.|The timely offer prevents the postponement from counting as cancellation.|The artist dislikes the new date.|the dated replacement offer|no replacement date being offered by the end of day seven|an artist manager|delivered unwelcome news tactfully
The pension tender|A trustee board wants to count a procurement vote.|A valid meeting needs three unconflicted trustees. Conflicted attendees do not count.|Four trustees attended. One declared a conflict and withdrew. The other three were unconflicted.|Three eligible trustees remain.|The chair joined remotely.|the attendance and conflict register|two of the four original attendees being conflicted|a trustee secretary|challenged a decision that appeared biased
The lab spinout|A university wants to license an invention to a new company.|The technology committee must approve before signature. Approval cannot operate retrospectively.|The agreement was signed on Monday and approved on Tuesday.|The approval came after signature.|The committee vote was unanimous.|the time-stamped signature and approval records|the committee having approved the agreement on the preceding Friday|a research lead|handled a missed prerequisite
The marina berth|A marina wants to move a vessel to another berth.|A move is allowed during emergency repairs or with written owner consent.|An emergency repair is under way. The owner is unavailable.|Emergency repairs provide a separate basis for the move.|The new berth is closer to the entrance.|the emergency repair instruction|the work being routine maintenance with no owner consent|a harbour manager|made a time-sensitive decision with incomplete information`
    .split("\n")
    .map((row) => row.split("|"));
const clientTasks = [
  [
    "A second sensor runs exactly three minutes fast. It shows 10:05 to 10:36 above the limit. How long did the excursion actually last?",
    "31 minutes",
    "28 minutes",
    "34 minutes",
    "33 minutes",
    "Correct both timestamps by the same amount. The interval stays at 31 minutes.",
  ],
  [
    "The stadium can withhold twice the repair estimate up to the unpaid balance. Repairs cost £65,000 and £110,000 remains unpaid. What is the limit?",
    "£110,000",
    "£130,000",
    "£65,000",
    "£45,000",
    "Twice the estimate is £130,000. The unpaid balance sets the lower ceiling.",
  ],
  [
    "The narrator allows audio in museums worldwide. The producer allows podcasts and museums in Ireland only. Where do both grants permit use?",
    "An Irish museum",
    "A podcast recorded in Dublin",
    "A Paris museum",
    "Any museum in Europe",
    "Intersect both the territory and the medium. Only museum use in Ireland survives both tests.",
  ],
  [
    "A founder owns 240 of 800 shares. The company issues 200 more to other investors. By how many percentage points does the founder’s stake fall?",
    "6 points",
    "20 points",
    "24 points",
    "5 points",
    "The stake falls from 240/800 or 30% to 240/1,000 or 24%. The relative decline is 20%.",
  ],
  [
    "A ferry log records 14 cancellations. Five had engine faults, 11 had weather warnings and three had both. How many had neither?",
    "1",
    "2",
    "3",
    "0",
    "There were 5 + 11 − 3 = 13 distinct cancellations with at least one issue.",
  ],
  [
    "Rent accrues at £120 a day through the break date inclusive. The tenant prepaid 30 days and breaks on day 18. What refund is due for unused days?",
    "£1,440",
    "£1,560",
    "£2,160",
    "£1,320",
    "Days 19 to 30 give 12 unused days. Multiply by £120.",
  ],
  [
    "One team has 12 players averaging 70 minutes and another has 18 averaging 50. No player belongs to both. What combined average should the analyst publish?",
    "58 minutes",
    "60 minutes",
    "62 minutes",
    "56 minutes",
    "Weight by players. Divide 12 × 70 + 18 × 50 by 30.",
  ],
  [
    "The primary machine stops at 09:20 and restarts at 11:00. The backup runs from 09:35 until 11:12. For how long are both running?",
    "12 minutes",
    "15 minutes",
    "97 minutes",
    "27 minutes",
    "Concurrent use starts at 11:00 and ends at 11:12. The gap before backup starts is irrelevant.",
  ],
  [
    "The panel wants four tabs. Witnesses must immediately follow pleadings. Costs must be last. Exhibits must precede pleadings. Which order works?",
    "Exhibits, pleadings, witnesses, costs",
    "Pleadings, exhibits, witnesses, costs",
    "Exhibits, witnesses, pleadings, costs",
    "Pleadings, witnesses, exhibits, costs",
    "Treat pleadings and witnesses as a block, with exhibits before it and costs after.",
  ],
  [
    "A loan advances 70% of eligible stock value less a fixed £12,000 reserve. Stock worth £200,000 includes £30,000 in transit. What can be drawn?",
    "£107,000",
    "£110,600",
    "£119,000",
    "£128,000",
    "Remove transit stock, advance 70% of £170,000 and then deduct the reserve.",
  ],
  [
    "The award entry must omit all client identifiers. The artwork is clean but the file metadata contains the client name. What is still required?",
    "Remove the metadata and check the final export",
    "Change the visible title only",
    "Replace the artwork but keep the file properties",
    "Rely on the judges viewing a thumbnail",
    "The instruction applies to the submitted file, including less visible identifiers.",
  ],
  [
    "A hotel needs two staff on duty at every hour from 16:00 to 20:00. Ava works throughout, Ben leaves at 18:00 and Jo starts at 19:00. Which hour lacks cover?",
    "18:00–19:00",
    "17:00–18:00",
    "19:00–20:00",
    "16:00–17:00",
    "Ava works alone between Ben leaving and Jo starting.",
  ],
  [
    "An amended rebate pays £3 on each completed shipment above 500, then £5 instead for each above 550. What does 564 earn?",
    "£220",
    "£320",
    "£192",
    "£70",
    "The first 50 eligible shipments earn £150. The remaining 14 earn £70.",
  ],
  [
    "A library awards 60% for quality and 40% for price. Bid X scores 85 and 60 respectively. Bid Y scores 75 and 80. Which leads?",
    "Y by 2",
    "X by 2",
    "Y by 5",
    "A tie",
    "X scores 51 + 24 = 75. Y scores 45 + 32 = 77.",
  ],
  [
    "A vendor wants exclusive rights to hot drinks only. Which wording most closely matches its request?",
    "No other stall may sell hot drinks",
    "Only this stall may sell drinks",
    "No other stall may sell coffee",
    "This stall may sell hot drinks",
    "The first alternative preserves cold drink sales while covering every hot drink. Mere permission gives no exclusivity.",
  ],
  [
    "A competing bid pays £90,000 now and £100,000 later with a 20% chance of total default on the later amount. Ignore discounting. What is the expected total?",
    "£170,000",
    "£152,000",
    "£190,000",
    "£180,000",
    "The first £90,000 is certain. Add 80% of the deferred £100,000.",
  ],
  [
    "A promoter can move 750 tickets to a venue with 680 seats. Ten per cent of buyers request refunds first. How many empty seats remain if the rest attend?",
    "5",
    "70",
    "75",
    "0",
    "Refunds remove 75 tickets, leaving 675 attendees for 680 seats.",
  ],
  [
    "Three trustees must each review a different proposal. Rae cannot review A or B. Jo cannot review A. Who must review B?",
    "Jo",
    "Rae",
    "The third trustee",
    "Either Jo or the third trustee",
    "Rae takes C. Jo cannot take A, so Jo must take B.",
  ],
  [
    "The licence gives a lab 4% of net sales after returns. Invoices are £400,000 and returns are £50,000. The lab receives a minimum of £16,000 instead if higher. What is due?",
    "£16,000",
    "£14,000",
    "£30,000",
    "£18,000",
    "The formula yields £14,000. The minimum replaces that figure.",
  ],
  [
    "A vessel needs 2.4 m of water plus a 0.3 m clearance. Which is the shallowest qualifying berth at low tide?",
    "2.70 m",
    "2.65 m",
    "2.40 m",
    "2.90 m",
    "Add the required clearance to the draught. A deeper berth also works but is not the shallowest.",
  ],
];
function brief(set: number) {
  if (!Number.isInteger(set) || set < 101 || set > 120)
    throw new RangeError("Choose a law case from 101 to 120");
  const [
    title,
    client,
    rule,
    facts,
    reason,
    noise,
    proof,
    change,
    audience,
    experience,
  ] = files[set - 101];
  return {
    title,
    client,
    rule,
    facts,
    reason,
    noise,
    proof,
    change,
    audience,
    experience,
    pass: set % 2 === 0,
  };
}
export function lawPaper(set: number, seed = 0) {
  const { title, client, rule, facts, reason, proof, change, pass } =
    brief(set);
  const r = randomFor("law-file-" + set, seed);
  const record = [
    ["File", "Instructions"],
    ["Request", client],
    ["Rule", rule],
    ["Evidence", facts],
  ];
  const n = r(6, 14),
    m = r(2, 5),
    d = r(1, m),
    u = r(4, 8);
  const cut = r(12, 17),
    delay = r(2, 4);
  const total = 4 * n,
    missing = n - m;
  const effect = pass
    ? "The request meets the stated condition."
    : "The request falls short of the stated condition.";
  const inverse = pass
    ? "The request falls short of the stated condition."
    : "The request meets the stated condition.";
  const [question, key, a, b, c, working] = clientTasks[set - 101];
  const ruleIndex = r(0, 3);
  const reviewRules = [
    [
      "Every released file must have a verified copy.",
      "Released without a verified copy.",
    ],
    ["Every verified file must be released.", "Verified but not released."],
    ["No verified file may be released.", "Verified and released."],
    [
      "Every file must be verified or released, or both.",
      "Neither verified nor released.",
    ],
  ];
  const [reviewRule, breach] = reviewRules[ruleIndex];
  const fee = n * 100,
    cap = fee + 100,
    spend = fee + 50 * m;
  const tasks: MockQuestion[] = [
    option(
      "Reading the brief",
      "On these facts alone, which conclusion belongs in the opening line of your note?",
      effect,
      [
        inverse,
        "The rule makes the proposed action compulsory.",
        "The client can change the rule by acting first.",
      ],
      reason +
        " Apply only the supplied test. Meeting a condition does not compel a client to act.",
      record,
    ),
    option(
      "Evidence quality",
      client +
        " " +
        rule +
        " What should you inspect first to verify the decisive facts?",
      proof,
      [
        "a summary of what the client hoped to achieve",
        "an unsigned draft of the instructions",
        "a billing record for the verification work",
      ],
      "Check " +
        proof +
        " against the condition. The key point to verify is whether the file supports this statement. " +
        facts,
    ),
    calc(r, [
      "Notice cutoff",
      "The response must reach the client by " +
        cut +
        ":00. Review takes " +
        delay +
        " hours and delivery takes another 30 minutes. Work can start only on the hour. What is the latest start hour on the same day, using the 24-hour clock?",
      cut - delay - 1,
      "Count back " +
        delay +
        " hours and another half hour, then round down to the previous whole hour. " +
        cut +
        " − " +
        delay +
        " − 1",
      [cut - delay, cut - 1, cut + delay],
    ]),
    option("Client task", question, key, [a, b, c], working),
    calc(
      r,
      [
        "Disclosure count",
        "The client has " +
          total +
          " records. The figures below include overlaps. How many records are in neither review queue?",
        total - n - m + d,
        "Subtract both queues and restore the shared records once. " +
          total +
          " − " +
          n +
          " − " +
          m +
          " + " +
          d,
        [total - n - m, total - n - m - d, total - n],
      ],
      [
        ["Queue", "Records"],
        ["Needs translation", String(n)],
        ["Needs redaction", String(m)],
        ["In both", String(d)],
      ],
    ),
    option(
      "Change of facts",
      "Assume the client now reports " +
        change +
        ". All unrelated facts stay the same. What follows under the supplied rule?",
      inverse,
      [
        effect,
        "The original evidence must take priority over the hypothetical facts.",
        "The rule has been withdrawn.",
      ],
      "Originally, " +
        reason.charAt(0).toLowerCase() +
        reason.slice(1) +
        " With " +
        change +
        ", the decisive condition changes. " +
        inverse,
      record,
    ),
    calc(
      r,
      [
        "Critical path",
        "A review starts at hour zero. The client can be called only after both checks and a final sign-off. When is the earliest call, in elapsed hours?",
        Math.max(n, m + u) + d,
        "The second check ends at hour " +
          (m + u) +
          ". Add sign-off time to the slower path. max(" +
          n +
          ", " +
          (m + u) +
          ") + " +
          d,
        [n + u + d, Math.min(n, m + u) + d, Math.max(n, m + u)],
      ],
      [
        ["Work", "Start hour", "Hours needed"],
        ["Check instructions", "0", String(n)],
        ["Verify records", String(m), String(u)],
        ["Sign off", "After both", String(d)],
      ],
    ),
    option(
      "Conflicting accounts",
      "The client disputes an entry in " +
        proof +
        ". Your supervisor needs an update before a meeting. Which message best preserves the distinction between fact and instruction?",
      "Identify the disputed entry, explain which conclusion depends on it and request the underlying record.",
      [
        "Replace the record with the client’s account and describe it as confirmed.",
        "Send the earlier conclusion and leave the dispute for the meeting.",
        "Treat the disagreement as proof the client is mistaken.",
      ],
      "The decision depends on evidence that is now contested. Flag the uncertainty before anyone relies on it. " +
        rule,
    ),
    calc(
      r,
      [
        "Fee controls",
        "The client pays the lower of recorded fees and the fee cap. A separate filing cost of £" +
          u * 10 +
          " sits outside that cap. After crediting a £" +
          m * 30 +
          " advance, how many pounds remain due?",
        Math.min(spend, cap) + u * 10 - m * 30,
        "Cap only the fees. Subtract the advance once. " +
          Math.min(spend, cap) +
          " + " +
          u * 10 +
          " − " +
          m * 30,
        [spend + u * 10, cap - m * 30, cap + u * 10],
      ],
      [
        ["Account", "Amount"],
        ["Recorded fees", "£" + spend],
        ["Fee cap", "£" + cap],
      ],
    ),
    option(
      "Necessary condition",
      "The reviewer checks copies of " +
        proof +
        ". The policy says “" +
        reviewRule +
        "” Which file breaches it?",
      breach,
      reviewRules.filter((_, j) => j !== ruleIndex).map((row) => row[1]),
      [
        "Look at released files first. A missing verification on any of them disproves the rule.",
        "Verification is the trigger. A verified copy kept back from release violates the instruction.",
        "The rule prevents the two conditions from holding together. A single file meeting both is enough.",
        "Either condition suffices, so the only breach occurs when both are absent.",
      ][ruleIndex],
    ),
    calc(r, [
      "Sampling risk",
      "Exactly " +
        missing +
        " of " +
        n +
        " archived copies contain an error. Two distinct copies are selected uniformly without replacement. What is the chance of finding at least one error, as a percentage to one decimal place?",
      Number((100 * (1 - (m * (m - 1)) / (n * (n - 1)))).toFixed(1)),
      "There are " +
        m +
        " clean copies. Subtract the probability of drawing two clean copies from one, then round. 100 × (1 − " +
        m +
        "/" +
        n +
        " × " +
        (m - 1) +
        "/" +
        (n - 1) +
        ")",
    ]),
    calc(
      r,
      [
        "Settlement threshold",
        "The client can accept a certain £" +
          fee +
          " now or pursue a disputed recovery. After success, the client pays " +
          m * 5 +
          "% of the award as a fee. A fixed £" +
          u * 10 +
          " applies only if the client pursues recovery, whether it wins or loses. What win probability makes the two options equal, as a percentage to one decimal place?",
        Number(
          ((100 * (fee + u * 10)) / (fee * 2 * (1 - m * 0.05))).toFixed(1),
        ),
        "At break-even, expected receipts before the fixed cost must be £" +
          (fee + u * 10) +
          ". Divide by the after-fee success receipt. 100 × " +
          (fee + u * 10) +
          " ÷ " +
          (fee * (40 - m * 2)) / 20,
      ],
      [
        ["Outcome", "Gross award"],
        ["Win", "£" + fee * 2],
        ["Lose", "£0"],
      ],
    ),
  ];
  return tasks.map((q, i) => {
    const choices = shuffle(q.choices, r);
    return {
      ...q,
      prompt: title + ". " + q.prompt,
      choices,
      answer: choices.indexOf(q.choices[q.answer]),
      technical: [0, 5, 8, 11].includes(i),
      difficulty:
        i < 2 ? "Easy" : i < 8 ? "Medium" : i < 11 ? "Hard" : "Stretch",
    };
  });
}
const firmQuestions: Record<number, string[]> = {
  "104": [
    "What would discourage a first-time founder from contacting us?",
    "How could we reduce that barrier without promising a particular outcome?",
  ],
  "111": [
    "Which aspect of our public profile appeals least to you personally, and why?",
    "How would you distinguish your preference from a problem for the firm?",
  ],
  "118": [
    "Which statement about our culture would you most want to challenge at interview?",
    "What answer or example would change your view?",
  ],
};
export function lawInterview(
  set: number,
  company: string,
  focus?: string,
): MockPrompt[] {
  const {
    title,
    client,
    rule,
    facts,
    reason,
    noise,
    proof,
    change,
    audience,
    experience,
    pass,
  } = brief(set);
  const area = focus || "commercial law",
    firm = company.trim() || "your chosen firm";
  return [
    {
      kind: "Motivation",
      topic: title,
      prompt:
        client +
        " What interests you about handling this kind of work at " +
        firm +
        "? Relate it to " +
        area +
        ".",
      followUp:
        "Which published example from the firm would help you decide whether this team is a good fit?",
      criteria: [
        "Named a specific team or office.",
        "Explained the business problem in this file.",
        "Connected the work to an experience of my own.",
        "Distinguished published evidence from my assumptions.",
      ],
    },
    {
      kind: "Behaviour",
      prompt:
        "Describe a time you " + experience + ". What did you personally do?",
      followUp:
        "What did you learn that would change how you handle " +
        title.toLowerCase() +
        "?",
      criteria: [
        "Explained what was at stake.",
        "Separated my own contribution from the group’s.",
        "Gave a specific result or piece of feedback.",
        "Explained how I would apply the lesson to this file.",
      ],
    },
    {
      kind: "Judgement",
      prompt:
        "You need to check " +
        proof +
        ". A colleague wants to rely on an undated screenshot instead. How would you handle the next ten minutes?",
      followUp:
        "The client is already on the call. What can you safely tell them?",
      criteria: [
        "Explained what the screenshot cannot verify.",
        "Named the original record I would request.",
        "Flagged the timing issue to the supervising lawyer.",
        "Gave the client a realistic update without guessing.",
      ],
    },
    {
      kind: "Technical",
      topic: "Client advice",
      prompt:
        client +
        " " +
        rule +
        " " +
        facts +
        " Explain your conclusion to " +
        audience +
        " in everyday language.",
      followUp: "How would your answer change with " + change + "?",
      criteria: [
        pass
          ? "Confirmed that the stated condition is met."
          : "Identified the unmet condition.",
        reason,
        "Explained why the new fact reverses the result.",
        "Gave a practical next step without overstating the scope of the rule.",
      ],
    },
    firmQuestions[set]
      ? {
          kind: "Firm insight",
          prompt:
            "Imagine you’re speaking to a partner at " +
            firm +
            ". " +
            firmQuestions[set][0] +
            " Use something you have actually seen and suggest one change.",
          followUp: firmQuestions[set][1],
          criteria: [
            "Identified a specific detail I could verify.",
            "Explained who it affects and why.",
            "Suggested a practical change and acknowledged a trade-off.",
            "Described how to check my assumptions.",
          ],
        }
      : {
          kind: "Commercial judgement",
          prompt:
            client +
            " " +
            noise +
            " What would you ask " +
            audience +
            " before recommending how to proceed?",
          followUp:
            "What commercial compromise could you suggest if the other side refuses?",
          criteria: [
            "Asked about the client’s priority and timing.",
            "Separated commercial concerns from the stated permission test.",
            "Compared two practical options and identified a downside.",
            "Explained what would need approval before making a commitment.",
          ],
        },
  ];
}
