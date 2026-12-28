export type Specialism = {
  id: string;
  name: string;
  peer: string;
  role: "law" | "engineering";
  firms: string[];
  focus: string;
  purpose: string;
  routine: string;
  maths: string;
  fit: string;
  project: string;
  example: string;
  story: string;
  question: string;
  solution: string;
  errors: [string, string];
};
export const specialisms: Specialism[] = [
  {
    id: "banking-law",
    name: "Banking & finance law",
    peer: "corporate-law",
    role: "law",
    firms: ["Milbank", "Latham & Watkins", "Clifford Chance"],
    focus: "loan terms and covenant headroom",
    purpose:
      "Help a borrower and lenders agree when money can move and what happens if performance slips.",
    routine:
      "Compare a term sheet with the draft facility, flag changed definitions and maintain a list of documents needed to draw funds.",
    maths:
      "Track debt divided by earnings in a spreadsheet. The definition of earnings drives the result.",
    fit: "Detailed negotiation suits a precise reader. Several parties may change drafts just before signing.",
    project: "Build a lending checklist and test two earnings definitions.",
    example:
      "Modelled a mock loan covenant in three trading scenarios and flagged the earnings adjustment that erased the borrower’s headroom.",
    story:
      "Tell me about a time a team relied on a number you questioned. What did you do and what changed?",
    question:
      "A borrower counts a one-off gain as earnings. Which wording would you check?",
    solution:
      "Check whether the agreed definition permits that adjustment and show the ratio both ways.",
    errors: [
      "Accept the figure in the pitch deck",
      "Treat every gain as recurring",
    ],
  },
  {
    id: "private-equity-law",
    name: "Private equity law",
    peer: "corporate-law",
    role: "law",
    firms: ["Kirkland & Ellis", "Weil", "Paul Weiss"],
    focus: "buyouts and closing cash flows",
    purpose:
      "Coordinate a sponsor buying a business with a mix of fund capital and borrowing.",
    routine:
      "Review the ownership chart, compare management rollover terms and check that every payment on the closing schedule has a source.",
    maths:
      "Reconcile cash sources and uses. A rollover means the seller keeps part of the investment instead of taking cash.",
    fit: "You see a whole deal come together. Changes to funding can force several rounds of checks.",
    project:
      "Reconcile a small buyout and draw the ownership chart before and after closing.",
    example:
      "Built a mock acquisition funds statement and caught a seller rollover counted in both cash paid and shares issued.",
    story:
      "Tell me about a time you reconciled competing versions of a plan. What did you do and what changed?",
    question:
      "The closing schedule shows the full price as cash despite a rollover. What would you investigate?",
    solution:
      "Match the payment schedule against the signed consideration split and trace each non-cash entry.",
    errors: [
      "Add the rollover to the cash total",
      "Ignore the schedule until after closing",
    ],
  },
  {
    id: "competition-law",
    name: "Competition & antitrust",
    peer: "corporate-law",
    role: "law",
    firms: ["Freshfields", "Cleary Gottlieb", "Linklaters"],
    focus: "market definition and merger evidence",
    purpose:
      "Investigate whether a transaction could limit customers’ alternatives.",
    routine:
      "Sort customer responses, test which products buyers actually switch between and link each claim in a briefing to a source.",
    maths:
      "Compare market shares under two definitions. A share alone cannot tell you how a market behaves.",
    fit: "Good for economics and evidence. The most persuasive market definition can be contested.",
    project:
      "Compare two fictional suppliers under local and national market definitions.",
    example:
      "Mapped five substitute products for a student merger case and showed how excluding imports changed estimated market shares.",
    story:
      "Tell me about a time new evidence changed how you grouped people or products. What did you do and what changed?",
    question:
      "A seller calls all national suppliers rivals. What evidence would test this?",
    solution:
      "Check actual switching, transport costs and customer accounts of which alternatives were feasible.",
    errors: [
      "Count firms in the country",
      "Treat similar brand names as substitutes",
    ],
  },
  {
    id: "ip-law",
    name: "Intellectual property",
    peer: "law",
    role: "law",
    firms: ["Bird & Bird", "Cooley", "Hogan Lovells"],
    focus: "licensing and ownership evidence",
    purpose:
      "Help clients work out which rights they control and what permission a launch needs.",
    routine:
      "Trace creator agreements, compare territory and use restrictions, and note what still needs sign-off.",
    maths:
      "Model licence minimums and running royalties. Check what sales the definition covers.",
    fit: "Creative products meet close reading. Rights can be split across several owners.",
    project:
      "Make a rights register for a fictional podcast with music, artwork and guest audio.",
    example:
      "Audited a student podcast plan and separated permission for an episode from permission to use the same artwork in adverts.",
    story:
      "Tell me about a time you checked permission before reusing someone’s work. What did you do and what changed?",
    question:
      "A brand wants to reuse a licensed illustration in paid adverts. What comes first?",
    solution:
      "Check the permitted uses, channels and dates against the proposed campaign before approving reuse.",
    errors: [
      "Assume payment covers every channel",
      "Use the invoice date as the licence term",
    ],
  },
  {
    id: "employment-law",
    name: "Employment law",
    peer: "disputes",
    role: "law",
    firms: ["Baker McKenzie", "CMS", "Mills & Reeve"],
    focus: "workplace evidence and fair processes",
    purpose:
      "Help a team understand a workplace issue from records, policies and individual accounts.",
    routine:
      "Build a chronology from correspondence, separate reported events from verified facts and prepare neutral questions for a meeting.",
    maths:
      "Compare pro-rated benefits and headcounts, using the correct reference period.",
    fit: "Sensitive problems reward careful listening. Accounts can conflict and deadlines can be short.",
    project:
      "Anonymise a fictional rota dispute and prepare a timeline with unresolved facts.",
    example:
      "Reviewed a simulated shift dispute, reconciled two versions of a rota and drafted four neutral questions for the team lead.",
    story:
      "Tell me about a time you resolved a disagreement by listening to both sides. What did you do and what changed?",
    question:
      "Two colleagues disagree about when a rota changed. What should your note distinguish?",
    solution:
      "Separate the time a change was saved, the time it was sent and the time each person saw it.",
    errors: [
      "Prefer the more senior person’s account",
      "Assume everyone read the first email",
    ],
  },
  {
    id: "property-law",
    name: "Real estate law",
    peer: "law",
    role: "law",
    firms: ["CMS", "Addleshaw Goddard", "HSF Kramer"],
    focus: "leases and property costs",
    purpose:
      "Help occupiers or owners understand what a building commitment will cost and restrict.",
    routine:
      "Compare lease drafts with agreed terms, mark key dates and chase missing survey information.",
    maths:
      "Build a rent schedule with incentives, separate service charges and compare equivalent periods.",
    fit: "Tangible assets make the work concrete. Small date changes can alter years of payments.",
    project:
      "Compare two fictional shop leases over a shared period with a break-date calendar.",
    example:
      "Reconciled two mock retail leases over three years and identified a service charge that reversed the ranking on rent alone.",
    story:
      "Tell me about a time a hidden cost changed your recommendation. What did you do and what changed?",
    question:
      "The agent quotes a rent-free period. What might the tenant still have to pay?",
    solution:
      "Check whether the incentive covers rent alone and list any separate charges and their due dates.",
    errors: [
      "Subtract the incentive from every outgoing",
      "Compare advertised annual rents alone",
    ],
  },
  {
    id: "privacy-law",
    name: "Technology & data privacy",
    peer: "ip-law",
    role: "law",
    firms: ["Cooley", "Morrison Foerster", "Bird & Bird"],
    focus: "data mapping and supplier contracts",
    purpose:
      "Help a product team explain what customer information a service uses and where it goes.",
    routine:
      "Trace a sign-up flow, compare supplier descriptions with contract schedules and identify unanswered questions.",
    maths:
      "Use flow diagrams and sample checks. Distinguish records, unique users and copies.",
    fit: "Good if you enjoy working with developers. A small product change can invalidate the map.",
    project:
      "Map a fictional ticketing app from sign-up to account closure with no real user data.",
    example:
      "Mapped five data flows for a prototype booking form and removed an unnecessary date-of-birth field from the design.",
    story:
      "Tell me about a time you challenged a request for unnecessary information. What did you do and what changed?",
    question:
      "A supplier says it deletes records on request. What would you clarify?",
    solution:
      "Trace active copies, backups and subcontractors and ask how completion is evidenced for each.",
    errors: [
      "Rely on a screenshot of one empty folder",
      "Assume backups follow the same schedule",
    ],
  },
  {
    id: "restructuring-law",
    name: "Restructuring & insolvency",
    peer: "banking-law",
    role: "law",
    firms: ["Weil", "Kirkland & Ellis", "Milbank"],
    focus: "liquidity and creditor scenarios",
    purpose:
      "Compare refinancing, a sale and a negotiated delay for a company facing a cash shortfall.",
    routine:
      "Update a short cash forecast, reconcile creditor claims and summarise what each group needs before agreeing a change.",
    maths:
      "Model a hypothetical payment sequence and compare recovery rates. Use only the priority assumptions in the brief.",
    fit: "Fast decisions and competing interests make this engaging but pressured.",
    project:
      "Prepare a fictional weekly cash forecast with a delayed customer receipt.",
    example:
      "Compared two recovery scenarios for a fictional retailer and identified the week a delayed receipt exhausted cash reserves.",
    story:
      "Tell me about a time you had to choose between two imperfect options. What did you do and what changed?",
    question:
      "A forecast depends on one overdue invoice. How do you brief the team?",
    solution:
      "Show collection and delay scenarios, the first cash shortfall and the person who can confirm timing.",
    errors: [
      "Treat the invoice as cash already held",
      "Average all payments across the year",
    ],
  },
  {
    id: "arbitration",
    name: "International arbitration",
    peer: "disputes",
    role: "law",
    firms: ["Debevoise & Plimpton", "White & Case", "Freshfields"],
    focus: "cross-border evidence and hearing plans",
    purpose: "Prepare the record for a dispute heard by a private tribunal.",
    routine:
      "Link submissions to exhibits, reconcile time zones for witnesses and brief a supervisor on gaps in the chronology.",
    maths:
      "Normalise currencies and dates before comparing loss estimates. Keep the source of every conversion.",
    fit: "International teams reward organisation. Document review can be repetitive and hearings intensive.",
    project:
      "Make an exhibit index for a fictional delivery dispute with two competing timelines.",
    example:
      "Indexed 20 mock exhibits by date and issue for a student hearing and isolated two inconsistent delivery records.",
    story:
      "Tell me about a time you made a complex timeline clear to someone else. What did you do and what changed?",
    question:
      "An email appears to precede the event it reports. What should you verify?",
    solution:
      "Compare original timestamps, time zones and forwarded headers before drawing any inference.",
    errors: [
      "Discard the email immediately",
      "Sort by the displayed hour alone",
    ],
  },
  {
    id: "nuclear",
    name: "Nuclear engineering",
    peer: "systems",
    role: "engineering",
    firms: [
      "Sellafield Ltd",
      "AtkinsRéalis",
      "EDF",
      "Nuclear Graduates",
      "UK National Nuclear Laboratory",
    ],
    focus: "evidence traceability and independent review",
    purpose:
      "Help a regulated project demonstrate that each agreed requirement has current evidence and a named reviewer.",
    routine:
      "Reconcile revision numbers, log exceptions and explain to an assurance lead which decisions remain open.",
    maths:
      "Use a requirements matrix, dependency charts and coverage rates. A percentage can hide one important gap.",
    fit: "Good for systematic thinkers who welcome challenge. Formal reviews make changes slower.",
    project:
      "Build a revision register for a fictional research building and identify which documents need another review.",
    example:
      "Traced 30 requirements to drawing revisions in a university building case and flagged six outdated references for review.",
    story:
      "Tell me about a time you held back a conclusion because the evidence was out of date. What did you do and what changed?",
    question:
      "An assurance pack is marked complete but cites a superseded drawing. How do you respond?",
    solution:
      "Flag the affected claim, identify the current revision and ask the named reviewer to confirm what remains valid.",
    errors: [
      "Assume the latest issue is equivalent",
      "Replace the citation without review",
    ],
  },
  {
    id: "energy",
    name: "Energy & renewables",
    peer: "electrical",
    role: "engineering",
    firms: ["SSE", "National Grid", "EDF", "Centrica"],
    focus: "generation profiles and storage losses",
    purpose:
      "Estimate when a generation project can meet demand and what happens to the surplus.",
    routine:
      "Clean half-hourly readings, compare weather scenarios and investigate the mismatch between generation and customer demand.",
    maths:
      "Multiply power by time to get energy. Model conversion losses at each boundary and plot the time series.",
    fit: "You can link analysis to climate goals. Weather uncertainty limits how precise a forecast can be.",
    project:
      "Chart a campus demand curve and compare two solar generation profiles.",
    example:
      "Modelled 48 half-hour periods for a campus energy project and quantified evening demand left after storage losses.",
    story:
      "Tell me about a time you tested a forecast against actual results. What did you do and what changed?",
    question:
      "Two sites generate the same yearly energy. How could their value to a campus differ?",
    solution:
      "Align generation to the demand curve and compare exports, storage losses and peak imports.",
    errors: [
      "Pick the site with the larger nameplate rating",
      "Divide annual energy by the number of students",
    ],
  },
  {
    id: "environmental",
    name: "Environmental & water engineering",
    peer: "civil",
    role: "engineering",
    firms: ["Thames Water", "Stantec", "Arup", "Mott MacDonald"],
    focus: "resource balances and monitoring quality",
    purpose:
      "Estimate how projects affect local water use and the environment.",
    routine:
      "Compare meter readings with rainfall and occupancy, flag missing periods and prepare a map of unusually high demand.",
    maths:
      "Convert litres to cubic metres, work with weighted averages and check time intervals before inferring a trend.",
    fit: "Field observations meet analysis. Weather and gaps in monitoring make comparisons difficult.",
    project:
      "Use public rainfall records to test two rainwater collection scenarios for a school.",
    example:
      "Estimated annual water savings for a school case and showed how a dry month changed the case for a second tank.",
    story:
      "Tell me about a time a surprising observation made you check data quality. What did you do and what changed?",
    question:
      "Demand doubled after a meter change. What do you investigate first?",
    solution:
      "Check units, meter multipliers and overlap readings before attributing the change to users.",
    errors: ["Immediately double the forecast", "Drop every high reading"],
  },
  {
    id: "robotics",
    name: "Robotics & control",
    peer: "systems",
    role: "engineering",
    firms: ["Dyson", "Cambridge Consultants", "Siemens", "Bosch"],
    focus: "feedback, timing and test design",
    purpose:
      "Make a machine respond consistently when sensor readings lag or its operating conditions change.",
    routine:
      "Replay sensor logs, compare the requested and measured position, then isolate a change in a simulated control loop.",
    maths:
      "Plot error over time and measure latency, overshoot and settling time under the same test conditions.",
    fit: "Fast feedback makes experiments rewarding. Intermittent faults are difficult to reproduce.",
    project:
      "Simulate a virtual cart stopping at a target and compare two response curves.",
    example:
      "Compared two simulated controllers across 40 trials and identified a delay that increased settling time on short moves.",
    story:
      "Tell me about a time you isolated the cause of an intermittent problem. What did you do and what changed?",
    question:
      "A robot appears slow only when logging is enabled. How would you isolate the cause?",
    solution:
      "Replay the same inputs with logging on and off and compare timestamps at each stage.",
    errors: [
      "Change the controller and logger together",
      "Compare two unrelated runs",
    ],
  },
  {
    id: "materials",
    name: "Materials engineering",
    peer: "chemical",
    role: "engineering",
    firms: ["Rolls-Royce", "Oxford Instruments", "JLR"],
    focus: "material selection and test variation",
    purpose:
      "Choose a material that meets several competing requirements without relying on a single best result.",
    routine:
      "Review specimen preparation, check test scatter and compare mass, cost and durability for a shortlist.",
    maths:
      "Use density, distributions and mass-normalised comparisons. Check that samples saw comparable conditions.",
    fit: "Hands-on characterisation suits curious experimenters. Sample preparation can take longer than testing.",
    project:
      "Rank three candidate materials for a reusable container with a stated mass limit.",
    example:
      "Compared three packaging materials at equal volume and showed that the cheapest per kilogram exceeded the project mass target.",
    story:
      "Tell me about a time you chose between competing performance measures. What did you do and what changed?",
    question:
      "One specimen performs twice as well as the others. What belongs in the report?",
    solution:
      "Keep the observation, check sample identity and method and report the spread with a proposed repeat.",
    errors: [
      "Select that result for the headline",
      "Delete it before analysing the batch",
    ],
  },
  {
    id: "automotive",
    name: "Automotive engineering",
    peer: "mechanical",
    role: "engineering",
    firms: ["JLR", "Bosch", "Mercedes AMG High Performance Powertrains"],
    focus: "vehicle efficiency and repeatable testing",
    purpose:
      "Understand how a design change affects vehicle performance under realistic operating conditions.",
    routine:
      "Align test runs by distance, compare energy use and record changes in temperature, vehicle load and route.",
    maths:
      "Normalise energy per 100 km and distinguish usable battery capacity from nominal capacity.",
    fit: "Whole-vehicle trade-offs are rewarding. Comparisons are easy to distort with different test conditions.",
    project:
      "Compare simulated city and motorway energy logs for a student vehicle.",
    example:
      "Normalised 12 simulated vehicle runs by distance and identified a route imbalance behind an apparent efficiency gain.",
    story:
      "Tell me about a time you made two experiments comparable. What did you do and what changed?",
    question:
      "A prototype goes further on a cooler day. How would you test whether the design helped?",
    solution:
      "Repeat both configurations on matched routes with comparable temperature, load and start conditions.",
    errors: [
      "Attribute the difference entirely to design",
      "Average only the longest runs",
    ],
  },
  {
    id: "structural",
    name: "Structural engineering",
    peer: "civil",
    role: "engineering",
    firms: ["Arup", "WSP", "AECOM"],
    focus: "load paths and drawing coordination",
    purpose:
      "Explain how a proposed structure carries loads and where other design teams need to coordinate.",
    routine:
      "Review an idealised model, mark differences between drawings and send a concise query to the responsible engineer.",
    maths:
      "Use free-body diagrams and equilibrium to check model assumptions. Keep units and reference points visible.",
    fit: "You can see the effect of a design change. Even a small revision may require careful coordination.",
    project:
      "Build a virtual simply supported beam model and plot support reactions as a load moves.",
    example:
      "Validated a classroom beam model against hand calculations at five positions and traced a discrepancy to the chosen origin.",
    story:
      "Tell me about a time you identified a mismatch between a model and a drawing. What did you do and what changed?",
    question:
      "Two drawings put the same support in different places. What would you send to the lead?",
    solution:
      "Identify both revisions, mark the coordinate difference and explain which calculations depend on it.",
    errors: ["Average the two positions", "Use whichever drawing opens first"],
  },
  {
    id: "electronics",
    name: "Electronics & embedded systems",
    peer: "electrical",
    role: "engineering",
    firms: ["Arm", "Graphcore", "Seagate Technology"],
    focus: "digital timing and data budgets",
    purpose:
      "Make a device acquire and process data within memory, time and energy limits.",
    routine:
      "Read interface specifications, replay captured signals and check how a firmware change affects the time between samples.",
    maths:
      "Convert bits to bytes and calculate throughput. Budget for headers and variation in timing.",
    fit: "Small teams can see their code affect hardware. Debugging across several interfaces takes patience.",
    project:
      "Build a simulated temperature logger and compare two data formats.",
    example:
      "Measured buffer use in a simulated logger and reduced storage by 25% by moving repeated metadata to a block header.",
    story:
      "Tell me about a time you found a limit that only appeared at higher volume. What did you do and what changed?",
    question:
      "A data logger loses samples in bursts despite spare average capacity. Why?",
    solution:
      "Compare peak input with drain rate and buffer size over the busiest interval.",
    errors: [
      "Check only the daily average",
      "Assume more storage always fixes timing",
    ],
  },
  {
    id: "manufacturing",
    name: "Manufacturing & industrial engineering",
    peer: "mechanical",
    role: "engineering",
    firms: ["JCB", "Siemens", "Bosch", "Seagate Technology"],
    focus: "production capacity and quality",
    purpose:
      "Improve usable output by finding the step that limits the whole production line.",
    routine:
      "Observe changeovers, compare station cycle times and trace defects through inspection records.",
    maths:
      "Calculate good units per hour, map queues and separate nominal speed from time actually available.",
    fit: "Visible improvements can happen quickly. A local improvement may simply move a queue downstream.",
    project:
      "Map a fictional assembly line and compare changing a shift pattern with adding a parallel station.",
    example:
      "Timed a model packing line over ten runs and improved completed orders by moving inspection ahead of a repeat bottleneck.",
    story:
      "Tell me about a time you improved a process without extra resources. What did you do and what changed?",
    question:
      "One station now runs twice as fast but shipments are flat. What would you measure?",
    solution:
      "Measure queue lengths, throughput and rework at every step to identify the current bottleneck.",
    errors: [
      "Speed up the same station again",
      "Count all unfinished stock as output",
    ],
  },
  {
    id: "naval",
    name: "Naval architecture & marine engineering",
    peer: "mechanical",
    role: "engineering",
    firms: ["BMT", "Babcock", "Rolls-Royce", "Subsea7"],
    focus: "marine power demand and operating profiles",
    purpose:
      "Compare vessel concepts against the jobs they must do, the available space and energy, and time in port.",
    routine:
      "Review an operating profile, reconcile supplier figures with a mass budget and compare model predictions with recorded trials.",
    maths:
      "Integrate power over each operating phase to obtain energy. Check whether auxiliary loads are already included in the stated total.",
    fit: "You work across machinery, structures and operations. A change that improves one part of a vessel can complicate another.",
    project:
      "Build a spreadsheet for a fictional harbour survey launch and compare two survey schedules with identical travel time.",
    example:
      "Modelled two operating schedules for a student vessel concept and traced a 12% underestimate of energy use to an omitted auxiliary load.",
    story:
      "Tell me about a time you had to change a design because of how someone planned to use it. What did you test?",
    question:
      "A supplier quotes a daily energy figure for a vessel with a different operating schedule. What would you ask for?",
    solution:
      "Request time and power for each operating mode and check auxiliary loads. Recalculate against the intended profile before comparing totals.",
    errors: [
      "Divide both totals by the vessel length",
      "Compare the highest instantaneous power alone",
    ],
  },
];
export const subjectFor = (id: string) => specialisms.find((s) => s.id === id);
