import { engineeringFinals } from "./engineeringFinals.ts";
import { lawFinals } from "./lawFinals.ts";
import { financeFinals } from "./financeFinals.ts";
import { stretch } from "./stretch.ts";
import {
  calc,
  shuffle,
  type Random,
  type Calculation,
  type MockQuestion,
} from "./mockItemsCore.ts";
import { questionKey, rotation } from "./questionRotation.ts";
import type { Career } from "./careerPaths.ts";

export function technicalCase(r: Random, item: Calculation): MockQuestion {
  const q = calc(r, item);
  const choices = shuffle(q.choices, r);
  return {
    ...q,
    technical: true,
    choices,
    answer: choices.indexOf(q.choices[q.answer]),
  };
}

export function advancedCases(
  career: Pick<Career, "id" | "role">,
  r: Random,
  history: readonly string[],
) {
  const pool = drawCases(career, r, history);
  if (!history.length) return pool;
  const seen = new Set(history);
  // Keep the selected skill order. Only resample if a familiar question
  // could actually appear in the closing stretch of this paper.
  for (let attempt = 0; attempt < 4; attempt++) {
    const repeats = pool.slice(0, 4).filter((q) => seen.has(questionKey(q)));
    if (!repeats.length) break;
    const alternatives = drawCases(career, r, []);
    for (const old of repeats) {
      const fresh = alternatives.find(
        (q) => q.skill === old.skill && !seen.has(questionKey(q)),
      );
      if (fresh) pool[pool.indexOf(old)] = fresh;
    }
  }
  // Some legal clauses have only two possible versions. If both were
  // seen, move that family behind any still-unseen related exercises.
  const fresh: MockQuestion[] = [],
    recycled: MockQuestion[] = [];
  for (const q of pool) (seen.has(questionKey(q)) ? recycled : fresh).push(q);
  return [...fresh, ...recycled];
}
function drawCases(
  career: Pick<Career, "id" | "role">,
  r: Random,
  history: readonly string[],
) {
  if (career.role === "engineering") {
    const pool = [...engineeringFinals(career.id, r), ...stretch(career, r)];
    return rotateCases(
      pool.map((c) => technicalCase(r, c)),
      r,
      history,
      5,
    );
  }
  if (career.role === "law")
    return rotateCases(lawFinals(career.id, r), r, history, 5);
  const financial = financeFinals(career.id, r);
  if (financial.length)
    return rotateCases(
      financial.map((c) => technicalCase(r, c)),
      r,
      history,
    );
  return stretch(career, r).map((c) => technicalCase(r, c));
}

// Each bank starts with questions specific to the path. Lead with
// one of those while fresh, then sample transferable methods from the rest.
function rotateCases(
  pool: MockQuestion[],
  r: Random,
  history: readonly string[],
  directCount = 4,
) {
  const { order } = rotation(history);
  const direct = order(shuffle(pool.slice(0, directCount), r));
  return order([
    direct[0],
    ...shuffle(pool.slice(directCount), r),
    ...direct.slice(1),
  ]);
}
