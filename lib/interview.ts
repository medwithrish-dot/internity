import { reasoningInterview } from "./reasoningInterview.ts";
export const questions = {
  Reasoning: reasoningInterview.map(([prompt]) => prompt),
  Behavioural: [
    "Tell me about a time you took the lead without a formal title.",
    "When have you set a higher standard for yourself than the brief required?",
    "Describe a time you changed course before anyone asked.",
    "How did you respond to feedback you initially disagreed with?",
    "Tell me about a deadline that conflicted with another commitment.",
    "Give an example of checking the accuracy of an important claim.",
    "Describe a choice between speed and quality.",
    "When did you have to own up to a mistake?",
    "How did you make a group task more inclusive?",
    "Tell me about a disagreement over how to split work.",
    "Describe an occasion when you spotted a risk early.",
    "When have you had to learn an unfamiliar tool quickly?",
    "How did you turn an ambiguous request into a clear task?",
    "Tell me about a time you asked for help. How did you choose when to ask?",
    "Describe how you prepared someone to take over your responsibilities.",
    "When have you used evidence to change a group decision?",
    "Give an example of making a technical idea clear to a beginner.",
    "When did you question a number that looked plausible?",
    "Describe how you dealt with an unhappy customer or student.",
    "Tell me about an idea that failed in its first version.",
    "What did you do when a teammate became unavailable?",
    "Describe an occasion when your assumptions proved wrong.",
    "When have you protected information that someone wanted you to share?",
    "Tell me about a time you helped a quieter person contribute.",
    "Give an example of challenging an unfair decision respectfully.",
    "How did you plan a project with limited money?",
    "Describe a time when you had to earn trust.",
    "When did you have to say no to a request?",
    "Describe an occasion when you found a simpler approach.",
    "What did you do when instructions changed at the last minute?",
    "Give an example of a task you improved after observing someone else.",
    "Describe a commitment you sustained over several months.",
    "Tell me about working with someone whose style differed from yours.",
    "How did you test whether your solution actually worked?",
    "Describe an occasion when you had to reconcile conflicting sources.",
    "Tell me about an unexpected question during a presentation.",
    "Describe a time you raised an issue despite being new to a team.",
    "How did you keep a repetitive task accurate?",
    "When did you choose to stop pursuing an idea?",
    "Tell me about an outcome that fell short of your target.",
    "How have you adjusted a plan to meet an accessibility need?",
    "Describe a time you had to give constructive feedback.",
    "What did you do after discovering a gap in your knowledge?",
    "Tell me about improving a process that other people relied on.",
    "Give an example of working independently without frequent supervision.",
    "Describe how you got useful feedback from a busy person.",
    "When have you tested an AI-generated claim before using it?",
    "Give an example of setting boundaries during a busy period.",
    "Describe a time you had to decide with incomplete data.",
    "When did you make a difficult trade-off between two worthwhile goals?",
    "Tell me about coordinating work across different timetables.",
    "How did you spot the underlying cause of a recurring problem?",
    "Tell me about a moment when listening changed your position.",
    "Describe how you recovered from missing an important detail.",
    "When did you use a small experiment before committing more resources?",
    "Give an example of sharing credit in a team.",
    "Describe how you handled a task you found intimidating.",
    "When did you help someone develop a new skill?",
    "Tell me about adapting a message for two different audiences.",
    "Describe a time when you recognised that a plan was no longer realistic.",
  ],
  Motivation: [
    "Tell me about yourself and why you are applying.",
    "What specific part of the role attracted you?",
    "What did you try to find out whether you would enjoy the work?",
    "Why this team over another in the same sector?",
    "Which industry development changed your interest in this role?",
  ],
  Strengths: [
    "Which tasks give you energy even when they are difficult?",
    "What do coursemates ask you for help with?",
    "Which skill would you like more opportunities to use?",
    "What sort of feedback helps you do your best work?",
    "Which responsibilities do you find hardest to delegate?",
  ],
  Technical: [
    "Revenue rises from £80,000 to £92,000. Explain the percentage change.",
    "How would you value £110 received in one year at a 10% annual discount rate?",
    "A project pays 18 points with probability 0.4 and loses 7 otherwise. Explain its expected value.",
    "How does collecting an existing invoice affect a balance sheet?",
    "Why might a mean misrepresent the usual waiting time?",
    "Why does a binary search require ordered input?",
    "An insurer has £80 claims and £15 expenses per £100 earned premium. Explain the combined ratio.",
    "Explain the difference between gross margin and mark-up.",
  ],
  Case: [
    "A café sells 200 lunches daily at £5 with £3 variable cost each. A £1 discount could lift volume by 30%. Would you recommend it?",
    "A library can spend £300 on 10 study chairs or on extending opening by 15 hours. What would you measure first?",
    "A service handles 300 calls per week. A new tool cuts each call from six minutes to four but costs £250 weekly. How would you decide?",
  ],
};
export const references = [
  "£12,000 change divided by the original £80,000 gives 15%.",
  "Divide £110 by 1.10 to get £100 today.",
  "0.4 × 18 − 0.6 × 7 gives 3 points. Explain why any single outcome can differ.",
  "Cash rises and receivables fall equally. Revenue has already been recognised.",
  "A small number of long waits can pull the mean upwards. Consider the median and tail separately.",
  "The order allows a comparison to eliminate one half. An unsorted list lacks that guarantee.",
  "Claims plus expenses divided by premium is 95%. This leaves £5 before other items.",
  "Margin divides gross profit by revenue. Mark-up divides it by cost.",
];
export const caseNotes = [
  "Contribution falls from £400 to £260 a day. Consider possible extra sales and capacity before recommending a test.",
  "Compare unmet seat demand with unmet demand outside opening hours. Consider staffing and recurring costs.",
  "The tool saves 600 minutes or ten hours. The time is worth £250 at £25 an hour if all saved time is usable.",
];
export const competencies = [
  "ownership",
  "adaptability",
  "communication",
  "reasoning",
  "collaboration",
  "motivation",
  "quality",
];
export type Coaching = {
  competency: string;
  rating: number | null;
  quote: string;
  rationale: string;
  nextStep: string;
  followUp: string;
};
export function validateFeedback(f: Coaching, answer: string) {
  if (
    !answer.trim() ||
    !f ||
    !competencies.includes(f.competency) ||
    ![f.quote, f.rationale, f.nextStep, f.followUp].every(
      (x) => typeof x === "string" && x.length < 700 && x.trim(),
    ) ||
    ![null, 1, 2, 3, 4, 5].includes(f.rating) ||
    !answer.includes(f.quote)
  )
    throw Error("Unsupported evidence");
  const start = answer.indexOf(f.quote);
  // Keep the evidence verbatim so its offsets still match the student's answer.
  const tidy = (text: string) =>
    text.replaceAll(String.fromCharCode(0x2014), "-");
  return {
    ...f,
    rationale: tidy(f.rationale),
    nextStep: tidy(f.nextStep),
    followUp: tidy(f.followUp),
    start,
    end: start + f.quote.length,
  };
}
