export type Field = "Finance" | "Law" | "Engineering";
type Pair = [strong: string, weak: string];
type Entry = {
  title: string;
  date: string;
  subtitle: string;
  location: string;
  lines: Pair[];
};
type Student = {
  name: string;
  target: string;
  city: string;
  email: string;
  course: string;
  dates: string;
  college: string;
  grades: string;
  academic: Pair;
  projects: Entry[];
  work: Entry[];
  skills: Pair[];
  strong: [benefit: string, limit: string, next: string];
  weak: [benefit: string, limit: string, next: string];
};

export const students: Record<Field, Student> = {
  Finance: {
    name: "Amira Cole",
    target: "Investment banking spring week",
    city: "Leeds",
    email: "amira.cole@example.com",
    course: "BSc Economics and Finance",
    dates: "Sep 2026 – Jun 2029 (expected)",
    college: "Eastfold Sixth Form",
    grades: "A levels · Mathematics A*, Economics A, History A",
    academic: [
      "Scored 78% on a financial reporting assignment reconciling a retailer’s earnings to cash flow.",
      "Doing well on a very challenging course with a lot of finance content.",
    ],
    projects: [
      {
        title: "Student investment pitch",
        date: "Nov 2026",
        subtitle: "Valuation lead · Team of four",
        location: "Leeds, UK",
        lines: [
          [
            "Compared three packaging businesses in Excel. Excluded a property disposal from earnings before calculating trading multiples.",
            "Worked on an exciting stock pitch with a really talented group.",
          ],
          [
            "Applied a 7–9× range to £4m of adjusted EBITDA and subtracted £9m of net debt to estimate equity value of £19m–£27m.",
            "Used Excel, EBITDA, valuation and lots of other investment banking techniques.",
          ],
          [
            "Challenged the team’s £30m bid in the final presentation. It needed about £0.9m of additional annual earnings at 8×.",
            "Delivered an excellent presentation and demonstrated strong commercial awareness.",
          ],
        ],
      },
      {
        title: "Campus food stall",
        date: "Oct 2026",
        subtitle: "Enterprise challenge · Treasurer",
        location: "Leeds, UK",
        lines: [
          [
            "Built a break-even model with a £120 pitch fee and £2 contribution per lunch. Used a 60-lunch threshold to set a minimum preorder target.",
            "I was in charge of the numbers and made sure everything was commercially viable.",
          ],
          [
            "Reconciled 84 sales to card receipts and reported £48 after the pitch fee to the society committee.",
            "Helped the team make a profit.",
          ],
        ],
      },
    ],
    work: [
      {
        title: "Abbey Road Cinema",
        date: "Jul 2025 – Present",
        subtitle: "Weekend box office assistant",
        location: "Leeds, UK",
        lines: [
          [
            "Matched ticket refunds to the till report at closing. Traced a £64 discrepancy to a duplicate refund and flagged it before sign-off.",
            "Worked at the till and dealt with money and customers.",
          ],
          [
            "Wrote a three-step handover for group bookings after two parties were assigned the same seats.",
            "Responsible for improving efficiency across the business.",
          ],
        ],
      },
      {
        title: "Sixth form economics club",
        date: "Sep 2025 – May 2026",
        subtitle: "Discussion organiser",
        location: "Leeds, UK",
        lines: [
          [
            "Ran six lunchtime debates. Asked speakers to defend a forecast with one figure and explain what would change their view.",
            "Organised lots of meetings and gained leadership skills.",
          ],
        ],
      },
    ],
    skills: [
      [
        "Excel · Built a two-variable sensitivity table for bid price and operating margin.",
        "Excel · Expert in all Microsoft applications.",
      ],
      [
        "Interests · Five-a-side goalkeeper and collector of local cinema programmes.",
        "Interests · Finance, films, sports.",
      ],
    ],
    strong: [
      "The valuation is easy to check. A reader can follow the peer adjustment, the move from enterprise to equity value and the challenge to the bid.",
      "The pitch uses a multiple range without explaining why these businesses deserved similar multiples.",
      "If you compared growth or margins, name that comparison. Be ready to show how one turn of the multiple changes the bid.",
    ],
    weak: [
      "The pitch, stall and till work give Amira three credible places to find evidence.",
      "The jargon hides the decision. “Expert” gives an interviewer an invitation to test skills the CV never demonstrates.",
      "Replace the technology list with the valuation range and the bid it changed. Keep the till example to show how you check numbers.",
    ],
  },
  Law: {
    name: "Daniel Reyes",
    target: "Commercial law vacation scheme",
    city: "Bristol",
    email: "daniel.reyes@example.com",
    course: "LLB Law",
    dates: "Sep 2025 – Jun 2028 (expected)",
    college: "Oakwell College",
    grades: "A levels · English Literature A*, History A, Spanish A",
    academic: [
      "First year 67% overall. Awarded 72% for a contract problem on conflicting delivery terms.",
      "Studied lots of different law modules and got good grades.",
    ],
    projects: [
      {
        title: "Commercial negotiation competition",
        date: "Nov 2026",
        subtitle: "Buyer’s representative · Finalist",
        location: "Bristol, UK",
        lines: [
          [
            "Reviewed two draft supply agreements for a fictional bakery. Identified a conflict between the delivery schedule and the period for reporting damaged goods.",
            "Read contracts and negotiated a complex deal for a client.",
          ],
          [
            "Asked the operations lead when staff could inspect deliveries. Proposed a next-business-day deadline so weekend deliveries could be checked on Monday.",
            "Used good people skills and ensured that the client got the best possible outcome.",
          ],
          [
            "Recorded the agreed inspection window and flagged the unresolved replacement cost for the next negotiator.",
            "Performed well under intense pressure.",
          ],
        ],
      },
      {
        title: "Student advice clinic",
        date: "Sep 2026 – Present",
        subtitle: "Intake volunteer · Supervised by a solicitor",
        location: "Bristol, UK",
        lines: [
          [
            "Prepared chronologies for four enquiries. Kept dates supported by correspondence separate from events recalled in interviews.",
            "Handled a variety of legal matters independently.",
          ],
          [
            "Rewrote a document request in everyday language and checked the wording with my supervisor before it went out.",
            "Communicated effectively using excellent legal terminology.",
          ],
        ],
      },
    ],
    work: [
      {
        title: "Crescent Theatre",
        date: "Jun 2025 – Present",
        subtitle: "Front of house assistant",
        location: "Bristol, UK",
        lines: [
          [
            "Resolved a double booking by checking both receipts, summarising two seating options and confirming the customers’ choice in writing.",
            "Responsibilities included helping members of the public.",
          ],
          [
            "Prepared a shift note for the duty manager separating the refund request from the access issue that still needed a response.",
            "Worked hard and handled complaints in a professional manner.",
          ],
        ],
      },
      {
        title: "Campus review",
        date: "Oct 2025 – May 2026",
        subtitle: "Student editor",
        location: "Bristol, UK",
        lines: [
          [
            "Checked quotations against the original interviews and corrected two misattributions before publication.",
            "Edited articles and showed great attention to detail.",
          ],
        ],
      },
    ],
    skills: [
      [
        "Languages · Conversational Spanish. Hosted a weekly language exchange last term.",
        "Languages · Spanish.",
      ],
      [
        "Interests · Writing short theatre reviews and organising a monthly play reading.",
        "Interests · Law, politics and reading.",
      ],
    ],
    strong: [
      "The negotiation links wording to a practical problem for the bakery. The clinic entry shows where Daniel checked the evidence and sought supervision.",
      "“Finalist” gives the team result. It still leaves room for a clearer account of how Daniel handled resistance from the other side.",
      "If the supplier challenged the deadline, explain the trade-off that secured agreement. Keep the facts anonymous and describe your own remit.",
    ],
    weak: [
      "There is material here for a commercial example and a separate story about a dissatisfied customer.",
      "Describing a simulation as client work and supervised intake as independent casework overstates responsibility. Legal jargon tells the reader little about clarity.",
      "Label the simulation and the supervision. Show which clause clashed with the weekend rota and how you explained it.",
    ],
  },
  Engineering: {
    name: "Priya Ellis",
    target: "Mechanical engineering placement",
    city: "Sheffield",
    email: "priya.ellis@example.com",
    course: "MEng Mechanical Engineering",
    dates: "Sep 2025 – Jun 2030 (expected)",
    college: "Hillbank Sixth Form",
    grades: "A levels · Mathematics A*, Physics A, Design Technology A",
    academic: [
      "First year 71% overall. Scored 76% in mechanics and 73% in design and manufacture.",
      "Studied many technical subjects with practical classes.",
    ],
    projects: [
      {
        title: "Camera mount redesign",
        date: "Nov 2026",
        subtitle: "Test lead · Four-person design team",
        location: "Sheffield, UK",
        lines: [
          [
            "Set up a dial gauge to measure tip deflection under a 20 N load. The original bracket averaged 3.2 mm against a 2.0 mm limit.",
            "Made a bracket in a team project and used a lot of engineering theory.",
          ],
          [
            "Modelled a folded rib in CAD and asked the workshop technician to review tool clearance before manufacture.",
            "Used CAD to optimise our solution and make it much more efficient.",
          ],
          [
            "Repeated the load test five times per design with the same fixture. Mean deflection fell to 1.8 mm with a 12 g mass increase.",
            "Tested the final design thoroughly and achieved amazing results.",
          ],
        ],
      },
      {
        title: "Student rover build",
        date: "Feb – May 2026",
        subtitle: "Drivetrain team member",
        location: "Sheffield, UK",
        lines: [
          [
            "Traced intermittent belt slip to pulley misalignment using a straightedge. Added a locating shoulder to the spacer drawing.",
            "Supported a team building a high-tech rover from scratch.",
          ],
          [
            "Logged ten ramp runs after assembly with no slip, compared with three slips in the previous ten runs on the same ramp.",
            "Solved all the drivetrain problems and ensured perfect reliability.",
          ],
        ],
      },
    ],
    work: [
      {
        title: "Riverside Cycle Co-op",
        date: "Jul 2025 – Present",
        subtitle: "Weekend workshop assistant",
        location: "Sheffield, UK",
        lines: [
          [
            "Sorted returned parts by fault code. Flagged repeated wear on one batch of hubs for the lead mechanic to inspect.",
            "Helped repair bikes, managed inventory and did various other tasks.",
          ],
          [
            "Created a labelled tray for each repair so the next shift could match removed components to the correct job sheet.",
            "Worked successfully in a fast-paced environment.",
          ],
        ],
      },
      {
        title: "School design club",
        date: "Sep 2024 – May 2025",
        subtitle: "Peer mentor",
        location: "Sheffield, UK",
        lines: [
          [
            "Helped six pupils read dimensioned drawings by asking them to sketch the same part from two views.",
            "Volunteered at school and developed communication skills.",
          ],
        ],
      },
    ],
    skills: [
      [
        "Tools · SolidWorks part drawings, digital callipers and dial gauge measurements.",
        "Skills · CAD, machining, engineering, innovation.",
      ],
      [
        "Interests · Restoring steel touring bikes and drawing local bridges.",
        "Interests · Technology and sport.",
      ],
    ],
    strong: [
      "The mount entry gives a limit, a change and a repeatable check. The 12 g cost shows the compromise. The rover result stays within what ten runs can show.",
      "A mean of 1.8 mm does not tell us whether every test stayed under 2.0 mm.",
      "If your lab notes have the range, report it. State the maximum observed deflection before claiming every run met the requirement.",
    ],
    weak: [
      "The bracket and rover are useful starting points. Each gives Priya a specific object to discuss.",
      "“Optimise” leaves the constraint unexplained. Ten clean runs cannot establish perfect reliability, and team results obscure Priya’s role.",
      "Name the measurement you owned, give its units and compare the two versions under the same load. Mention the extra mass.",
    ],
  },
};
