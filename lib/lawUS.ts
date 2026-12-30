import type { LawFirm } from "./lawRoutes.ts";

export const us: LawFirm[] = [
  {
    name: "Davis Polk & Wardwell",
    aliases: ["Davis Polk"],
    routes: [
      {
        label: "London training programme · 2029 intake",
        sources: [
          "https://www.davispolk.com/careers/law-students-trainees/london",
          "https://www.thecorporatelawacademy.com/forum/threads/tcla-vacation-scheme-applications-discussion-thread-2024-25.8976/page-367",
        ],
        application:
          "Davis Polk describes direct selection through London assessment days. A December 2024 applicant reported an 800-word cover letter. Use that length for rehearsal and check the next form for changes.",
        stages: [
          "Training programme application",
          "London assessment day",
          "Training programme decision",
        ],
        exercises: [
          {
            title: "Cover letter · a London matter",
            practiceWords: 800,
            prompt:
              "Write a letter explaining what you would like to learn as a Davis Polk trainee. Choose a public transaction or restructuring, explain a difficult choice the client faced, and link that choice to the team’s work. Use two examples to show what you could already contribute.",
            checks: [
              "Identify the client and verify which side the firm advised.",
              "Explain how a financing choice could affect the client beyond completion.",
              "For each example, describe your decision and what changed.",
              "Remove passages that could go to any firm unchanged.",
            ],
            challenge:
              "Which other adviser on that matter might recommend a different course?",
            example:
              "A lower interest bill is only half the story. I would look at how the repayment timetable leaves room for the buyer’s investment plans. That question connects financing to the integration work after a purchase.",
          },
        ],
      },
      {
        label: "London insight day · first years 2027",
        sources: [
          "https://www.davispolk.com/careers/law-students-trainees/london",
        ],
        application:
          "The firm lists a separate first-year event with practice introductions and networking. This exercise prepares questions for the day.",
        stages: [
          "Insight day application",
          "Practice sessions and conversations with lawyers",
        ],
        exercises: [
          {
            title: "Follow one transaction",
            practiceWords: 220,
            prompt:
              "Pick one proposed acquisition. Prepare a question for a finance lawyer and another for a trainee about getting it signed.",
            checks: [
              "Define the buyer’s objective.",
              "Give each person a different question.",
              "State what would change your view of the work.",
            ],
            challenge: "What could you learn only by speaking to a trainee?",
            example:
              "I would ask the finance lawyer what could hold up funding, then ask a trainee how they track which documents are still outstanding.",
          },
        ],
      },
    ],
  },
  {
    name: "White & Case",
    aliases: ["White and Case"],
    routes: [
      {
        label: "London · vacation scheme or direct training contract",
        sources: [
          "https://www.whitecase.com/careers/locations/uk/early-careers/how-apply",
          "https://www.whitecase.com/careers/locations/uk/early-careers/how-apply/our-assessment-process",
          "https://www.thecorporatelawacademy.com/forum/threads/tcla-vacation-scheme-applications-discussion-thread-2024-25.8976/page-367",
        ],
        application:
          "Choose one of the two routes in a recruitment cycle. The firm recruits most London trainees through vacation schemes. A December 2024 applicant reported a 1,000-word cover-letter box. Check the current form and its route-specific assessment steps.",
        stages: [
          "Online application for one route",
          "Follow the vacancy’s selection path",
          "Interview formats described include video and in person",
        ],
        exercises: [
          {
            title: "Cross-border cover letter",
            practiceWords: 1000,
            prompt:
              "Write a letter for your chosen London route. Explain how you tested your interest in advising businesses. Research a cross-border matter involving White & Case and describe one decision requiring input from two offices. Show how you have handled competing demands and what you hope to learn in this team.",
            checks: [
              "Identify your route and what makes it right for you now.",
              "Check the offices, client and matter against a public source.",
              "Explain a concrete consequence of missing a deadline or approval.",
              "Show how your own actions affected someone else’s work.",
              "Cut repetition even if you have room left.",
            ],
            challenge:
              "If both offices gave conflicting guidance, what would you clarify first?",
            example:
              "A transaction can be agreed on price while its timetable remains uncertain. I am interested in how a team explains the effect of an outstanding approval on funding, staffing and the client’s public commitments.",
          },
          {
            title: "Three video outlines",
            practiceWords: 270,
            prompt:
              "Prepare separate speaking notes on a difficult team decision, the experience that led you towards law and one reason for choosing White & Case. Rehearse aloud under the timing in your invitation.",
            checks: [
              "Open each answer directly.",
              "Use a different example or detail each time.",
              "Leave time to explain the result.",
            ],
            challenge: "Which claim would be hardest to defend in person?",
            example:
              "When our venue cancelled, I offered the team two costed options rather than a list of replacement venues. We kept the original date and delivered within budget.",
          },
        ],
      },
    ],
  },
  {
    name: "Weil Gotshal & Manges",
    aliases: ["Weil", "Weil, Gotshal & Manges"],
    routes: [
      {
        label: "London vacation scheme",
        sources: ["https://ukrecruiting.weil.com/application-process"],
        application:
          "Weil starts with a short academic form and an eligibility check. Its untimed assessment covers situations, numbers and verbal reasoning. The four video questions allow two minutes to prepare and two to answer each.",
        stages: [
          "Academic form",
          "Online assessment",
          "Recorded interview",
          "Individual case and 45-minute interview with two partners",
          "Scheme assessments and partner interview",
        ],
        exercises: [
          {
            title: "Four outlines for the camera",
            practiceWords: 420,
            prompt:
              "Prepare four sets of speaking notes. Cover why commercial law, why Weil, a strength that helped someone else and a skill you want to develop. Use a specific task a trainee could own to connect your examples.",
            checks: [
              "Separate motivation for the work from choice of firm.",
              "Use evidence from a genuine experience.",
              "Time every spoken answer separately.",
            ],
            challenge:
              "Which strength would you need to adapt on a team with little time to brief you?",
            example:
              "At a charity event I caught conflicting totals in the sponsor list. I reconciled them with the organiser before the invoices went out. That habit would help me keep a deal checklist reliable.",
          },
        ],
      },
      {
        label: "London insight day",
        sources: ["https://ukrecruiting.weil.com/application-process"],
        application:
          "The short form asks about your reason for attending and what you want to get out of the event.",
        stages: ["Online application", "Insight day including a case exercise"],
        exercises: [
          {
            title: "Set an insight objective",
            practiceWords: 180,
            prompt:
              "Choose one uncertainty about working at Weil and show how you would investigate it during the day.",
            checks: [
              "State the uncertainty.",
              "Identify an activity or person that could help.",
              "Define what you will do with the answer.",
            ],
            challenge: "What would make you decide against applying?",
            example:
              "I want to see how a trainee prepares a first draft when a client’s priorities are unclear. I would compare my approach to the case with the team’s explanation.",
          },
        ],
      },
    ],
  },
  {
    name: "Willkie Farr & Gallagher",
    aliases: ["Willkie"],
    routes: [
      {
        label: "London vacation schemes · 2027",
        sources: [
          "https://www.willkie.com/careers/legal-professional/early-careers/discover-more-and-apply/united-kingdom",
          "https://www.lawcareers.net/Solicitors/Willkie-Farr-Gallagher-UK-LLP",
        ],
        application:
          "London trainees are recruited through the vacation scheme. The firm’s LawCareers.Net profile places a name-blind written analysis after the video interview and before a CV-blind partner interview.",
        stages: [
          "Online form",
          "Video interview",
          "Written analysis",
          "Partner interview with a commercial case",
          "Vacation scheme",
        ],
        exercises: [
          {
            title: "Anonymous analysis · fund decision",
            practiceWords: 600,
            prompt:
              "A fund is offered £28m today for a business or £32m in a year if a contract renews. Failure to renew leaves a £21m sale. Management estimates a 70% chance of renewal. Waiting costs £1m. Ignore discounting. Advise the investment team, test management’s assumption and explain what might change your view.",
            checks: [
              "Compare both outcomes after costs.",
              "Calculate the expected value and the break-even renewal probability.",
              "Identify evidence for challenging the estimate.",
              "Keep personal details out of the analysis.",
            ],
            challenge:
              "What if the £1m would be payable only on a successful renewal?",
            example:
              "Waiting gives an expected £27.7m after cost. It takes a renewal probability above 8/11, about 72.7%, to beat £28m. I would seek written customer feedback before rejecting the cash offer.",
          },
        ],
      },
    ],
  },
  {
    name: "Kirkland & Ellis",
    aliases: ["Kirkland"],
    routes: [
      {
        label: "London training contracts · 2028 and 2029",
        sources: ["https://ukgraduate.kirkland.com/your-application/"],
        application:
          "The London page lists direct training contract applications with eligibility varying by degree and year. Check the application portal for the current written fields.",
        stages: [
          "Check eligibility",
          "Training contract application",
          "Follow the selection instructions in your invitation",
        ],
        exercises: [
          {
            title: "Choosing a private equity practice",
            practiceWords: 500,
            prompt:
              "Take a public investment involving Kirkland. Explain what the buyer hoped to improve, how it might fund the purchase and what you want to learn from advising on that decision. Connect one personal example to a junior lawyer’s contribution.",
            checks: [
              "Identify the parties and the side represented.",
              "Separate disclosed terms from your assumptions.",
              "Use a decision you made to show your fit.",
            ],
            challenge: "Which assumption would you test with the buyer first?",
            example:
              "A buyer planning to open new sites needs cash after completion. I would ask whether the financing leaves enough flexibility to fund both expansion and a slower first year.",
          },
        ],
      },
      {
        label: "London ACCELERATE · 2027",
        sources: ["https://ukgraduate.kirkland.com/your-application/"],
        application:
          "This early programme explores private equity. Eligibility depends on course length and whether you study law.",
        stages: ["Check the relevant year of study", "Apply for ACCELERATE"],
        exercises: [
          {
            title: "Explore a sponsor’s decision",
            practiceWords: 240,
            prompt:
              "Identify a business that might interest an investor. What question about the legal team’s work would you bring to the programme?",
            checks: [
              "Describe the business in one sentence.",
              "Explain why a sponsor might invest.",
              "Ask a question about the lawyer’s role.",
            ],
            challenge: "What would change if the founder stayed in control?",
            example:
              "An investor in a chain of gyms might depend on renewing several leases. I want to understand how lawyers translate a property issue into a decision about price.",
          },
        ],
      },
    ],
  },
  {
    name: "Latham & Watkins",
    aliases: ["Latham"],
    routes: [
      {
        label: "London vacation schemes · 2027",
        sources: [
          "https://www.lwcareers.com/en/Beginning-Your-Legal-Career/United-Kingdom/How-To-Apply",
          "https://www.lwcareers.com/en/beginning-your-legal-career/united-kingdom/our-programmes",
        ],
        application:
          "The form covers academics, activities, work experience and motivation for law. Online assessments include a simulated pro bono matter and behavioural preferences. The written task and presentation come at assessment day.",
        stages: [
          "Online application",
          "Online assessments",
          "Interview, written task and presentation",
          "Vacation scheme with supervisor feedback",
          "Training contract interview",
        ],
        exercises: [
          {
            title: "Evidence for your application",
            practiceWords: 450,
            prompt:
              "Select an activity and a work or volunteering experience. Explain what you did in each and identify one aspect of working in law that you want to test on the scheme.",
            checks: [
              "Give distinct evidence from each experience.",
              "Name the decision you owned.",
              "Connect a lesson to a real trainee task.",
            ],
            challenge:
              "How would a supervisor know you had developed that skill?",
            example:
              "I turned a long survey into three options for the committee. I want to test how I would summarise an unfamiliar issue for a client who needs to decide quickly.",
          },
          {
            title: "Assessment day · written recommendation",
            practiceWords: 500,
            prompt:
              "A community group needs accessible premises within six weeks. Site A costs £18,000 per year and needs £5,000 of alterations taking four to eight weeks. Site B is ready now at £22,000 per year. The group has £23,000 for the first year and expects to stay three years. Recommend a site, then present the trade-off in one minute.",
            checks: [
              "Compare first-year costs and three-year totals.",
              "Explain why the opening date matters.",
              "Name a safeguard or missing fact.",
            ],
            challenge: "What would a two-week extension change?",
            example:
              "Site A saves £7,000 over three years, yet its works could run past the deadline. I would favour B unless A can provide a credible completion guarantee.",
          },
        ],
      },
    ],
  },
  {
    name: "Gibson Dunn",
    aliases: ["Gibson, Dunn & Crutcher"],
    routes: [
      {
        label: "London vacation scheme · 2027",
        sources: [
          "https://www.gibsondunn.com/wp-content/uploads/2026/07/London-Graduate-Recruitment-2026-2027-FAQs-.pdf#page=1",
        ],
        application:
          "The firm reviews applications as they arrive. Explain your experiences, your interest in Gibson Dunn and why you want to qualify as a solicitor. Its FAQ directs candidates to the vacation route first, with direct applications for those unable to participate.",
        stages: [
          "Online form",
          "Judgement and strengths assessment",
          "Graduate recruitment interview",
          "Competency and case interviews with lawyers",
        ],
        exercises: [
          {
            title: "Three linked application answers",
            practiceWords: 650,
            prompt:
              "Draft separate sections on a responsibility you earned, what drew you to the solicitor’s role and why a specific London practice at Gibson Dunn fits that interest. Use a public matter to show what a client needed.",
            checks: [
              "Give an example of someone relying on your judgement.",
              "Explain what attracts you to a solicitor’s responsibilities.",
              "Identify one verifiable feature of the London practice.",
              "Avoid repeating the same story across all three sections.",
            ],
            challenge:
              "What could someone who worked with you add to this account?",
            example:
              "I enjoyed establishing a reliable timeline from incomplete records. What draws me to disputes is the next step of working out which facts would change the client’s options.",
          },
        ],
      },
    ],
  },
  {
    name: "Skadden",
    aliases: ["Skadden Arps Slate Meagher & Flom"],
    routes: [
      {
        label: "London vacation placement",
        sources: [
          "https://www.skadden.com/careers/attorneys/law-students-and-graduates/united-kingdom",
        ],
        application:
          "Skadden describes a separate online written task before a video conversation with two lawyers. Training contract candidates come through the vacation placement programme.",
        stages: [
          "Application",
          "Psychometric and competency assessments",
          "Online written task",
          "Video interview with two lawyers",
          "Vacation placement",
        ],
        exercises: [
          {
            title: "Online writing · board update",
            practiceWords: 550,
            prompt:
              "A buyer plans to announce a deal on Tuesday. The sale agreement is signed, but completion requires lender consent. A relationship manager expects consent on Wednesday. A draft release says the buyer already owns the business. Write to the board explaining what is known and what to change. End with a short replacement paragraph for review.",
            checks: [
              "Distinguish signing from completion.",
              "Identify the uncertainty in the bank’s message.",
              "Assign responsibility for checking consent.",
              "Keep the public paragraph consistent with the board note.",
            ],
            challenge:
              "The bank now offers conditional consent. Which words would you revisit?",
            example:
              "The agreement is signed. Completion still depends on lender consent, and the anticipated date is unconfirmed. I would remove any statement suggesting ownership has already transferred.",
          },
        ],
      },
    ],
  },
  {
    name: "Jones Day",
    aliases: [],
    routes: [
      {
        label: "London vacation schemes · 2026/27",
        sources: [
          "https://www.jonesday.com/en/careers/locations/united-kingdom?tab=applicationprocess",
        ],
        application:
          "Jones Day’s application form includes a 300-word candidate statement. Choose two scheme preferences. Recruitment is rolling. The firm describes no written tests before or during the initial interview.",
        stages: [
          "Form and candidate statement",
          "Recruitment review",
          "Online interview with two senior lawyers",
          "London assessment centre with a group task and individual discussion",
          "Vacation scheme assessed for a training contract",
        ],
        exercises: [
          {
            title: "Candidate statement",
            prompt:
              "Explain why you want to become a solicitor and how you would make use of Jones Day’s non-rotational training. Use one occasion when you actively sought responsibility, including the support you needed and how you obtained it.",
            checks: [
              "Make a specific connection to the training model.",
              "Show where you used your own initiative.",
              "Explain how you recognised when to seek support.",
              "Keep the entire statement within 300 words.",
            ],
            challenge:
              "How would you handle two lawyers giving you urgent work at the same time?",
            example:
              "When I offered to organise our society’s speakers, I asked the treasurer to review my first budget before committing funds. I learnt that taking ownership includes knowing when a second opinion matters.",
            words: 300,
          },
        ],
      },
    ],
  },
  {
    name: "Akin",
    aliases: ["Akin Gump", "Akin Gump Strauss Hauer & Feld"],
    routes: [
      {
        label: "London spring vacation scheme · 2027",
        sources: ["https://www.akingump.com/en/careers/uk-students"],
        application:
          "Connect your experience and achievements to your reasons for choosing Akin. Eligible applicants sit an untimed strengths assessment before application review. The recorded interview has four questions with up to three minutes to answer each.",
        stages: [
          "Online form",
          "Strengths assessment and application review",
          "Recorded interview",
          "Graduate recruitment phone interview",
          "London assessment centre with case, competency, group and written exercises",
          "Spring scheme and training programme interview",
        ],
        exercises: [
          {
            title: "From experience to firm choice",
            practiceWords: 450,
            prompt:
              "Choose an Akin practice and a public example of the work. Describe the problem facing the client, connect it to one achievement of your own and explain what you would want to learn working with two different practice groups.",
            checks: [
              "Identify the client’s objective and a constraint.",
              "Explain your contribution to the achievement.",
              "Show how the two groups could approach the same issue differently.",
            ],
            challenge:
              "Which aspect of the work would you want to discuss on a follow-up call?",
            example:
              "A restructuring caught my attention because time mattered as much as the amount owed. I would ask how a team prepares alternatives while negotiations are still open.",
          },
        ],
      },
    ],
  },
  {
    name: "Paul, Weiss",
    aliases: ["Paul Weiss Rifkind Wharton & Garrison"],
    routes: [
      {
        label: "London winter and spring vacation schemes · 2026/27",
        sources: [
          "https://www.paulweiss.com/careers/london-trainee-program/vacation-scheme",
          "https://www.paulweiss.com/careers/london-trainee-program/faqs",
        ],
        application:
          "Submit through the online portal. The firm describes interviews and assessments for shortlisted applicants, followed by training contract assessment during the scheme. Follow the invitation for the exact formats.",
        stages: [
          "Online application",
          "Interviews and assessments",
          "Vacation scheme with training contract assessment",
        ],
        exercises: [
          {
            title: "Defend a business decision",
            practiceWords: 500,
            prompt:
              "An investor can buy a supplier for £24m now or wait six months. A contract renewal would lift the price to £29m. Losing that contract would cut the price to £18m. The seller estimates a 60% renewal chance. Draft a note for an interview explaining the expected price, the limits of this comparison and what to investigate.",
            checks: [
              "Show the probability-weighted calculation.",
              "Separate expected price from the value of what is acquired.",
              "Identify one source of evidence beyond the seller’s estimate.",
            ],
            challenge:
              "What could be gained from negotiating a conditional price today?",
            example:
              "The expected price after six months is £24.6m. That £600,000 difference alone cannot settle the timing decision. The supplier’s future income also changes with the contract outcome.",
          },
        ],
      },
    ],
  },
  {
    name: "Milbank",
    aliases: [],
    routes: [
      {
        label: "London vacation schemes · 2027",
        sources: ["https://www.milbank.com/en/careers/london/faqs.html"],
        application:
          "Indicate a traditional or leveraged finance training contract preference on the vacation scheme form. Scheme participants are automatically considered for a contract. Milbank asks applicants to avoid AI-generated content throughout selection. Keep this exercise for independent practice.",
        stages: [
          "Vacation scheme application with track preference",
          "Selection for the scheme",
          "Training contract consideration at the end of the scheme",
        ],
        exercises: [
          {
            title: "Explain your choice of track",
            practiceWords: 400,
            prompt:
              "Compare the appeal of broader training with early specialisation in leveraged finance. Choose one route and explain how a specific experience led you there. Identify the cost of your choice and a question that would help you test it.",
            checks: [
              "Explain the practical difference between the routes.",
              "Use evidence from something you did.",
              "Acknowledge a benefit you would give up.",
            ],
            challenge:
              "What would make you change your preference after the scheme?",
            example:
              "I enjoyed comparing repayment schedules, but I also wanted to know why the buyer had chosen this acquisition. Exploring that second question would help me decide how early to specialise.",
          },
        ],
      },
    ],
  },
  {
    name: "Cleary Gottlieb Steen & Hamilton",
    aliases: ["Cleary Gottlieb", "Cleary"],
    routes: [
      {
        label: "London vacation schemes · 2026/27",
        sources: [
          "https://www.clearygottlieb.com/locations/london/legal-landing-page/vacation-schemes",
        ],
        application:
          "The scheme page requests a full CV with subject-level A-level or equivalent grades and available degree results. Check the live form for any extra documents. This exercise develops the experience section of that CV.",
        stages: [
          "CV and application",
          "Watson Glaser test",
          "Online interview with a training principal and senior associate",
          "In-person assessment day",
        ],
        exercises: [
          {
            title: "CV evidence and interview follow-up",
            practiceWords: 240,
            prompt:
              "Choose one university activity and one responsibility outside the classroom. Write two short CV bullets for each. Then expand one bullet into an interview answer about a difficult judgement. Keep a separate checklist of academic results to enter in the application.",
            checks: [
              "State what you did in the first few words of each bullet.",
              "Check every outcome against evidence you could explain aloud.",
              "Distinguish your own contribution from a shared result.",
            ],
            challenge:
              "What evidence would challenge your account of the outcome?",
            example:
              "I compared three supplier proposals on the same delivery schedule and flagged a hidden setup charge. In interview I would explain why the cheapest quoted price still looked attractive to another committee member.",
          },
        ],
      },
    ],
  },
];
