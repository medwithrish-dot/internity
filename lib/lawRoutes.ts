import { city } from "./lawCity.ts";
import { us } from "./lawUS.ts";
import { more } from "./lawMore.ts";
import { uk } from "./lawUK.ts";
export type LawExercise = {
  title: string;
  prompt: string;
  words?: number;
  characters?: number;
  practiceWords?: number;
  checks: string[];
  challenge: string;
  example: string;
};
export type LawRoute = {
  label: string;
  sources: string[];
  application: string;
  stages: string[];
  exercises: LawExercise[];
};
export type LawFirm = { name: string; aliases?: string[]; routes: LawRoute[] };
const hlc: LawFirm = {
  name: "Hogan Lovells",
  aliases: ["Hogan Lovells Cadwalader", "HLC"],
  routes: [
    [
      "Lift Off",
      "An application also covers spring or summer scheme consideration. A Lift Off offer includes a place at a vacation scheme assessment centre.",
      [
        "Choose a cycle and route",
        "Apply for Lift Off",
        "If offered a place, discuss scheme timing and prepare for the assessment centre",
      ],
      "First exposure",
      "What client problem would you like to see a trainee work on? Give a question you could answer by observing a meeting and one that would require further research.",
      "In a product recall I would listen for who can approve a communication. The distribution contract would tell me which party must send it.",
    ],
    [
      "Vacation scheme",
      "The firm recommends this route if you have limited relevant work experience. Successful scheme applicants interview for a training contract before the scheme ends.",
      [
        "Check eligibility for your chosen scheme",
        "Apply and follow the assessment invitation",
        "Vacation scheme and training contract interview",
      ],
      "Feedback on the scheme",
      "Describe a time you revised a piece of work after a challenge. Which part of the feedback would you use on a client matter?",
      "A teammate noticed that my summary mixed confirmed orders and forecasts. I separated both totals and put the decision on the first line.",
    ],
    [
      "London training contract",
      "The firm encourages applicants with relevant professional experience to consider the direct route. Check the vacancy for the current selection format.",
      [
        "Check experience and office requirements",
        "Apply for the direct route",
        "Use the assessment instructions in your invitation",
      ],
      "Readiness to train",
      "Choose a decision you helped make in a professional setting. What did you do, who relied on it and how would that experience help a London trainee?",
      "When two teams used different cut-off dates I reconciled their reports before a funding meeting. I would confirm the effective date of figures in a transaction summary.",
    ],
  ].map(([label, application, stages, title, prompt, example]) => ({
    label: String(label),
    application: String(application),
    stages: stages as string[],
    sources: [
      "https://ukearlycareers.hlc.com/contact-us/faq",
      "https://ukearlycareers.hlc.com/what-we-offer/london-training-contract",
    ],
    exercises: [
      {
        title: String(title),
        prompt: String(prompt),
        practiceWords: 300,
        example: String(example),
        checks: [
          "Name a specific task and the person who needs it.",
          "Distinguish what you know from what you would verify.",
          "Explain how this prepares you for the selected route.",
        ],
        challenge:
          "What evidence would a supervisor ask for before relying on your account?",
      },
    ],
  })),
};
export const lawFirms = [...city, ...us, ...more, ...uk, hlc].sort((a, b) =>
  a.name.localeCompare(b.name, "en-GB"),
);
function firmKey(s: string) {
  return s
    .normalize("NFD")
    .toLowerCase()
    .replace(/\b(and|llp|llc|limited)\b/g, "")
    .replace(/[^a-z0-9]/g, "");
}
export function lawFirm(company: string) {
  const key = firmKey(company);
  if (!key) return;
  return lawFirms.find((f) =>
    [f.name, ...(f.aliases ?? [])].some((n) => firmKey(n) === key),
  );
}
export function lawRoute(company: string, selection?: string) {
  const firm = lawFirm(company);
  if (!firm) return;
  const i = Number(selection);
  const index = Number.isInteger(i) && i >= 0 && i < firm.routes.length ? i : 0;
  return { firm, index, route: firm.routes[index] };
}
