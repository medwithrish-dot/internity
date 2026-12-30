import { lawRoute } from "./lawRoutes.ts";
import { writingProfile } from "./firmWriting.ts";
import { planQuery, type Career } from "./careerPaths.ts";
import { coaching } from "./planCoaching.ts";
import { randomFor } from "./mockItemsCore.ts";
import { assessmentSet } from "./mockQuestions.ts";
import { planAssessment } from "./planAssessment.ts";
import type { PlanStep } from "./planProgress.ts";
import { fields } from "../app/mocks/paths.ts";

export type Task = {
  id: Exclude<PlanStep, "oa" | "video">;
  title: string;
  time: string;
  instruction: string;
  activity: string;
  links: [string, string][];
  debrief?: string;
};

// Keep the Starter and both assigned papers distinct, even where one career
// draws on a neighbouring mock family. Tests are deterministic for repeat visits.
export function recommendedSets(
  career: Career,
  company: string,
  count: 2 | 10 = 2,
) {
  const starter = planAssessment(career, company);
  const used = new Set(starter.map((q) => q.prompt));
  const start =
    randomFor(career.id + "/" + company.toLowerCase(), 1)(0, 32) * 3 + 1;
  const selected: number[] = [];
  for (let i = 3; i < 100 && selected.length < count; i++) {
    const n = ((start - 1 + i) % 100) + 1;
    const paper = assessmentSet(career.role, n);
    if (paper.some((q) => used.has(q.prompt))) continue;
    selected.push(n);
    paper.forEach((q) => used.add(q.prompt));
  }
  // Prefer fresh prompts. When a family repeats a stem, avoid repeating a paper.
  if (selected.length < count)
    for (let i = 3; i < 100 && selected.length < count; i++) {
      const candidate = ((start - 1 + i) % 100) + 1;
      if (!selected.includes(candidate)) selected.push(candidate);
    }
  return selected;
}

export function assignments(
  career: Career,
  company: string,
  premium: boolean,
  selection?: string,
): Task[] | null {
  if (!premium) return null;
  const tips = coaching[career.id];
  const firm = company || "your target employer";
  const [a, b] = recommendedSets(career, company);
  const mock = (set: number, mode = "test") => {
    const params = new URLSearchParams({
      role: career.role,
      fromPlan: career.id,
      set: String(set),
      mode,
    });
    if (company) params.set("company", company);
    return "/mocks?" + params.toString();
  };
  const label = (n: number) => "Set " + String(n).padStart(2, "0");
  const tasks: Task[] = [
    {
      id: "cv",
      title: "Tailor your CV",
      time: "25 min",
      instruction:
        "Read the vacancy at " +
        firm +
        ". Pick two requirements and underline the evidence for each on your CV. If one is missing, try this exercise first.",
      activity: tips.cv,
      links: [
        [
          "Open CV workshop",
          "/learn/cv" + planQuery(career.id, company) + "#tailor",
        ],
        ["Track the application", "/applications"],
      ],
    },
    {
      id: "mocks",
      title: "Practise under time pressure",
      time: "Two sessions",
      instruction:
        "Use the " +
        fields[career.role] +
        " library to work on " +
        career.focus +
        ". Each paper has 12 questions. Choose the timed option when you’re ready.",
      activity:
        "Do " +
        label(a) +
        " timed. Write down one calculation error and one slow decision, then practise the weaker skill in the lab. Try " +
        label(b) +
        " the next day and compare your results.",
      links: [
        [label(a), mock(a)],
        career.lab,
        [label(b), mock(b)],
        ["Technical practice sets", "/practice/drills?role=" + career.role],
      ],
    },
    {
      id: "interviews",
      title: "Rehearse a recorded interview",
      time: "20 min",
      instruction:
        "Try the five questions in " +
        label(a) +
        ". For motivation, connect something specific you found about " +
        firm +
        " to a project you enjoyed. Then practise this follow-up in your own words.",
      activity: tips.interview,
      links: [
        ["Video " + label(a), mock(a, "video")],
        ["Recorded interview guide", "/guides/video-hirevue"],
      ],
    },
    {
      id: "centre",
      title: "Run an assessment centre case",
      time: "15 min",
      instruction:
        "Spend five minutes deciding what to recommend. Present it in 90 seconds, then argue the opposite case. In a group, invite a different view before you settle on an answer.",
      activity: tips.exercise,
      debrief: tips.debrief,
      links: [["Assessment centre guide", "/guides/assessment-centres"]],
    },
    {
      id: "final",
      title: "Prepare for the final interview",
      time: "15 min",
      instruction:
        "Find one recent project from " +
        firm +
        " and identify a decision the team had to make. Bring one question about how the team judged success.",
      activity:
        "Explain why you want to work in " +
        career.name.toLowerCase() +
        ". Use a real example to show what you would contribute, then describe one part of the job you still need to learn.",
      links: [
        ["Final interview guide", "/guides/final-interviews"],
        ["Rehearse a story", "/interviews/stories"],
      ],
    },
  ];
  if (career.role === "law") {
    const match = lawRoute(company, selection);
    const workshop =
      "/plan/law" +
      planQuery(career.id, company) +
      (match ? "&route=" + match.index : "") +
      "&task=";
    const [writing, tests, interviews, centre, final] = tasks;
    writing.title = "Research the firm and draft your answers";
    writing.time = "Two sessions";
    writing.instruction =
      "Check the form for " +
      firm +
      ". Draft a separate answer for each prompt it includes. Connect one matter to your practice area, then check your CV supports each claim.";
    writing.links.push(
      ["Why this firm?", workshop + "why-firm"],
      ["Choose two seats", workshop + "seat"],
      ["Commercial awareness", workshop + "development"],
    );
    tests.title = "Practise critical thinking and judgement";
    tests.instruction =
      "Check the assessment named in the invitation. For critical thinking, separate facts from assumptions. For a workplace scenario, decide what you can handle and when to involve a supervisor.";
    tests.activity =
      "Try " +
      label(a) +
      " and explain one wrong answer. Test the same reasoning in " +
      label(b) +
      " the next day. If your firm uses an inbox task, practise prioritising two competing deadlines.";
    tests.links = [
      [label(a), mock(a)],
      ["Critical thinking", "/learn/sectors/law#practice"],
      ["Inbox exercise", workshop + "inbox"],
      [label(b), mock(b)],
    ];
    interviews.links.push(
      ["Rehearse your feedback story", workshop + "feedback"],
      ["Explain a client issue", workshop + "technical"],
    );
    centre.time = "20 or 60 min";
    centre.title = "Write a board memo or pitch a recommendation";
    centre.instruction =
      "Choose a timed brief. Identify the client’s objective and rank the evidence. Defend your decision when the partner changes one fact. For an extra case, try the scenario below.";
    centre.links.unshift(
      ["Board memo", workshop + "board"],
      ["Group pitch", workshop + "panel"],
    );
    const profile = writingProfile(company);
    if (profile) {
      centre.time = "25 min + two follow-ups";
      centre.title = profile.title + " · " + profile.name;
      centre.instruction =
        profile.guide +
        " Start with the case, revise your answer when the facts change, then hand over two matters.";
      centre.links.unshift(
        [profile.title, workshop + "firm-case"],
        ["Revise your advice", workshop + "firm-update"],
        ["Hand over both matters", workshop + "firm-handover"],
        ["Extended analysis · 900 words", workshop + "firm-analysis"],
      );
    }
    if (match) {
      const { route, index } = match;
      writing.title = route.label;
      writing.instruction =
        "Check the latest invitation from " + firm + ". " + route.application;
      writing.activity =
        "Prepare for " +
        route.stages.join(" → ") +
        ". Use the current invitation to confirm which steps apply.";
      writing.links = [
        ...route.exercises.map((e, i): [string, string] => [
          e.title,
          workshop + "programme-" + index + "-" + i,
        ]),
        ["Use my own form", workshop + "own-form"],
      ];
      centre.instruction =
        "Optional practice. Check which activities your programme includes before choosing a case.";
      tests.title = "Extra reasoning and judgement practice";
      interviews.title = "Optional interview rehearsal";
    }
    final.title = "Prepare for HR, trainee and partner conversations";
    final.instruction =
      "Practise explaining one claim from your application to HR. Ask a trainee about responsibility on a live matter. Prepare to defend your view of a business story with a partner.";
    final.links.push(
      ["Respond to a scope change", workshop + "change"],
      ["Defend your practice area", workshop + "practice"],
    );
  }
  return tasks;
}
