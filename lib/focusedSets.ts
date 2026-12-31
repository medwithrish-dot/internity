import { lawPaper, lawInterview } from "./lawMocks.ts";
import { branchCases } from "./branchTasks.ts";
import { branchFor } from "./branches.ts";
import { subjectSkills } from "./subjectSkills.ts";
import { networkPuzzle } from "./networkPuzzles.ts";
import { puzzle } from "./logicPuzzles.ts";
import { assessmentSet } from "./mockQuestions.ts";
import {
  interviewSet as genericInterview,
  type MockPrompt,
} from "./mockInterviews.ts";
import { disciplines } from "./interviewDisciplines.ts";
import { challenge } from "./challenge.ts";
import { subjectProblem } from "./subjectProblem.ts";
import { subjectFor } from "./specialisms.ts";
import { randomFor, calc, shuffle, fmt } from "./mockItemsCore.ts";
import { directory } from "../app/learn/sectors/directory.ts";
import { careerCases } from "./planAssessment.ts";

function subject(role: string, id?: string) {
  return disciplines.find((d) => d.id === id && d.sector === role);
}
function task(id: string, set: number, video = false) {
  const r = randomFor(id + (video ? "/video" : "/paper"), set);
  // Use fresh inputs for the challenge in each new set.
  if (set % 2 === 0) return challenge(id, (video ? 251 : 201) + set / 2)!;
  if (subjectFor(id))
    return subjectProblem(id, (video ? 101 : 51) + Math.floor(set / 2));
  return careerCases(id, r)[Math.floor(set / 2) % 4];
}

export function focusedAssessment(role: string, set: number, focus?: string) {
  if (role === "law" && set > 100) return lawPaper(set);
  const base = assessmentSet(role, set),
    d = subject(role, focus);
  const slot = base.findIndex(
    (q) => q.skill === (set % 2 ? "Inductive logic" : "Deductive logic"),
  );
  if (slot >= 0)
    base[slot] =
      set % 3 === 0
        ? {
            ...networkPuzzle(Math.floor(set / 3) % 10, 500 + set),
            technical: false,
          }
        : puzzle((set * 7) % 20, 100 + set);
  const branch = branchFor(focus);
  if (branch && branch.role === role) {
    const random = randomFor(branch.id + "/paper", set);
    const exercise = branchCases(branch.id, 35 + set, 6 + (set % 7))[set % 2];
    const q = calc(random, exercise);
    const choices = shuffle(q.choices, random);
    const index = base.findIndex((t) => t.technical);
    base[index] = {
      ...q,
      skill: branch.name + " · " + q.skill,
      technical: true,
      choices,
      answer: choices.indexOf(q.choices[q.answer]),
    };
    return base;
  }
  if (!d) return base;
  const r = randomFor(d.id + "/options", set);
  const q = calc(r, task(d.id, set));
  const choices = shuffle(q.choices, r);
  const replace = base.findIndex((item) => item.technical);
  base[replace] = {
    ...q,
    technical: true,
    choices,
    answer: choices.indexOf(q.choices[q.answer]),
    skill: d.name + " · " + q.skill,
    explanation: d.name + " · " + q.explanation,
  };
  const related = subjectSkills(role, d.id, r, "Case " + set);
  const original = base.map((item) => item.skill);
  const different = related.filter((item) => !original.includes(item.skill));
  const follow = base.findIndex((item, i) => item.technical && i !== replace);
  if (different.length) base[follow] = different[set % different.length];
  return base;
}
export function interviewSet(
  role: string,
  set: number,
  company: string,
  focus?: string,
): MockPrompt[] {
  if (role === "law" && set > 100)
    return lawInterview(set, company, subject(role, focus)?.name);
  const base = genericInterview(role, set, company),
    d = subject(role, focus);
  const branch = branchFor(focus);
  if (branch && branch.role === role) {
    const [, prompt, value, working] = branchCases(
      branch.id,
      140 + set,
      6 + (set % 7),
    )[(set + 1) % 2];
    base[0] = {
      ...base[0],
      topic: branch.name,
      followUp:
        "How does your experience prepare you for " + branch.focus + "?",
    };
    base[3] = {
      ...base[3],
      topic: branch.name,
      prompt,
      followUp:
        "How would you explain the result and one limitation to the team?",
      criteria: [
        ...base[3].criteria.slice(0, 3),
        working + " = " + fmt(value) + ".",
      ],
    };
    return base;
  }
  if (!d) return base;
  const [skill, prompt, value, working] = task(d.id, set, true);
  const firm = directory[d.sector].find(
    (e) => e.name.toLowerCase() === company.trim().toLowerCase(),
  );
  base[0] = {
    ...base[0],
    topic: d.name,
    prompt:
      base[0].prompt + " Relate your answer to " + d.name.toLowerCase() + ".",
    followUp: firm
      ? "Which detail from " +
        firm.name +
        "’s own recruitment material informed your preparation?"
      : base[0].followUp,
  };
  const [probe, reference] =
    d.technical[Math.floor(set / 2) % d.technical.length];
  if (set % 3 === 1) base[1] = { ...base[1], followUp: d.experience[0] };
  if (set % 3 === 2) base[2] = { ...base[2], followUp: d.case[0] };
  if (set % 2 === 0)
    base[3] = {
      ...base[3],
      topic: skill,
      prompt:
        "Explain this " +
        d.name.toLowerCase() +
        " calculation to a colleague. " +
        prompt,
      followUp:
        "Which assumption is most important, and how could you check it?",
      criteria: [
        base[3].criteria[0],
        base[3].criteria[1],
        working + " = " + fmt(value) + ".",
        base[3].criteria[3],
      ],
    };
  else
    base[3] = {
      ...base[3],
      followUp: probe,
      criteria: [...base[3].criteria.slice(0, 3), reference],
    };
  if (firm && set % 5 === 1)
    base[4] = {
      ...base[4],
      prompt: "Imagine you’re working at " + firm.name + ". " + firm.task,
      followUp: "What would you verify before anyone relied on your answer?",
      criteria: [
        "Made a clear recommendation or named the next step.",
        "Explained a relevant constraint on the decision.",
        "Identified one assumption to check with a colleague.",
        "Named a concrete source or test that could change my answer.",
      ],
    };
  return base;
}
