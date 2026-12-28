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
  return [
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
}
