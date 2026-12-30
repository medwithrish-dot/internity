import type { Career } from "./careerPaths.ts";
import type { Brief } from "./lawBriefs.ts";
import { lawRoute } from "./lawRoutes.ts";

export function writingExercises(
  c: Career,
  company: string,
  selection?: string,
): Brief[] {
  const match = lawRoute(company, selection);
  const specific: Brief[] = match
    ? match.route.exercises.map((e, i) => {
        const limit = e.characters ?? e.words ?? e.practiceWords!;
        const words = e.characters ? limit / 6 : limit;
        return {
          id: "programme-" + match.index + "-" + i,
          group: "Programme practice",
          title: e.title,
          prompt: e.prompt,
          limit,
          unit: e.characters ? "characters" : "words",
          published: !!(e.characters || e.words),
          minutes:
            match.firm.name === "Government Legal Profession"
              ? 60
              : Math.max(10, Math.ceil(words / 75) * 5),
          checks: e.checks,
          challenge: e.challenge,
          example: e.example,
        };
      })
    : [];
  const area = c.name.toLowerCase();
  const firm = company || "a firm you have researched";
  const extended: Brief[] = [
    {
      id: "statement",
      title: "Personal statement · motivation and evidence",
      group: "Long-form practice",
      limit: 800,
      minutes: 60,
      prompt: `Make a case for training at ${firm}. Explain how you tested your interest in ${area}, what you learnt from a specific matter, and how two experiences prepared you to contribute. Close with one skill you want to develop.`,
      outline: [
        ["Why this work", 150],
        ["Firm and office research", 200],
        ["Two examples of your contribution", 350],
        ["What you want to learn next", 100],
      ],
      checks: [
        "Open with a decision or encounter you can explain in detail.",
        "Verify the client, team and outcome of your chosen matter.",
        "Give two different examples and a result you can defend for each.",
        "Tie a feature of training to a specific development goal.",
        "Read it with the firm’s name covered. Replace anything that fits every firm.",
      ],
      example:
        "Give each example a distinct job. One might show how you resolved conflicting evidence. The next could show how you explained an unpopular decision to a group. Link both to the trainee’s contribution on the matter you researched.",
      challenge:
        "Which part of the statement would you change if your preferred team had no trainee vacancies?",
    },
    {
      id: "essay",
      title: "Commercial essay · argue both sides",
      group: "Long-form practice",
      limit: 1000,
      minutes: 75,
      prompt: `Should a company give a single supplier exclusive rights to run a new service? Write a reasoned essay for a client of ${firm}. Use the fictional figures below, consider a competing view through the lens of ${area}, then recommend a course of action. State your assumptions.`,
      evidence: [
        [
          "Exclusive offer",
          "£160,000 a year for three years. Switching early costs £90,000. A service interruption would stop every order.",
        ],
        [
          "Two providers",
          "£200,000 a year in total over the same term. During an outage at one provider the other could handle 60% of orders.",
        ],
        [
          "Operations",
          "A full day of lost orders costs £25,000. Assume losses scale with unserved demand. The team has no reliable estimate of outage frequency or common dependencies.",
        ],
      ],
      outline: [
        ["Position and decision criteria", 100],
        ["Commercial comparison", 250],
        ["Risks and alternatives", 250],
        ["Strongest objection and response", 250],
        ["Recommendation and next steps", 150],
      ],
      checks: [
        "State who must decide what and when.",
        "Compare three-year costs and explain the effect of partial service.",
        "Test the strongest case against your own view.",
        "Distinguish model assumptions from confirmed facts.",
        "Specify what you would verify and what would change your recommendation.",
      ],
      example:
        "The exclusive deal saves £120,000 over three years before disruption or exit. If only one provider fails, keeping 60% of orders saves £15,000 per day. Eight comparable outage days would offset the saving. Test the assumption that the providers can fail independently. A shared platform could remove that benefit.",
      challenge:
        "Would your answer change if the supplier offered an exit without charge after the first year?",
    },
    {
      id: "own-form",
      title: "Practise a question from your form",
      group: "Your application",
      limit: 850,
      minutes: 60,
      custom: true,
      prompt:
        "Keep your form open beside this editor. Set the word or character limit shown there and draft your own response. Avoid including names, private material or the original question here.",
      checks: [
        "Answer each part in the order asked.",
        "Use specific evidence for your most important claim.",
        "Check the office, programme and firm names.",
        "Verify the final length in the actual portal.",
      ],
      example:
        "Underline the verbs in the question. If it asks you to compare, name a shared criterion and show how each option performs. If it asks for evidence, include what you did and the result.",
      challenge:
        "What would you ask an applicant who made your strongest claim?",
    },
  ];
  return [...specific, ...extended];
}
