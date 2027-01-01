import { reasoningDraw } from "./reasoningMix.ts";
import { lawPaper, lawRotation } from "./lawMocks.ts";
import { buySideCases, buySideQuestion } from "./buySide.ts";
import { buySideRole } from "./investingRoles.ts";
import { induction } from "./induction.ts";
import { casePuzzle } from "./casePuzzles.ts";
import { advancedCases, technicalCase } from "./advancedCases.ts";
import { actuarialCases } from "./actuarialCases.ts";
import { careers } from "./careerPaths.ts";
import { focusedAssessment } from "./focusedSets.ts";
import { randomFor, shuffle } from "./mockItemsCore.ts";
import { rotation, questionKey } from "./questionRotation.ts";

// Assemble only the requested paper. Keep the original distribution of
// reasoning tasks and rotate individual technical problems independently.
export function launchAssessment(
  role: string,
  set: number,
  focus: string,
  history: readonly string[],
  seed: number,
) {
  if (role === "law" && set > 100) return lawPaper(set, seed, focus, history);
  const r = randomFor(role + "/" + focus, seed);
  const { order, freshMix } = rotation(history);
  const base = focusedAssessment(role, set, focus);
  const deck = shuffle(
    Array.from({ length: 100 }, (_, i) => i + 1).filter((n) => n !== set),
    r,
  );
  const samples = [
    base,
    ...deck.slice(0, 16).map((n) => focusedAssessment(role, n, focus)),
  ];
  const reasoning = freshMix(samples.map((p) => p.filter((q) => !q.technical)));
  const logicSlot = reasoning.findIndex(
    (q) => q.skill === "Inductive logic" || q.skill === "Deductive logic",
  );
  if (logicSlot >= 0 && set % 2 === 1) {
    reasoning[logicSlot] = order(
      Array.from({ length: 10 }, (_, i) =>
        r(0, 1)
          ? induction((i + set) % 10, r(0, 11))
          : casePuzzle((i + set) % 10, r(0, 124)),
      ),
    )[0];
  }
  if (role === "law") {
    const files = lawRotation(r, history);
    for (const [i, q] of reasoning.entries()) {
      if (!files.length) break;
      if (
        !q.pattern &&
        ![
          "Communication",
          "Workplace judgement",
          "Verbal inference",
          "Inductive logic",
          "Deductive logic",
        ].includes(q.skill)
      ) {
        reasoning[i] = { ...files.pop()!, difficulty: q.difficulty };
      }
    }
  }
  if (role !== "law") {
    const replacements = reasoningDraw(role, r, history, true);
    for (let i = 0; i < reasoning.length && replacements.length; i++) {
      const q = reasoning[i];
      if (
        q.pattern ||
        i === logicSlot ||
        [
          "Communication",
          "Workplace judgement",
          "Verbal inference",
          "Reading rules",
        ].includes(q.skill)
      )
        continue;
      reasoning[i] = { ...replacements.shift()!, difficulty: q.difficulty };
    }
  }
  const routes = careers.filter((c) => c.role === role);
  const path =
    routes.find((c) => c.id === focus) ??
    routes.find((c) => c.id === role) ??
    routes[(set - 1) % routes.length];
  const finals = advancedCases(path, r, history);
  const technical: typeof base = [];
  const used = new Set<string>();
  const pool = [
    ...actuarialCases(path.id, r).map((item) => technicalCase(r, item)),
    ...samples.flatMap((p) => p.filter((q) => q.technical)),
  ];
  if (buySideRole(role)) {
    const item = order(shuffle(buySideCases, r))[0];
    technical.push(buySideQuestion(item, r));
    used.add(questionKey(item).split(".")[0]);
  }
  for (const q of order(pool)) {
    const family = questionKey(q).split(".")[0];
    if (used.has(family)) continue;
    used.add(family);
    technical.push(q);
    if (technical.length === 3) break;
  }
  const final = finals.find((q) => !used.has(questionKey(q).split(".")[0]))!;
  return [
    ...shuffle([...technical, ...reasoning], r),
    { ...final, difficulty: "Stretch" },
  ];
}
