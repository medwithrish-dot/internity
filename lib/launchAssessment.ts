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
  const technical: typeof base = [];
  const used = new Set<string>();
  const pool = samples.flatMap((p) => p.filter((q) => q.technical));
  for (const q of order(pool)) {
    const family = questionKey(q).split(".")[0];
    if (used.has(family)) continue;
    used.add(family);
    technical.push(q);
    if (technical.length === 4) break;
  }
  return base.map((q) =>
    q.technical ? technical.shift()! : reasoning.shift()!,
  );
}
