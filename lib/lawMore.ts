import type { LawFirm } from "./lawRoutes.ts";
export const more: LawFirm[] = [
  {
    name: "Norton Rose Fulbright",
    aliases: ["NRF"],
    routes: [
      {
        label: "London vacation schemes · spring and summer 2027",
        sources: [
          "https://www.nortonrosefulbright.com/en-gb/graduates/opportunities/vacation-scheme",
          "https://www.nortonrosefulbright.com/en-gb/graduates/your-application-journey",
        ],
        application:
          "Prepare a dated CV including non-legal work and a separate cover letter. Connect your programme choice to one of the firm’s competencies. Confirm length and file requirements on the form.",
        stages: [
          "Online application and a task-based Arctic Shores assessment",
          "Application review after the test threshold, then a recorded video interview",
          "Assessment centre with a timed case presentation, group negotiation and partner interview",
        ],
        exercises: [
          {
            title: "Make the case for your placement",
            practiceWords: 500,
            prompt:
              "Choose one kind of project where several organisations must share the risks. Write a cover letter explaining the client problem that interests you, a contribution you could make and what you want to learn on the scheme. Support it with one real example from your CV.",
            checks: [
              "Anchor your interest in one checked example of the firm’s work.",
              "Give the client a concrete commercial objective.",
              "Show how a specific action of yours demonstrates a relevant competency.",
            ],
            example:
              "A late change to a power project could leave the developer paying contractors before it earns a penny. I would want to understand how the team checks which deadlines move together.",
            challenge:
              "What specific question would you ask the partner supervising that project?",
          },
          {
            title: "A delayed connection",
            practiceWords: 350,
            prompt:
              "Prepare speaking notes for a case presentation. A site needs power in eight weeks. The standard connection costs £90,000 and takes eleven weeks. A faster option costs £132,000 and takes seven weeks. Each week of delay costs £16,000. Recommend a route and identify what to negotiate.",
            checks: [
              "Compare the whole cost of each route.",
              "Explain the value of the one-week buffer.",
              "Name a concession and a fallback.",
            ],
            example:
              "Three weeks late adds £48,000, taking the standard route to £138,000. The faster option saves £6,000 on these estimates. I would ask for evidence of the seven-week delivery date.",
            challenge:
              "How would one week of free temporary power affect your choice?",
          },
        ],
      },
    ],
  },
  {
    name: "Osborne Clarke",
    aliases: ["OC"],
    routes: [
      {
        label: "UK vacation scheme and training contract · 2026–27",
        sources: ["https://join.osborneclarke.com/apply"],
        application:
          "Explain your motivation on the online form and draw on interests beyond your degree. The firm permits light editing of your own text with AI at this stage only. Keep all later assessments independent.",
        stages: [
          "Online verbal and deductive reasoning tests",
          "Virtual assessment centre with a commercial interview",
          "In-person group discussion, partner interview and Watson Glaser test",
        ],
        exercises: [
          {
            title: "Defend an investment decision",
            practiceWords: 350,
            prompt:
              "Prepare for a commercial discussion. A client wants to install electric charging points at ten sites. Each site needs 30 daily sessions to break even. Demand estimates range from 12 to 65, with an average of 34. Decide what the figures justify and how to test your view before committing.",
            checks: [
              "Distinguish the average from each site’s result.",
              "Identify a missing assumption about costs or usage.",
              "Propose a pilot and explain how its outcome would change the decision.",
            ],
            example:
              "An average of 34 leaves little headroom. If the busiest site has limited capacity, forecast demand there may never become paid sessions. I would compare served sessions and queue lengths across contrasting sites.",
            challenge:
              "What is the strongest argument for installing at every site now?",
          },
        ],
      },
      {
        label: "UK insight scheme · 2026–27",
        sources: ["https://join.osborneclarke.com/insight-scheme"],
        application:
          "The two-day scheme is aimed at first-year law and second-year non-law students. Check the insight form for selection requirements. The programme description focuses on research and meeting the team.",
        stages: [
          "Apply for the insight scheme through its own listing",
          "On the scheme, practise legal research and meet trainees, partners and recruiters",
        ],
        exercises: [
          {
            title: "Plan a research conversation",
            practiceWords: 200,
            prompt:
              "Pick a business issue raised in a recent Osborne Clarke article. Identify a client question it helps answer and a question you would take to a trainee after reading it.",
            checks: [
              "Name the article and its date.",
              "Describe a specific decision the client faces.",
              "Ask about work a trainee could do to narrow the uncertainty.",
            ],
            example:
              "A summary of a proposed policy change may tell the client what is being debated. I would ask how the trainee checks whether the proposal has moved since publication.",
            challenge: "Which original document would you open first?",
          },
        ],
      },
    ],
  },
  {
    name: "Mishcon de Reya",
    aliases: ["Mishcon", "MDR"],
    routes: [
      {
        label: "London vacation scheme · spring and summer 2027",
        sources: ["https://www.mishcon.com/graduates/faqs"],
        application:
          "Start with academic details, experience and achievements. The firm explores motivation in a Bright Apply virtual conversation. Use the writing space for short rehearsal notes. This scheme is the route to trainee recruitment.",
        stages: [
          "Bright Apply interview covering personal examples and motivation",
          "Untimed judgement assessment including scenarios, numbers and verbal reasoning",
          "Individual case presentation and interview with a senior lawyer and a People Team representative",
          "On the scheme, expect assessment of collaboration, a group task and prepared activities",
        ],
        exercises: [
          {
            title: "Rehearse a follow-up conversation",
            practiceWords: 180,
            prompt:
              "Make three brief notes about a time you questioned a familiar way of working. Practise aloud how you persuaded someone to try a change and what the experience makes you curious about at Mishcon.",
            checks: [
              "Explain the problem from someone else’s perspective.",
              "Name a decision you personally influenced.",
              "Connect a verified detail about the firm to a genuine learning goal.",
            ],
            example:
              "The numbers look better after the change, but I would explain what the team initially worried about and the small trial that won them over.",
            challenge: "What did the person who disagreed with you get right?",
          },
        ],
      },
    ],
  },
  {
    name: "RPC",
    aliases: ["Reynolds Porter Chamberlain"],
    routes: [
      {
        label: "London summer scheme · 2027",
        sources: [
          "https://www.rpclegal.com/careers/early-talent/uk/uk-summer-schemes/",
        ],
        application:
          "The summer scheme is RPC’s main London trainee route. Start with the online form. Prepare examples for the separate online early talent assessment.",
        stages: [
          "Online exercises covering behaviour, problem solving and motivation",
          "In-person assessment day in January or February",
          "Two-week summer scheme in London",
        ],
        exercises: [
          {
            title: "Explain a difficult priority call",
            practiceWords: 250,
            prompt:
              "A client asks for a plain-English update in 30 minutes. A colleague flags a potentially misleading figure in your draft, but the analyst is in a meeting. Outline your first three actions and draft two sentences for the client.",
            checks: [
              "Protect the client from relying on an unchecked figure.",
              "Give the colleague a clear role.",
              "Name when the client will hear back.",
            ],
            example:
              "We have completed the timeline check. We are reconciling one estimate against the underlying records and will update you by 3 pm.",
            challenge:
              "What would you do if the client insisted on the figure immediately?",
          },
        ],
      },
      {
        label: "London direct training contract · 2029 intake",
        sources: [
          "https://www.rpclegal.com/careers/early-talent/uk/training-contract/london-training-contract/",
        ],
        application:
          "The published direct application window runs from 15 March to 21 June 2027. Use the direct training contract form and check the current intake before applying.",
        stages: [
          "Online application form",
          "Early talent assessment testing motivation, behaviour and problem solving",
          "In-person assessment day in August",
        ],
        exercises: [
          {
            title: "Evidence for the direct route",
            practiceWords: 300,
            prompt:
              "Prepare an account of what you have already done to understand trainee work in London. Focus on one part of RPC’s practice, a client problem and an experience that tested your interest.",
            checks: [
              "Give a researched reason for this office.",
              "Describe work you have tried or observed.",
              "Identify a skill you still need to develop.",
            ],
            example:
              "After observing a dispute, I compared a witness timeline with the documents and saw how a single missing date could alter the next question.",
            challenge:
              "Which part of this work might you find repetitive, and how would you keep it accurate?",
          },
        ],
      },
    ],
  },
  {
    name: "Dentons",
    routes: [
      {
        label: "London and Milton Keynes vacation scheme · April 2027",
        sources: [
          "https://ukime-earlycareers.dentons.com/p/1",
          "https://ukime-earlycareers.dentons.com/p/11",
        ],
        application:
          "The short form covers studies, activities and work. Choose your location carefully. Dentons describes one application per year and says the location cannot be changed after submission.",
        stages: [
          "Online assessment",
          "Live virtual interview on experience, strengths and motivation",
          "Assessment centre with written work, case analysis and interview",
          "Two weeks of assessed work and a final reflective interview",
        ],
        exercises: [
          {
            title: "Write a recommendation for a client",
            practiceWords: 800,
            prompt:
              "A retailer can launch in three cities next month for £240,000 or test one city for £95,000. Full launch is expected to earn £290,000 before launch costs. The pilot should earn £100,000 before costs and can be expanded for a further £190,000. Expansion would delay the other cities by eight weeks. The board has £250,000 available today. Write an internal note weighing the routes. Explain what you would ask about funding, customer demand and supplier commitments. Finish with a short client email recommending the next action.",
            checks: [
              "Separate projected earnings from committed costs.",
              "Explain why a staged launch needs a new funding decision.",
              "Identify an assumption that would reverse your advice.",
              "Give the client a clear action without repeating the whole note.",
            ],
            example:
              "The pilot protects cash today but brings the combined setup cost to £285,000. Before recommending expansion I would check when pilot receipts arrive and whether the supplier will hold the quoted price.",
            challenge:
              "Which part of the recommendation would you revisit if the supplier gave an eight-week price guarantee?",
          },
        ],
      },
    ],
  },
];
