import { question, type Paper } from "./cases.ts";
import type { MockQuestion } from "../../../lib/mockItemsCore.ts";

function decision(
  skill: string,
  prompt: string,
  positive: boolean,
  explanation: string,
  labels: string[],
): MockQuestion {
  return {
    skill,
    prompt,
    answer: positive ? 0 : 1,
    explanation,
    choices: labels,
  };
}
const mandate =
  "A fund must have a signed risk review before buying any private bond. All bonds bought on Friday were private. At least one Friday purchase was denominated in euros.";
const follows = (claim: string, yes: boolean, why: string) =>
  decision("Deduction", mandate + " Does this follow? " + claim, yes, why, [
    "Follows",
    "Does not necessarily follow",
  ]);
const claim =
  "Should a broker replace printed statements with digital copies to reduce total waste? Take each argument as true and judge its relevance and importance.";
const argument = (text: string, strong: boolean, why: string) =>
  decision("Strength of argument", claim + " " + text, strong, why, [
    "Strong argument",
    "Weak argument",
  ]);
const assumption = (text: string, yes: boolean, why: string) =>
  decision(
    "Assumptions",
    "A team concludes that moving 600 routine requests to a portal will free up analyst time because each request currently takes ten minutes. Does the conclusion require this assumption? " +
      text,
    yes,
    why,
    ["Required", "Not required"],
  );

// Indices run clockwise round a 3 × 3 frame. The centre is outside the ring.
const ring = [0, 1, 2, 5, 8, 7, 6, 3];
function tile(c: number, t: number, filled: boolean) {
  const cells = Array<string>(9).fill(".");
  cells[ring[c % 8]] = filled ? "●" : "○";
  cells[ring[t % 8]] = "▲";
  return cells.join("");
}
const pattern = (
  prompt: string,
  frames: string[],
  candidates: string[],
  answer: number,
  explanation: string,
): MockQuestion => ({
  skill: "Visual sequence",
  prompt,
  choices: ["A", "B", "C", "D"],
  answer,
  explanation,
  pattern: { frames, candidates },
});

export const critical: Paper = {
  title: "Critical & abstract reasoning",
  summary:
    "Check conclusions against a fund mandate, evaluate arguments and track changes across visual patterns.",
  minutes: 12,
  items: [
    follows(
      "Every bond with a signed risk review was purchased on Friday.",
      false,
      "The review is a condition for a purchase. It does not guarantee a purchase or specify a day.",
    ),
    follows(
      "At least one euro bond had a signed risk review before it was bought.",
      true,
      "At least one Friday purchase was a euro bond. All Friday purchases were private, so the review rule applied to it.",
    ),
    follows(
      "A private bond without a signed risk review could not have been bought on Friday under these rules.",
      true,
      "The fund requires the signed review before any private bond purchase. The proposed purchase would violate that rule.",
    ),
    follows(
      "Most private bonds bought on Friday were denominated in euros.",
      false,
      "Only a lower bound of one is given. A single euro bond alongside ten sterling bonds would fit the evidence.",
    ),
    argument(
      "Yes. A trial covering both home printing and office disposal measured a 38% drop in waste per statement.",
      true,
      "The trial measures the stated goal and accounts for printing shifted to customers.",
    ),
    argument(
      "No. The broker has used the same envelope design for sixteen years.",
      false,
      "History alone tells us nothing about how much material either method would waste.",
    ),
    argument(
      "No. A representative pilot found that customers printed several copies each, more than offsetting the paper saved by the broker.",
      true,
      "The argument gives direct evidence that the change could increase total waste.",
    ),
    assumption(
      "The extra analyst time needed for the portal and any follow-up work will be less than 100 hours for those requests.",
      true,
      "The current work uses 600 × 10 minutes, or 100 hours. Saving any time requires the replacement workflow to use less.",
    ),
    assumption(
      "Every customer will complete the online form without asking for help.",
      false,
      "Some requests can require help while the team still spends less than the original 100 hours.",
    ),
    question(
      "Evidence",
      "A bank randomly staggered the introduction of a new fraud screen across branches. The pilot group saw a 12% drop in losses. The control group saw an 8% drop. Which result directly compares the two changes?",
      [
        "The screen prevented all losses",
        "Pilot losses were 4% lower in pounds",
        "The pilot decline was 4 percentage points larger",
        "Each pilot branch saved 12%",
      ],
      2,
      "Compare the two percentage changes. The gap is 12 − 8 = 4 percentage points. The base amounts and individual branch results are unknown.",
    ),
    pattern(
      "Which frame comes next? Read from left to right.",
      [0, 1, 2, 3].map((i) => tile(i, 3 + 2 * i, i % 2 === 0)),
      [tile(4, 2, true), tile(4, 3, true), tile(4, 3, false), tile(5, 3, true)],
      1,
      "The circle moves one position clockwise around the edge and alternates solid and hollow. The triangle moves two positions clockwise. Next comes a solid circle at bottom right and a triangle at middle right.",
    ),
    pattern(
      "Follow both shapes and the fill of the circle. Which frame continues the sequence?",
      [0, 1, 2, 3].map((i) => tile(2 * i, 7 - i, i < 2)),
      [tile(0, 3, false), tile(2, 3, true), tile(0, 5, true), tile(0, 3, true)],
      3,
      "The circle advances two positions clockwise and switches fill every two frames. The triangle steps one position anticlockwise. The next frame has a solid circle at top left and a triangle at middle right.",
    ),
  ],
};
