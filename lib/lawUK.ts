import type { LawFirm } from "./lawRoutes.ts";
export const uk: LawFirm[] = [
  {
    name: "CMS",
    aliases: ["CMS Cameron McKenna Nabarro Olswang", "CMS UK"],
    routes: [
      {
        label: "Training contract · England, Wales and Northern Ireland",
        sources: [
          "https://cmsemergingtalent.com/programmes/england-wales-ni/training-contract/",
        ],
        application:
          "Use the form to connect your education and experience to your reasons for choosing CMS. This route leads to a direct offer with CMS Academy before starting if successful.",
        stages: [
          "Online form",
          "Critical thinking test",
          "15-minute recorded interview",
          "Half-day assessment in person",
        ],
        exercises: [
          {
            title: "A reason to train at CMS",
            prompt:
              "Pick a decision a CMS client faced. Which part of your experience would help you contribute to the team, and what would you want to learn at the office you chose?",
            practiceWords: 350,
            checks: [
              "Check the matter and office against a dated firm source.",
              "Identify a specific decision rather than a practice area alone.",
              "Show how one action of yours would transfer to the work.",
            ],
            challenge:
              "How would you explain your interest without naming the client?",
            example:
              "A supply contract might make a launch date possible but restrict alternative suppliers. Explain which trade-off caught your eye, then use an example of weighing deadlines against flexibility.",
          },
        ],
      },
      {
        label: "Insight Programme · England 2027",
        sources: [
          "https://cmsemergingtalent.com/programmes/england-wales-ni/insight-programme/",
        ],
        application:
          "Explain your interests and motivation alongside education and work experience. The programme can lead to an earlier training contract assessment day. Eligibility depends on subject and year.",
        stages: [
          "Online form",
          "Critical thinking test",
          "15-minute recorded interview",
          "30-minute virtual interview",
        ],
        exercises: [
          {
            title: "A question for your insight week",
            prompt:
              "What would you like to find out about the work of a CMS solicitor during the week? Identify one thing you have already tried and a conversation you want to have.",
            practiceWords: 250,
            checks: [
              "Describe your starting assumption.",
              "Use an activity that tested it.",
              "Ask a question someone on a team could answer from experience.",
            ],
            challenge: "What would make you reconsider this career?",
            example:
              "After comparing two supplier proposals for a club, you might want to ask how trainees identify a term worth negotiating when the client is in a hurry.",
          },
        ],
      },
    ],
  },
  {
    name: "Baker McKenzie",
    aliases: ["Baker & McKenzie"],
    routes: [
      {
        label: "UK graduate application process",
        sources: [
          "https://uk-graduates.bakermckenzie.com/support/application-process/",
        ],
        application:
          "Prepare your academic history, roles, activities outside your studies and answers to the form questions. Check your programme invitation. The firm expects your own work.",
        stages: [
          "Application form",
          "Cognitive reasoning and situational judgement",
          "Recorded interview",
          "Group task and case interview at assessment centre",
        ],
        exercises: [
          {
            title: "Evidence of collaboration",
            prompt:
              "Choose an activity outside your degree. Describe how you changed the way a team made a decision, then explain how you would use that skill when teams in two offices need a common answer.",
            practiceWords: 300,
            checks: [
              "Explain the disagreement.",
              "Show your own intervention and an observable result.",
              "Apply the lesson to cross-office work.",
            ],
            challenge: "What did the other side see that you missed?",
            example:
              "A shared comparison sheet could expose that one group compared costs per month and the other per event. Show how agreeing on a basis changed the decision.",
          },
        ],
      },
      {
        label: "First Year Insight Scheme · London 2027",
        sources: [
          "https://uk-graduates.bakermckenzie.com/programmes/first-year-insight-scheme/",
        ],
        application:
          "This two-day event introduces departments and trainee work. The programme page describes the activities. Confirm the selection steps and any written limits in your form.",
        stages: [
          "Check eligibility and apply online",
          "If selected, workshops, group tasks and recruitment conversations",
        ],
        exercises: [
          {
            title: "Make the most of two days",
            prompt:
              "Which two teams would you like to learn about at Baker McKenzie? Explain what you expect them to do differently for the same business and what you would ask each team.",
            practiceWords: 200,
            checks: [
              "Name two distinct functions.",
              "Use one business objective.",
              "Explain how the answers could affect your next step.",
            ],
            challenge:
              "What would you ask in a one-to-one meeting with recruitment?",
            example:
              "For a retailer entering a market, compare choosing premises with recruiting a first team. Ask which facts each group would need before advising on timing.",
          },
        ],
      },
    ],
  },
  {
    name: "DLA Piper",
    aliases: [],
    routes: [
      {
        label: "UK Summer Internship · 2027",
        sources: [
          "https://careers.dlapiper.com/early-careers/europe/uk/summer-internship.html",
        ],
        application:
          "Start with the unassessed job preview. The form covers education and experience and requires a CV. The firm says no cover letter is needed. Shortlisted candidates may be invited to a virtual case.",
        stages: [
          "Realistic job preview",
          "Application and CV",
          "Online assessment",
          "Virtual case study if invited",
          "In-person assessment centre",
        ],
        exercises: [
          {
            title: "CV evidence for the internship",
            prompt:
              "Write three CV bullets for a single role or project. Show how you analysed information, explained it to someone and changed a decision. Use only results you can substantiate.",
            practiceWords: 120,
            checks: [
              "Begin each bullet with an action you took.",
              "Identify the audience and the decision affected.",
              "Cut unverified numbers and inflated titles.",
            ],
            challenge:
              "Which bullet would stand up best to detailed questioning?",
            example:
              "Compared supplier prices on a common unit basis. Flagged a delivery charge omitted from the headline price. Presented the revised shortlist to the committee. Add your own verified outcome.",
          },
        ],
      },
    ],
  },
  {
    name: "Addleshaw Goddard",
    aliases: [],
    routes: [
      {
        label: "UK placement scheme",
        sources: ["https://earlycareers.addleshawgoddard.com/apply/"],
        application:
          "The placement route includes an online simulation. Use the following as a judgement rehearsal. Check the form for the specific application fields.",
        stages: [
          "Form and critical thinking test",
          "Online simulation",
          "Assessment centre",
          "Placement and possible training contract offer",
        ],
        exercises: [
          {
            title: "Simulation · conflicting instructions",
            prompt:
              "A team lead asks for a two-page summary by 4 pm. At 3 pm the client sends a newer data file with no date and asks for a summary by 3.30. Draft your internal response and an outline of what you can deliver safely.",
            practiceWords: 300,
            checks: [
              "Identify who can resolve conflicting instructions.",
              "Check the file version before relying on it.",
              "Offer a realistic partial deliverable and timing.",
            ],
            challenge:
              "The team lead is unavailable. What can you do in the next five minutes?",
            example:
              "Ask the sender to confirm when the file was produced. Start a comparison against the agreed version while seeking a revised deadline. Mark figures that still need confirmation.",
          },
        ],
      },
    ],
  },
  {
    name: "Burges Salmon",
    aliases: [],
    routes: [
      {
        label: "Trainee application · UK",
        sources: [
          "https://www.burges-salmon.com/join-us/emerging-talent/trainee-application-and-faqs/",
        ],
        application:
          "A short motivation response follows two online assessments. Bring evidence of your exploration of the profession and the firm. The first assessment is untimed, with around 45 minutes suggested.",
        stages: [
          "Application form",
          "Emerging Talent Assessment",
          "Critical Reasoning Assessment",
          "Short written response",
          "Assessment centre",
        ],
        exercises: [
          {
            title: "How your view of the firm changed",
            prompt:
              "What did you do to investigate a career at Burges Salmon? Explain one finding that changed what you want from training and the next thing you would like to test.",
            practiceWords: 250,
            checks: [
              "Show an active research step.",
              "Explain why the finding matters to you.",
              "Replace praise with a specific contrast between expectations and evidence.",
            ],
            challenge: "Which other path did you seriously consider?",
            example:
              "Use a real practitioner discussion or a public matter. Identify the task you had underestimated, then explain how you explored that task further.",
          },
        ],
      },
    ],
  },
  {
    name: "Pinsent Masons",
    aliases: [],
    routes: [
      {
        label: "Vacation placement · England",
        sources: [
          "https://www.pinsentmasons.com/careers/early-talent/england/vacation-placement",
        ],
        application:
          "The firm asks for eligibility, education and relevant employment. Prepare for workplace decisions and recorded responses before an in-person selection day.",
        stages: [
          "Register and complete the form",
          "Blended assessment with judgement and video questions",
          "Interview, business simulation and case study",
          "Placement feedback informs the training decision",
        ],
        exercises: [
          {
            title: "Business simulation · client update",
            prompt:
              "A construction client can pay £24,000 to book an alternative supplier today. A delay costs £8,000 per day. The original supplier estimates two to five days of delay. Write a recommendation and a 30-second summary for your team.",
            practiceWords: 350,
            checks: [
              "Calculate the break-even delay.",
              "Explain the limits of the estimate.",
              "Identify a question that could reverse the recommendation.",
            ],
            challenge:
              "What if the alternative supplier cannot guarantee its start date?",
            example:
              "Three days of delay equals the booking cost. At two days the original route costs less, at five days the substitute could save £16,000 if it avoids all delay. Check reliability and other costs before committing.",
          },
        ],
      },
    ],
  },
  {
    name: "Government Legal Profession",
    aliases: ["GLP", "Government Legal Service"],
    routes: [
      {
        label: "Legal trainee scheme · UK",
        sources: [
          "https://www.gov.uk/guidance/government-legal-service-gls-legal-trainee-scheme-how-to-apply--2",
        ],
        application:
          "The form screens eligibility. The assessment centre includes a 60-minute written exercise and a panel interview. The exercise tests reasoning without assuming legal training.",
        stages: [
          "Form and situational judgement",
          "Verbal reasoning",
          "Critical reasoning",
          "Video interview",
          "Written task and panel interview",
        ],
        exercises: [
          {
            title: "Policy submission · access to grants",
            prompt:
              "A department has £120,000 for a one-year grant pilot. Option A funds 60 groups at £2,000 each, first come first served. Option B reserves £20,000 for application support and funds 50 groups at £2,000. Last year 30 of 100 interested groups did not finish the form. Their reasons are unknown. Advise a director on allocation, access, uncertainties and how to evaluate the pilot. Include a short executive summary.",
            practiceWords: 800,
            checks: [
              "Verify both budgets and quantify the trade-off.",
              "Explain what the dropout data cannot establish.",
              "Give a reasoned alternative and name a review measure.",
            ],
            challenge:
              "How would you defend your choice to an unsuccessful group?",
            example:
              "Both options use the budget. Funding support costs ten awards. Establish whether incomplete applications reflect a barrier that support could address. Compare completion rates and quality by group type, and include a review point.",
          },
        ],
      },
    ],
  },
];
