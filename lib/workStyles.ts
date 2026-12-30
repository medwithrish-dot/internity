export const topics = [
  [
    "Ownership",
    "Work with others",
    "Own a task",
    "When did input from someone else change your decision?",
    "How did you make your own contribution clear?",
  ],
  [
    "Uncertainty",
    "Gather evidence",
    "Test an idea",
    "What evidence would make you stop and change course?",
    "When did you have enough evidence to act?",
  ],
  [
    "Priorities",
    "Protect a plan",
    "Adapt quickly",
    "Which deadline or dependency still needed protecting?",
    "What change would justify revisiting your plan?",
  ],
  [
    "Communication",
    "Reflect first",
    "Talk it through",
    "How did you make room for a quieter colleague?",
    "When did you bring others into your thinking?",
  ],
  [
    "Quality",
    "Check the detail",
    "Look at the whole",
    "Which detail could have changed your conclusion?",
    "How did you check that the work solved the right problem?",
  ],
  [
    "Learning",
    "Use a known method",
    "Explore alternatives",
    "How did you compare your approach with the existing method?",
    "When did a familiar method fall short?",
  ],
] as const;

// Two observations per dimension in each form. The second pair reverses poles.
export const forms = [
  {
    name: "Joining a team",
    pairs: [
      [
        "I prefer solving a problem with a teammate.",
        "I prefer taking responsibility for a piece of work myself.",
      ],
      [
        "I read the background papers before suggesting a change.",
        "I sketch a possible solution to find out what I need to learn.",
      ],
      [
        "I set aside uninterrupted time for my main task.",
        "I leave space in my day for requests from the team.",
      ],
      [
        "I write down my questions before a meeting.",
        "I develop my questions as I listen to people talk.",
      ],
      [
        "I start a handover by checking individual tasks.",
        "I start by looking at how the pieces fit together.",
      ],
      [
        "I follow a colleague’s example for a new task.",
        "I try my own approach and compare it with theirs.",
      ],
      [
        "I like being the named owner of a deliverable.",
        "I like sharing decisions throughout a project.",
      ],
      [
        "I learn a new system by trying a small task.",
        "I learn a new system by reading the instructions.",
      ],
      [
        "I switch between tasks as teammates need me.",
        "I finish a block of work before picking up a new request.",
      ],
      [
        "I ask someone to talk through a confusing brief.",
        "I make notes on the brief before asking for help.",
      ],
      [
        "I notice gaps between workstreams first.",
        "I notice missing details within a workstream first.",
      ],
      [
        "I look for a quicker way through a routine task.",
        "I build speed by repeating a proven routine.",
      ],
    ],
  },
  {
    name: "A client deadline",
    pairs: [
      [
        "I divide the work with a colleague as soon as the brief arrives.",
        "I like drafting the first version myself.",
      ],
      [
        "I ask for more examples of what the client wants.",
        "I send a rough outline for the client to react to.",
      ],
      [
        "I protect the review time we agreed at the start.",
        "I move review slots as the client’s needs change.",
      ],
      [
        "I prefer sending a considered written update.",
        "I prefer a quick call to discuss progress.",
      ],
      [
        "I check the figures before reading the recommendation.",
        "I read the recommendation before checking the figures.",
      ],
      [
        "I use the team’s usual presentation structure.",
        "I try a different structure for this audience.",
      ],
      [
        "I prefer answering questions about my own analysis.",
        "I prefer answering with a colleague who brings another perspective.",
      ],
      [
        "I test a proposed change on one page of the report.",
        "I compare similar reports before deciding what to change.",
      ],
      [
        "I adjust the order of work when new feedback arrives.",
        "I collect feedback for the next scheduled review.",
      ],
      [
        "I work through objections in conversation.",
        "I think through objections before replying.",
      ],
      [
        "I check that the report answers the client’s question first.",
        "I trace each important claim back to a source first.",
      ],
      [
        "I enjoy finding a new way to explain a difficult point.",
        "I use an explanation that has worked with similar clients.",
      ],
    ],
  },
  {
    name: "Making decisions",
    pairs: [
      [
        "I seek a second perspective before choosing a route.",
        "I form my own recommendation before asking others.",
      ],
      [
        "I compare previous outcomes before forecasting.",
        "I run a small trial to estimate the likely outcome.",
      ],
      [
        "I use the criteria agreed at the outset.",
        "I revisit the criteria as new information arrives.",
      ],
      [
        "I prefer time to think before a vote.",
        "I prefer debating the options before a vote.",
      ],
      [
        "I examine the assumptions behind each estimate.",
        "I compare the likely effect of each option on the team.",
      ],
      [
        "I start with a decision framework I trust.",
        "I design criteria around the particular problem.",
      ],
      [
        "I volunteer to make the final call within my remit.",
        "I work towards a decision the group can own.",
      ],
      [
        "I use a reversible decision to learn what works.",
        "I narrow the uncertainty before choosing a direction.",
      ],
      [
        "I reopen decisions when a useful new option emerges.",
        "I give the current option time to prove itself.",
      ],
      [
        "I invite objections as I explain my thinking.",
        "I circulate a written rationale for people to consider.",
      ],
      [
        "I compare the longer-term consequences first.",
        "I check the most sensitive inputs first.",
      ],
      [
        "I look for a different way to rank the options.",
        "I use the same method across decisions to make them comparable.",
      ],
    ],
  },
  {
    name: "Feedback and change",
    pairs: [
      [
        "I work with a colleague on a development goal.",
        "I take charge of my own development plan.",
      ],
      [
        "I ask for specific examples before changing how I work.",
        "I try a small adjustment straight after receiving feedback.",
      ],
      [
        "I keep a regular schedule for reviewing progress.",
        "I review my progress when something important changes.",
      ],
      [
        "I prefer reading comments before discussing them.",
        "I prefer hearing feedback in a conversation.",
      ],
      [
        "I focus first on the specific correction someone suggests.",
        "I focus first on the pattern behind the feedback.",
      ],
      [
        "I practise a technique recommended by my supervisor.",
        "I experiment with different ways to improve.",
      ],
      [
        "I work through revisions alone before sharing them.",
        "I invite a teammate to work on revisions with me.",
      ],
      [
        "I try a change for a week and compare the results.",
        "I collect examples of good practice before deciding what to try.",
      ],
      [
        "I adapt my goals as I discover new strengths.",
        "I complete one development goal before setting another.",
      ],
      [
        "I talk through a setback while it is fresh.",
        "I reflect on a setback before discussing it.",
      ],
      [
        "I assess improvement across the project as a whole.",
        "I compare individual pieces of work before and after feedback.",
      ],
      [
        "I enjoy testing a new way of running a review.",
        "I prefer a familiar review process so progress is easy to compare.",
      ],
    ],
  },
];
export function profile(answers: number[]) {
  return topics.map(([title, left, right, askLeft, askRight], i) => {
    const a = answers[i] - 4,
      b = 4 - answers[i + 6],
      mean = (a + b) / 2;
    return {
      title,
      lean: mean === 0 ? "Balanced" : mean < 0 ? left : right,
      ask: mean < 0 ? askLeft : askRight,
      split: a * b < 0,
      mean,
    };
  });
}
