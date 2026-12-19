import { shuffle, type Question } from "./types.ts";

type Reading = [
  slug: string,
  level: number,
  passage: string,
  supported: [string, string],
  contradicted: [string, string],
  unknown: [string, string],
];
const readings: Reading[] = [
  [
    "shadow",
    1,
    "The Manchester office offered job shadowing on Monday and Thursday. Each student attended on one day only. Monday attendees observed exactly one of sales or engineering. Thursday attendees observed engineering only. Both departments hosted at least one student that week.",
    [
      "Someone who attended on Monday observed sales.",
      "Sales hosted someone, and Monday was its only available day.",
    ],
    [
      "A Thursday visitor observed the sales department.",
      "Everyone attending on Thursday observed engineering only.",
    ],
    [
      "Engineering hosted more students than sales.",
      "Offering engineering on two days tells us nothing about the numbers who chose it.",
    ],
  ],
  [
    "refund",
    2,
    "A travel fund reimburses the lower of the receipt value and £45 for a completed visit. The team paid all 12 eligible claims under this rule. Four receipts exceeded the cap. The other eight ranged from £18 to £42.",
    [
      "Exactly four payments were £45 each.",
      "Four receipts were above the cap. Every other receipt was below it.",
    ],
    [
      "Everyone received the amount shown on their receipt.",
      "The four amounts over £45 were capped.",
    ],
    [
      "The travel fund spent more than £450 on the 12 claims.",
      "The four capped payments total £180. The remaining eight could sum to either side of £270, even with one £18 and one £42 claim.",
    ],
  ],
  [
    "pitch",
    1,
    "A student consultancy shortlisted three proposals from each of four faculties. Each proposal came from one faculty. The panel selected six of the shortlisted proposals for funding. Every faculty received funding for at least one proposal.",
    [
      "At least one faculty secured funding for two or more proposals.",
      "Six funded proposals across four faculties force at least one faculty to have a second success.",
    ],
    [
      "Three faculties each had two proposals funded.",
      "That would account for all six, leaving the fourth faculty without funding.",
    ],
    [
      "One faculty secured funding for all three of its shortlisted proposals.",
      "The distribution could be 3, 1, 1, 1 or 2, 2, 1, 1.",
    ],
  ],
  [
    "trial",
    2,
    "A retailer tested two checkout pages. Returning customers saw page A and first-time customers saw page B. The pages recorded the same number of completed orders, although page B had twice as many visits. Each visit could produce at most one order. Both pages generated sales.",
    [
      "The order rate per visit on page A was twice that on page B.",
      "The same positive numerator divided by half as many visits gives twice the rate.",
    ],
    [
      "Page B generated more completed orders than page A.",
      "The order counts were equal, even though visits differed.",
    ],
    [
      "Returning customers would order less often if shown page B.",
      "The groups differ in customer history. Neither group was observed using both pages.",
    ],
  ],
  [
    "rota",
    1,
    "Each of the eight interns joined exactly two of three workshops. All eight attended research. Five attended writing. The rest of the scheduled places were for presentation skills. No one could attend a workshop twice.",
    [
      "Three interns attended presentation skills.",
      "After research each intern has one place left. Five use it for writing, leaving three.",
    ],
    [
      "An intern attended both writing and presentation skills.",
      "Research used one of each person’s two workshops.",
    ],
    [
      "Research was the first workshop on the timetable.",
      "The attendance rules give no chronological order.",
    ],
  ],
  [
    "archive",
    0,
    "The archive now accepts project reports in English or Welsh. Before June it accepted reports in English only. A Welsh summary has always been optional for English reports. During June the archive received ten English reports with Welsh summaries.",
    [
      "At least ten Welsh summaries arrived in June.",
      "Each of the ten specified reports included a Welsh summary.",
    ],
    [
      "English reports submitted before June had to include a Welsh summary.",
      "Those summaries have always been optional.",
    ],
    [
      "At least one full report in Welsh arrived in June.",
      "Permission to submit in Welsh and the receipt of summaries establish no full Welsh submission.",
    ],
  ],
  [
    "accelerator",
    2,
    "An accelerator accepted 24 founders. Eighteen requested a mentor and fifteen requested desk space. Each founder could request either benefit, both or neither. Every request for a mentor was granted. Desk space decisions are pending.",
    [
      "At least nine founders who requested desk space were granted a mentor.",
      "The two lists contain 33 entries across 24 founders, so at least nine overlap. All mentor requests succeeded.",
    ],
    [
      "Seven accepted founders requested neither benefit.",
      "At least 18 requested a mentor, leaving at most six outside both lists.",
    ],
    [
      "Every founder who requested a desk also requested a mentor.",
      "The overlap could be as small as nine or as large as fifteen.",
    ],
  ],
  [
    "literacy",
    1,
    "A local charity runs budgeting classes. Its published completion rate counts only learners who attend the first class. Anyone attending at least four of the five classes completes the course. Of 100 people registered in October, 80 attended the first class and 60 of those finished.",
    [
      "The published October completion rate was 75%.",
      "The published denominator is 80 first-class attendees. Of these 60 completed.",
    ],
    [
      "Exactly 40 of the people at October’s first class failed to finish.",
      "Of the 80 present, 60 finished. That leaves 20.",
    ],
    [
      "Exactly 60 registered learners met the completion rule in October.",
      "Someone absent from class one could still attend the remaining four and finish.",
    ],
  ],
  [
    "backup",
    1,
    "On a normal day, the analytics team refreshes its dashboard at 09:00 using orders recorded by midnight. A system outage prevented Tuesday’s refresh. At noon on Tuesday the dashboard had continuously shown the result of Monday’s scheduled refresh. Orders continued to arrive throughout Monday.",
    [
      "At noon on Tuesday the dashboard excluded orders placed on Monday afternoon.",
      "The Monday morning refresh predates those orders and was still displayed.",
    ],
    [
      "The team published fresh dashboard figures on Tuesday morning.",
      "Tuesday’s refresh failed and Monday’s figures remained on display at noon.",
    ],
    [
      "The outage also prevented customers placing orders on Tuesday.",
      "The passage describes the dashboard and gives no Tuesday ordering information.",
    ],
  ],
  [
    "loan",
    2,
    "A studio lent 20 cameras to students, one per borrower. Fourteen borrowers returned theirs by Friday. Of the six still on loan, three had approved extensions to Monday. The others were due on Friday. A late notice is issued on Saturday only for cameras overdue at Friday close.",
    [
      "Three cameras were overdue when the studio closed on Friday.",
      "Six were outstanding and only three of those had extensions.",
    ],
    [
      "Every camera still on loan at Friday close qualified for a late notice.",
      "The three extensions were valid until Monday.",
    ],
    [
      "All borrowers with extensions returned their cameras on Monday.",
      "The new deadline supplies no evidence about actual returns.",
    ],
  ],
];
const options = ["Supported", "Contradicted", "Cannot tell"];
export const readingCases: Question[] = readings.flatMap(
  ([slug, level, context, ...pairs], i) =>
    shuffle(
      pairs.map(([text, why], j) => ({
        id: "reading-" + slug + "-" + ((j + i) % 3),
        cat: 2,
        skill: "Drawing conclusions",
        level,
        text,
        context,
        why,
        key: options[j],
        choices: shuffle(options, 731 + (i * 3 + j) * 1811),
        hint: "Try to make the statement false without changing the passage. Then check whether it could be true.",
      })),
      (i + 2) * 35471,
    ),
);
