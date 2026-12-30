import { financeFinals } from "./financeFinals.ts";
import { stretch } from "./stretch.ts";
import {
  calc,
  shuffle,
  type Random,
  type Calculation,
  type MockQuestion,
} from "./mockItemsCore.ts";
import { rotation } from "./questionRotation.ts";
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
  const financial = financeFinals(career.id, r);
  if (financial.length)
    return rotateCases(
      financial.map((c) => technicalCase(r, c)),
      r,
      history,
    );
  return stretch(career, r).map((c) => technicalCase(r, c));
}

// Each bank starts with four questions specific to the path. Lead with
// one of those while fresh, then sample transferable methods from the rest.
function rotateCases(
  pool: MockQuestion[],
  r: Random,
  history: readonly string[],
) {
  const { order } = rotation(history);
  const direct = shuffle(pool.slice(0, 4), r);
  return order([direct[0], ...shuffle(pool.slice(4), r), ...direct.slice(1)]);
}
