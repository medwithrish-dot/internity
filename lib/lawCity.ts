import type { LawFirm } from "./lawRoutes.ts";
type Task = LawFirm["routes"][number]["exercises"][number];
const ccGuide = "https://jobs.cliffordchance.com/guide-to-application-london";
const ccStages = [
  "Form and contextual information",
  "Immersive online assessment",
  "Watson Glaser",
  "Recorded interview",
  "Assessment day including a case and competency interview",
];
const ccSkills: Task = {
  title: "A skill a supervisor could trust",
  characters: 1440,
  prompt:
    "Choose an occasion when your method made a piece of work more reliable. Explain the difference you made and identify a task on a transaction where that skill would matter.",
  checks: [
    "Identify a specific risk to the quality of the work.",
    "Describe your own intervention and evidence that it helped.",
    "Apply the method to a named trainee responsibility.",
  ],
  challenge: "How would you keep the check useful on a tight deadline?",
  example:
    "Two entries referred to the same supplier under different names. Matching invoice numbers caught a duplicate before payment. I would use the same discipline when reconciling a list of documents against a closing checklist.",
};
const ccTasks: Task[] = [
  {
    title: "A setback under pressure",
    characters: 1440,
    prompt:
      "Pick a plan that stopped working halfway through. Explain what you changed, who depended on your response and how this would shape your first week supporting a busy legal team.",
    checks: [
      "Explain what failed and what was at stake.",
      "Show your decision and its consequences.",
      "Link your learning to managing competing instructions.",
    ],
    challenge: "What did you consciously stop doing to create time?",
    example:
      "After a venue cancelled, I checked which commitments were refundable before offering alternatives. I would bring the same habit of identifying irreversible steps to a deadline change on a deal.",
  },
  ccSkills,
  {
    title: "The person behind the request",
    characters: 1440,
    prompt:
      "Describe a request whose real purpose only emerged after you asked questions. How did you adjust the outcome for the person involved? Apply that approach to a client update.",
    checks: [
      "Distinguish the first request from the underlying need.",
      "Show how you checked your understanding.",
      "Explain how you knew your response worked.",
    ],
    challenge: "What would you do if two people within the client disagreed?",
    example:
      "A volunteer wanted a longer rota. Asking about the handover revealed that late changes were the problem. I agreed a cut-off and measured how often shifts changed afterwards.",
  },
];
const ccApplication =
  "Prepare three separate answers of up to 1,440 characters each, including spaces. Draft them before starting the form, which the firm asks you to complete in one sitting. Prepare experience entries with evidence of impact.";
const linksURL =
  "https://www.linklaters.com/en/careers/early-careers/your-application";
const linksOnline = [
  "Online form",
  "Online assessment including critical reasoning",
];
const aoOnline = [
  "Education and experience form",
  "Judgement, verbal and numerical reasoning with two recorded motivation answers",
];
const aoURL = "https://careers.aoshearman.com/en-gb/london-";
const slaughterURL =
  "https://www.slaughterandmay.com/careers/early-careers/apply/";
const freshURL =
  "https://www.freshfields.com/en/your-career/united-kingdom/early-careers/";
const macURL = "https://www.macfarlanes.com/join-us/early-careers/";
const traversURL = "https://www.traverssmith.com/join-us/early-careers/";
const hsfURL = "https://careers.hsfkramer.com/global/en/uk/early-careers/";
export const city: LawFirm[] = [
  {
    name: "Clifford Chance",
    routes: [
      {
        label: "London training contract",
        sources: [
          ccGuide,
          "https://jobs.cliffordchance.com/how-we-hire-london",
        ],
        application: ccApplication,
        stages: ccStages,
        exercises: ccTasks,
      },
      {
        label: "SPARK · London 2026–27",
        sources: [ccGuide, "https://jobs.cliffordchance.com/spark"],
        application:
          ccApplication +
          " SPARK is an early undergraduate programme with a potential later training contract interview.",
        stages: ccStages,
        exercises: ccTasks,
      },
      {
        label: "London Insight Day",
        sources: [ccGuide],
        application:
          "The guidance lists motivation and skills prompts with a 1,440-character budget. Check the live form for the full set and count spaces when drafting.",
        stages: [
          "Online application",
          "Contextual information",
          "Check the assessment invitation for your event",
        ],
        exercises: [
          {
            title: "A question worth attending for",
            characters: 1440,
            prompt:
              "Name one aspect of legal work at Clifford Chance you want to understand by the end of an insight day. Describe what you have done to explore it and what meeting a lawyer could add.",
            checks: [
              "Reference a specific piece of research.",
              "Identify the gap it left.",
              "State how the answer would influence your next step.",
            ],
            challenge:
              "What could you learn only by speaking to someone on the team?",
            example:
              "A public announcement told me when a transaction completed. I want to ask a trainee how the team decided which missing approvals warranted escalating that morning.",
          },
          ccSkills,
        ],
      },
    ],
  },
  {
    name: "Linklaters",
    routes: [
      {
        label: "London vacation scheme and training contract",
        sources: [linksURL],
        application:
          "The short form collects academic results, experience and activities. The firm describes a substantial written task later at the assessment centre. Rehearse that case separately from the form.",
        stages: [
          ...linksOnline,
          "Written case study",
          "Competency and commercial interviews",
        ],
        exercises: [
          {
            title: "Assessment centre · supplier risk",
            practiceWords: 800,
            prompt:
              "A retailer needs 60,000 units in 12 weeks. A single supplier offers £8 per unit but could delay the entire order by a month. Splitting equally with a local supplier at £10 per unit guarantees that half arrives on time. A missed unit costs £5 in lost margin. Assume the first supplier either delivers its whole allocation or misses it, with the same chance under both plans. Write a board note comparing both outcomes. Find the delay probability at which the extra cost pays for itself. Explain what you would verify and how you would protect the launch.",
            checks: [
              "Separate certain cost from potential loss.",
              "Show the threshold and how your recommendation changes either side of it.",
              "Propose a practical way to reduce uncertainty.",
              "End with the decision and a question for the client.",
            ],
            example:
              "Local supply costs £60,000 extra. If the other supplier misses delivery, the split protects £150,000 of margin. On these assumptions the two plans break even at a delay probability of 40%.",
            challenge:
              "What changes if the first 30,000 units have twice the margin of the rest?",
          },
        ],
      },
      {
        label: "Making Links · UK",
        sources: [linksURL],
        application:
          "Making Links adds a one-page cover letter to the short form. Check the final page layout when drafting.",
        stages: [...linksOnline, "Short phone or video interview"],
        exercises: [
          {
            title: "One-page programme letter",
            practiceWords: 430,
            prompt:
              "Connect a personal reason for exploring commercial law to a specific aspect of Linklaters’ work. Explain what you would use Making Links to learn and how you would act on that learning.",
            checks: [
              "Show a decision that sparked your interest.",
              "Use one firm-specific detail.",
              "Identify an outcome you want from this programme.",
              "Check the exported letter fits one page.",
            ],
            challenge:
              "Which part of your letter would you expand in a short call?",
            example:
              "Comparing two sponsor proposals taught me to ask what each side wanted to protect. I want to find out how a trainee identifies those priorities before negotiating wording.",
          },
        ],
      },
      {
        label: "Pathfinder · UK",
        sources: [
          linksURL,
          "https://www.linklaters.com/careers/early-careers/pathfinder",
        ],
        application:
          "Prepare concise experience entries. Pathfinder finishes with a short conversation. Use this exercise as speaking notes.",
        stages: [
          ...linksOnline,
          "Phone or video interview",
          "Pathfinder participants can progress to a vacation scheme assessment centre",
        ],
        exercises: [
          {
            title: "Pathfinder call notes",
            practiceWords: 130,
            prompt:
              "Select one university activity and explain how it changed what you want to discover about a trainee’s role at Linklaters. Finish with a question for a trainee.",
            checks: [
              "Give one concrete example.",
              "Connect it to the programme.",
              "Ask a question a trainee can answer from experience.",
            ],
            challenge: "What would you do with the answer?",
            example:
              "Arranging a fundraiser showed me how difficult it is to agree who owns the next action. I would ask a trainee how they keep different teams aligned when a deal timetable changes.",
          },
        ],
      },
    ],
  },
  {
    name: "Freshfields",
    aliases: ["Freshfields Bruckhaus Deringer"],
    routes: [
      {
        label: "London trainee associate programme · 2026 application cycle",
        sources: [
          freshURL + "trainee-associate-program",
          "https://www.thecorporatelawacademy.com/forum/threads/tcla-vacation-scheme-applications-discussion-thread-2024-25.8976/page-619",
        ],
        application:
          "The firm accepts direct applications and describes an assessment centre. An older applicant discussion mentions an 850-word statement. The current public programme page gives no word cap, so use 850 for practice only and follow your live form.",
        stages: [
          "Check intake eligibility",
          "Apply online",
          "Assessment centre if invited",
        ],
        exercises: [
          {
            title: "Personal statement · building a case for your candidacy",
            practiceWords: 850,
            prompt:
              "Build a sustained case for training in commercial law at Freshfields. Open with a specific problem you enjoyed solving. Follow one public matter through the eyes of a client and a junior lawyer, distinguishing your inferences from reported facts. Use two experiences to show how you analyse uncertainty and earn trust. Close with a skill you still need to develop and how the training programme could help.",
            checks: [
              "Anchor the opening in a real choice you made.",
              "Use a published matter to explain a client priority.",
              "Describe two different personal contributions with evidence.",
              "Connect a specific feature of training to a development goal.",
              "Check that each paragraph builds on the one before.",
            ],
            challenge:
              "If the interviewer challenged your interpretation of the matter, what source would you revisit?",
            example:
              "A supplier selection exercise made me question a bid that looked cheaper until I counted downtime. I would connect that experience to a transaction where operational continuity mattered, then distinguish the published facts from the protections I would ask about.",
          },
        ],
      },
      {
        label: "London summer vacation scheme · 2026 application cycle",
        sources: [freshURL + "vacation-schemes"],
        application:
          "Check degree stage and right to work for the paid placement. The public page lists an online application and assessment centre. Check the form for the current writing format.",
        stages: [
          "Check eligibility",
          "Online application",
          "Assessment centre",
        ],
        exercises: [
          {
            title: "Placement motivation and evidence",
            practiceWords: 600,
            prompt:
              "Explain what you would use a placement to test about your fit for commercial law. Choose a client problem that could involve two Freshfields teams, outline what each would need to establish and show where your own experience would help you contribute.",
            checks: [
              "Describe a specific problem and client.",
              "Give the two teams distinct jobs.",
              "Use evidence of your own contribution on a previous project.",
              "Define what you want to learn on placement.",
            ],
            challenge:
              "What piece of work could a student realistically complete in a day?",
            example:
              "For a retailer acquiring a delivery platform, I would ask the deal team about timing and the data team about customer information. A first task might be to index published privacy statements and flag discrepancies.",
          },
        ],
      },
      {
        label: "First Years Insight Scheme · UK 2026–27",
        sources: [freshURL + "first-years-insight-scheme"],
        application:
          "This intake is for first-year undergraduates. The firm expressly excludes second-year students on four-year courses. Applications are reviewed after the window closes.",
        stages: ["Check year of study", "Apply online", "Attend if selected"],
        exercises: [
          {
            title: "What would you investigate?",
            practiceWords: 230,
            prompt:
              "Choose a Freshfields practice area you encountered while researching firms. Identify one assumption about the work that you would like to test on the insight scheme.",
            checks: [
              "Name a research source.",
              "State your assumption.",
              "Plan a specific conversation.",
            ],
            challenge: "What observation could change your view?",
            example:
              "I assumed a dispute turns on what happens at trial. I would ask a trainee how a document review changed the team’s approach to a settlement discussion.",
          },
        ],
      },
    ],
  },
  {
    name: "Slaughter and May",
    aliases: ["Slaughter & May"],
    routes: [
      {
        label: "London training contract",
        sources: [
          slaughterURL,
          slaughterURL + "application-faqs/",
          slaughterURL + "the-interview/",
        ],
        application:
          "Prepare a CV, academic breakdown and cover letter of at most one side of A4. The firm specifies a page limit. Check layout and the current addressee before sending.",
        stages: [
          "Online form with attachments",
          "Written exercise",
          "Article discussion and interview",
          "HR conversation",
        ],
        exercises: [
          {
            title: "One side of A4 · trainee cover letter",
            practiceWords: 450,
            prompt:
              "Write a letter explaining how your interest in legal work developed and why Slaughter and May is a considered choice. Use one professional or personal responsibility and a piece of research that helped you decide. Make the letter add information beyond your CV.",
            checks: [
              "Open with a reason connected to your experience.",
              "Explain the relevance of one detail about this firm.",
              "Show an outcome rather than listing activities.",
              "Fit a properly formatted letter on one side of A4.",
            ],
            challenge:
              "Which sentence would be hardest to defend in interview?",
            example:
              "Managing our sports club’s venue contract taught me to check how cancellation terms affected the budget. A conversation with a solicitor made me curious about advising on competing risks across a whole business.",
          },
        ],
      },
      {
        label: "Summer work experience · London",
        sources: [
          slaughterURL,
          "https://www.slaughterandmay.com/careers/early-careers/work-experience-opportunities/work-experience-faqs/",
        ],
        application:
          "Prepare your CV and a cover letter of at most one side of A4. Summer applications are interviewed on a rolling basis. The firm describes supervisor feedback during the scheme.",
        stages: [
          "Online application",
          "Interview if shortlisted",
          "Summer work experience",
        ],
        exercises: [
          {
            title: "One-page summer application",
            practiceWords: 420,
            prompt:
              "Choose an experience that made you curious about a commercial solicitor’s work. Explain what attracts you to Slaughter and May and which two things you want to observe during the summer scheme.",
            checks: [
              "Explain why this experience changed your mind.",
              "Connect a firm detail to your choice.",
              "Explain how you will use your time on the scheme.",
            ],
            challenge:
              "Which assumption about the work would you like to test?",
            example:
              "An event about a business sale made me curious about the time between agreeing a price and handing over control. I would ask a trainee how they track outstanding conditions.",
          },
        ],
      },
      {
        label: "Spring Forward · London",
        sources: [slaughterURL],
        application:
          "The application asks for responses to questions in place of a covering letter. Use the live prompts and limits when applying.",
        stages: [
          "Check Spring Forward eligibility",
          "Prepare CV and separate responses",
          "Submit the online form",
        ],
        exercises: [
          {
            title: "Two short answers for an early insight application",
            practiceWords: 360,
            prompt:
              "Write two separate practice paragraphs. First explain an obstacle to exploring law and a step you took. Then describe how you would use an insight programme to explore a question about commercial work.",
            checks: [
              "Answer each part separately.",
              "Show an action you took yourself.",
              "Explain how a specific activity would help.",
            ],
            challenge: "What will you do next if you cannot attend?",
            example:
              "I could not attend a daytime panel, so I compared two lawyers’ accounts of the same practice area. Their different descriptions of trainee responsibility gave me a question to take to the next event.",
          },
        ],
      },
    ],
  },
  {
    name: "A&O Shearman",
    aliases: ["A and O Shearman", "Allen & Overy", "AO Shearman"],
    routes: [
      {
        label: "London vacation scheme and training contract",
        sources: [aoURL + "vacation-schemes", aoURL + "training-contract"],
        application:
          "Prepare work and education history. The firm describes two recorded motivation responses within the online experience. Write notes to practise presenting and discussing a case. The firm cautions against unofficial copies of its questions.",
        stages: [
          ...aoOnline,
          "Commercial presentation and discussion",
          "Trainee scenario interview",
        ],
        exercises: [
          {
            title: "Presentation notes · expansion decision",
            practiceWords: 450,
            prompt:
              "A food brand could build its own site for £2.4m or pay a partner £60,000 a month for five years. Its site would cost £15,000 monthly to operate. Ignore financing and resale value. Prepare a spoken recommendation covering costs, demand uncertainty and flexibility. State what you would verify before committing.",
            checks: [
              "Compare both options over the same period.",
              "Identify when the cost advantage changes.",
              "Name one operational dependency.",
              "Give a recommendation you can defend aloud.",
            ],
            challenge:
              "Would your answer change if the partner allowed an exit after year three?",
            example:
              "Over 60 months the site costs £3.3m against £3.6m for the partner. The monthly saving of £45,000 takes just over 53 months to recover the capital, so an early exit could matter more than the headline saving.",
          },
        ],
      },
      {
        label: "First Year Programme · London",
        sources: [aoURL + "first-year-programme"],
        application:
          "Submit both the form and online experience before the deadline. The firm describes a virtual interview of up to 30 minutes with a brief business case.",
        stages: [...aoOnline, "Virtual interview with a short case"],
        exercises: [
          {
            title: "Two motivation recordings · speaking plan",
            practiceWords: 220,
            prompt:
              "Draft two sets of talking points. In one, explain an experience that made you curious about international legal work. In the other, explain how you would use this programme to investigate a question about a cross-border team.",
            checks: [
              "Use a different starting point for each recording.",
              "Connect both to the specific programme.",
              "Practise speaking without reading a script.",
            ],
            challenge:
              "How could a new time zone complicate a supposedly simple transaction?",
            example:
              "When two project teams assumed different deadlines, I started including a time zone in handovers. I would ask a trainee how they manage urgent approvals across offices.",
          },
        ],
      },
    ],
  },
  {
    name: "Macfarlanes",
    routes: [
      {
        label: "First Year Insight Scheme · London 2027",
        sources: [macURL + "first-year-insight-scheme/"],
        application:
          "The firm lists a 300-word motivation question alongside education, experience and personal information.",
        stages: [
          "Form including a motivation response",
          "Online situational judgement and critical reasoning within seven days",
          "Telephone interview if selected",
        ],
        exercises: [
          {
            title: "First-year motivation",
            words: 300,
            prompt:
              "What would you use a day at Macfarlanes to understand about a commercial solicitor’s work? Explain what prompted your interest, what you have explored already and how this experience could change your next decision.",
            checks: [
              "Start with an actual experience.",
              "Identify a useful detail about this firm.",
              "Explain what you want to test and why it matters.",
            ],
            challenge:
              "If an interviewer gave you thirty seconds to expand on one point, which would you choose?",
            example:
              "Researching a family business made me curious about decisions where the founder’s priorities differ from the company’s. I want to understand how lawyers recognise that distinction and involve the right colleagues.",
          },
        ],
      },
      {
        label: "Vacation scheme and direct training programme · London",
        sources: [macURL + "vacation-schemes/", macURL + "training-programme/"],
        application:
          "The London written exercise follows two online assessments. Practise analysing a business problem and presenting the reasoning behind your recommendation.",
        stages: [
          "Form and scenario assessment",
          "Online project simulation",
          "In-person written exercise",
          "Application-blind case and competency interview",
        ],
        exercises: [
          {
            title: "Commercial analysis · warehouse decision",
            practiceWords: 900,
            prompt:
              "A packaging business must move warehouses. Site A costs £72,000 a year plus £60,000 in installation costs. Site B costs £90,000 a year with installation included. A has space for 8,000 pallets, B for 12,000. Each excess pallet costs £50 per year off site. Demand is 7,000 pallets annually in years one and two. In years three to five it will stay at 7,000 or rise to 9,000. Ignore discounting. Write a decision memo comparing costs under both scenarios. Identify a non-price risk, suggest a term worth negotiating and recommend the information to obtain before selecting a site.",
            checks: [
              "Give a recommendation and its main assumption first.",
              "Calculate five-year costs in both demand cases.",
              "Quantify how likely growth must be to justify the bigger site.",
              "Describe a non-price issue that could reverse the choice.",
              "List actions in order of urgency.",
            ],
            challenge:
              "What would you propose if the landlord offered a two-year break right?",
            example:
              "At low demand A costs £420,000 and B £450,000. Expansion pushes A to £570,000. The £30,000 premium for B breaks even at a 20% chance of growth, before allowing for disruption or the cost of tying up cash.",
          },
        ],
      },
    ],
  },
  {
    name: "Travers Smith",
    routes: [
      {
        label: "Summer vacation scheme · London",
        sources: [
          traversURL + "faq",
          traversURL + "becoming-a-trainee-solicitor",
        ],
        application:
          "The online form covers academic details, experience and references. Include a cover letter. The firm recommends one side of A4 and sets no word limit. No separate CV upload is needed.",
        stages: [
          "Online application",
          "Virtual interview covering competencies and commercial awareness",
          "Scheme including group and written assessments",
        ],
        exercises: [
          {
            title: "Cover letter · research beyond the homepage",
            practiceWords: 440,
            prompt:
              "Write to the early careers team about a reason you want to become a commercial solicitor. Discuss one Travers Smith matter that helped you choose the firm and one task you would like to try on the scheme. Support your suitability with an experience the reader could probe at interview.",
            checks: [
              "Link an experience to the choice of career.",
              "Explain a client objective in a named matter.",
              "Show how you could contribute.",
              "Check readability on one A4 page.",
            ],
            challenge:
              "What commercial development could affect the client you mentioned?",
            example:
              "Organising a match-funding campaign taught me to read conditions before committing money. I would like to see how a transaction team keeps track of conditions when different people own the evidence.",
          },
        ],
      },
      {
        label: "Direct training contract · London",
        sources: [
          traversURL + "faq",
          traversURL + "becoming-a-trainee-solicitor",
        ],
        application:
          "Prepare an online form and cover letter. One side of A4 is recommended. Recruitment Day includes a group and a written assessment.",
        stages: [
          "Online form and letter",
          "First interview online",
          "Recruitment Day",
          "Final in-person interview",
        ],
        exercises: [
          {
            title: "Recruitment Day · competing priorities",
            practiceWords: 800,
            prompt:
              "A software provider wants to buy a smaller rival. Half of the target’s £6m annual revenue depends on three customers. An 18-month contract worth £1.8m per year needs consent before a change of ownership. A key employee plans to leave. No one has checked whether the remaining staff can support the customers. Write a briefing ranking three issues for the buyer, distinguishing missing information from confirmed risks. Set out what you would do before announcing the deal and what could wait.",
            checks: [
              "Quantify the revenue exposure without counting a customer twice.",
              "Prioritise the most time-sensitive risk.",
              "Assign a next action to each issue.",
              "State one reason to delay an announcement.",
            ],
            challenge:
              "Would a lower purchase price resolve your main concern?",
            example:
              "The consent-dependent contract represents 30% of annual revenue. It may already be inside the 50% concentration figure. Reconcile the customer list before combining those risks.",
          },
        ],
      },
    ],
  },
  {
    name: "Herbert Smith Freehills Kramer",
    aliases: ["HSF Kramer", "HSF", "Herbert Smith Freehills", "HSFK"],
    routes: [
      {
        label: "Vacation schemes · London",
        sources: [hsfURL + "vacation-schemes", hsfURL + "faqs"],
        application:
          "The firm publishes an application form, online test and assessment day. Check the live form for the questions and individual limits. Use this writing exercise to prepare for a case discussion.",
        stages: [
          "Application form",
          "Online assessment",
          "Assessment day with interviews",
        ],
        exercises: [
          {
            title: "Case discussion · prepare a partner briefing",
            practiceWords: 800,
            prompt:
              "A rail equipment supplier expects a four-week delay to a £7m order. It can pay £180,000 to reduce that delay to one week. A client email refers to £70,000 compensation per week, but the signed schedule mentions a two-week grace period. The buyer has booked installation teams. Draft a briefing that compares costs under both interpretations, separates confirmed facts from disputed terms and proposes a conversation with the buyer.",
            checks: [
              "Explain the impact of the grace period.",
              "Compare expedited and ordinary delivery in both cases.",
              "Identify which documents and dates to verify.",
              "Include the buyer’s practical concern in your next step.",
            ],
            challenge:
              "What could you tell the buyer now without committing to compensation?",
            example:
              "With a two-week grace period, waiting costs £140,000 and expediting costs £180,000. Without it, waiting costs £280,000 and expediting £250,000. The document conflict changes the cheaper option.",
          },
        ],
      },
    ],
  },
];
