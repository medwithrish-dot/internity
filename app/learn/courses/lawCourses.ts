import type { Course } from "./lessons";

const reasoning: Course["practice"] = [
  "Practise legal reasoning",
  "/learn/sectors/law#practice",
];

export const lawCourses: Course[] = [
  {
    id: "law",
    title: "Commercial law and the client brief",
    group: "Law",
    level: "Beginner",
    summary:
      "Help a festival organiser review a ticketing contract, test its promises and brief a supervisor before launch.",
    practice: reasoning,
    steps: [
      {
        title: "Find the promise the client needs",
        idea: "The organiser expects a rush of buyers at noon. It needs help if checkout stops working. Underline the event that triggers each promise, the action promised and the time allowed. A supplier can meet one deadline while the client is still losing sales.",
        worked:
          "Draft 4.1  Acknowledge every outage within 15 minutes of the report.\nDraft 4.2  Send an update every hour after acknowledgement.\n\nNoon report → acknowledgement due by 12.15.\nActual acknowledgement at 12.05 → first update due by 13.05.\nThe draft leaves the time to restore checkout open.",
        question:
          "The client wants customers buying again within 30 minutes of reporting an outage. Which proposed wording most directly addresses that goal?",
        options: [
          "Assign a support engineer within 30 minutes of a report",
          "Restore checkout within 30 minutes of receiving the report",
          "Provide a recovery estimate within 15 minutes of a report",
        ],
        answer: 1,
        why: "Restoring checkout names the outcome and fixes the start of the clock. Staffing and an early estimate both help communication, yet sales can still be blocked after 30 minutes.",
      },
      {
        title: "Apply the exception and the cap",
        idea: "A service credit reduces a bill under the rules in the draft. Here the supplier allows £200 for every complete 10 minutes of unplanned downtime in a month, up to £600. Exclude scheduled maintenance first. Add the eligible minutes across incidents before counting whole blocks.",
        worked:
          "April  38 minutes offline, including 12 scheduled\nEligible time  38 − 12 = 26 minutes\nComplete blocks  2, with 6 minutes left over\nCredit  2 × £200 = £400, within the £600 cap",
        question:
          "In May, two unplanned outages last 19 and 25 minutes. A separate 10 minutes of scheduled work also takes place. What credit applies?",
        options: ["£800", "£1,000", "£600"],
        answer: 2,
        why: "The 44 unplanned minutes contain four complete blocks. Their £800 value falls to £600 under the monthly cap. The scheduled work adds nothing.",
      },
      {
        title: "Write the next action",
        idea: "A short briefing should let a supervisor act without reopening every attachment. Name the source, show how it affects launch and assign a check with a deadline. Keep draft wording, signed terms and what someone recalls from a call separate.",
        worked:
          "Sales call  “Support all weekend.”\nDraft schedule  Support on Saturday only.\nLaunch  Sunday at noon.\n\nBriefing  The draft leaves Sunday uncovered. Ask procurement to obtain a revised schedule by Friday so the team can review cover before launch.",
        question:
          "The supplier replies “Sunday should be fine” with no hours or attachment. Which update best serves the supervisor?",
        options: [
          "Flag the missing hours and request a revised schedule before Friday’s review",
          "Mark Sunday cover as confirmed and chase the schedule after launch",
          "Report that the supplier has declined Sunday cover",
        ],
        answer: 0,
        why: "The reply sounds positive and leaves the scope uncertain. The first update identifies exactly what is outstanding and keeps the decision with the reviewer while there is time to act.",
      },
    ],
  },
  {
    id: "disputes",
    title: "Dispute resolution and conflicting evidence",
    group: "Law",
    level: "Intermediate",
    summary:
      "Investigate a disputed delivery using time stamps, competing accounts and a short evidence request.",
    practice: reasoning,
    steps: [
      {
        title: "Reconstruct the sequence",
        idea: "A gallery says a display arrived late. The team’s case brief measures arrival by the first scan at the gallery gate. Put every record on the same clock and identify the event each one captures. A dispatch scan and a gate scan answer different questions.",
        worked:
          "On this date, local time = UTC + 1 hour.\nVan leaves depot   08.42 UTC → 09.42 local\nGate scan          10.06 local\nUnloading starts   10.14 local\n\nAgainst a 10.00 local gate deadline, the recorded arrival is six minutes late.",
        question:
          "A second van leaves at 08.50 UTC, reaches the gate at 08.58 UTC and unloads at 10.09 local. How does its gate time compare with the same deadline?",
        options: [
          "Nine minutes late",
          "Two minutes early",
          "One hour and two minutes early",
        ],
        answer: 1,
        why: "Add one hour to 08.58 UTC to get 09.58 local. The unloading time matters for a different question. Comparing 08.58 directly with 10.00 would mix clocks.",
      },
      {
        title: "Trace two accounts to their source",
        idea: "Two matching accounts carry less extra weight when one copies the other. For each claim, ask who observed the event, how the record was produced and which part of the claim it can test. Mark any outstanding checks on identity or timing.",
        worked:
          "Driver message  “At the gate at 09.54.”\nDispatch note  “09.54, per driver’s message.”\nGate camera  Image of a van at 09.55, plate obscured.\n\nThe first two entries share one source. The image gives independent timing but leaves the vehicle’s identity open.",
        question:
          "Which new record would best test whether this particular van reached the gate by 10.00?",
        options: [
          "A manager’s summary quoting the dispatch note",
          "A signed list of items loaded at the depot",
          "A gate image with a verified clock and the van’s number plate visible",
        ],
        answer: 2,
        why: "The image links an identified vehicle to the relevant place and time independently of the driver. The summary repeats the original account and the loading list places the goods at the depot.",
      },
      {
        title: "Separate a cost from its cause",
        idea: "The gallery attributes a £900 staffing bill to the delay. For this exercise, the reviewer wants only the extra cost compared with the on-time plan. Compare like periods, trace each amount to a record and flag any competing explanation for the increase.",
        worked:
          "Planned shift  4 staff × 5 hours × £30 = £600\nActual bill    4 staff × 7.5 hours × £30 = £900\nDifference     £300\n\nA longer shift explains the arithmetic. Ask for the shift notes to check why the team stayed.",
        question:
          "The shift notes attribute one extra hour per person to a separate lighting rehearsal and the other 1.5 hours to the delay. What amount do the notes link to the delay?",
        options: ["£180", "£300", "£720"],
        answer: 0,
        why: "Four people each worked 1.5 hours at £30 for the delay, giving £180. The remaining £120 of extra time relates to lighting. This estimates one item for review and leaves any entitlement unresolved.",
      },
    ],
  },
  {
    id: "corporate-law",
    title: "Corporate law and a company purchase",
    group: "Law",
    level: "Intermediate",
    summary:
      "Review a fictional acquisition from the share register through a customer consent check to the completion meeting.",
    practice: reasoning,
    steps: [
      {
        title: "Follow the shares",
        idea: "A buyer wants a stake in Elm Studio. Its share register lists 1,000 identical voting shares. When an existing holder sells shares to the buyer, the total stays fixed. When the studio creates new shares, include those in the total before calculating the buyer’s percentage.",
        worked:
          "Buyer starts with no shares.\nTransfer of 250 existing shares → 250 ÷ 1,000 = 25%.\nIssue of 250 new shares instead → 250 ÷ 1,250 = 20%.\n\nCheck whether the money goes to a selling holder or to the studio.",
        question:
          "The buyer takes 400 existing shares, then Elm issues it another 200. Nobody else receives shares. What percentage does the buyer now hold?",
        options: ["60%", "33.3%", "50%"],
        answer: 2,
        why: "The buyer holds 400 + 200 = 600 shares. Only the issue increases the total to 1,200. Dividing 600 by the old total would overstate the stake.",
      },
      {
        title: "Read a customer consent clause",
        idea: "Due diligence means checking the records behind a deal. A major customer’s contract in this file says its written consent is needed before any buyer first holds more than half the voting shares. Record the exact threshold, the planned transaction and the evidence still needed.",
        worked:
          "Proposed holding  600 of 1,200 = 50%.\nClause  “More than half” means strictly above 50%.\n\nExactly 600 shares leaves the condition untriggered. A further transfer of one existing share takes the holding above half.",
        question:
          "Before the purchase the plan changes to 610 of 1,200 voting shares. A call note says the customer is happy. What belongs on the deal checklist under this clause?",
        options: [
          "Confirm written customer consent before the transfer",
          "Close the item because the call note records support",
          "Wait until the buyer reaches two thirds of the shares",
        ],
        answer: 0,
        why: "610 exceeds half of 1,200. The file calls for the customer’s written consent before crossing the threshold. A team member’s record of a conversation leaves that document outstanding.",
      },
      {
        title: "Run the completion checklist",
        idea: "Completion is the point at which the agreed transfer takes place in this exercise. The team can mark the file ready only when all required items are verified. Tie every item to a file version and an owner so a last-minute change gets checked.",
        worked:
          "Required for the revised deal\n1  Customer consent for 610 shares   verified\n2  Signed transfer for 610 shares    draft only\n3  Funds receipt for agreed price    verified\n\nStatus  Hold for the signed transfer. The seller’s team owns this item.",
        question:
          "The seller sends a signed transfer for 600 shares. The agreed purchase still covers 610. What update should go to the supervisor?",
        options: [
          "Three documents received, mark ready",
          "Flag the ten-share mismatch and request a signed transfer for the agreed number",
          "Change the checklist to 600 because that version is signed",
        ],
        answer: 1,
        why: "A signature addresses only one check. The quantity must also match the deal. Explaining the discrepancy gives the supervisor a precise reason to keep the item open.",
      },
    ],
  },
  {
    id: "public-law",
    title: "Public law and a council decision",
    group: "Law",
    level: "Beginner",
    summary:
      "Test a fictional library consultation against its published rules and prepare a recommendation that explains who might lose out.",
    practice: reasoning,
    steps: [
      {
        title: "Audit the consultation record",
        idea: "A council is choosing evening opening hours. For this exercise it promised 14 full calendar days for replies after publication, with paper and online responses accepted throughout. Make a separate check for every promise. Count the day after publication as day one.",
        worked:
          "Published  3 May\nDay one    4 May\nDay 14     17 May\n\nOnline replies open through 17 May meet the timing rule. Paper replies ending on 15 May leave two required days uncovered.",
        question:
          "A second branch publishes on 10 June. Online replies run through 24 June and paper replies through 23 June. What should the reviewer flag?",
        options: [
          "Paper replies close one day early",
          "Both routes satisfy the full period",
          "Both routes need to stay open through 25 June",
        ],
        answer: 0,
        why: "11 June is day one and 24 June is day 14. Online replies cover that day. The paper route ends after only 13 full days, so the record falls short of the stated promise.",
      },
      {
        title: "Check whose views are visible",
        idea: "A consultation can reveal concerns even when the replies represent only part of a community. Keep the number of responses separate from the number of eligible people. Look at participation within groups before attributing a view to all users.",
        worked:
          "Daytime users   90 replies from 300 users = 30%\nEvening users   10 replies from 200 users = 5%\n\nEvening users make up 40% of users but only 10% of replies. A headline percentage alone may hide their concerns.",
        question:
          "Of the 100 replies, 72 favour an earlier closing time. What can the report establish from those figures alone?",
        options: [
          "72% of all 500 users favour earlier closing",
          "Most evening users oppose earlier closing",
          "72% of respondents favour earlier closing",
        ],
        answer: 2,
        why: "The denominator for the 72 votes is the 100 replies. The views of 400 people are missing, and the totals do not break down the votes by user group.",
      },
      {
        title: "Give reasons against the criteria",
        idea: "The panel sets two rules for this exercise. First retain at least two late evenings per week. Then choose the lowest annual cost among eligible options. A useful recommendation shows the rejected alternative, records any uncertainty and identifies what could change the choice.",
        worked:
          "A   1 late evening    £34,000\nB   2 late evenings   £38,000\nC   3 late evenings   £40,000\n\nA misses the minimum. Recommend B over C on cost. Record that users of the third evening could lose access.",
        question:
          "A confirmed staffing charge adds £3,000 a year to B alone. Which recommendation follows the same rules?",
        options: [
          "A, because it has the lowest overall cost",
          "C, because it meets the minimum and costs £1,000 less than B",
          "B, because it was the original recommendation",
        ],
        answer: 1,
        why: "B now costs £41,000 and C still costs £40,000. Both meet the minimum. Updating the comparison explains the change and keeps the decision tied to the published criteria.",
      },
    ],
  },
];
