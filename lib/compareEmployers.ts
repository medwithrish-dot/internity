export const criteria = [
  "Work you’d enjoy",
  "Training",
  "Team support",
  "Pay & costs",
  "Location",
  "Future options",
];
export type Employer = { name: string; scores: number[]; notes: string };
export function employer(name = ""): Employer {
  return { name, scores: criteria.map(() => 0), notes: "" };
}
export function comparison(companies: Employer[], weights: number[]) {
  const weighted = weights.reduce((a, b) => a + b, 0);
  if (
    !weighted ||
    weights.length !== criteria.length ||
    weights.some((w) => !Number.isInteger(w) || w < 0 || w > 5)
  )
    return [];
  const ranked = companies
    .filter(
      (c) =>
        c.name.trim() &&
        c.scores.length === criteria.length &&
        c.scores.every(
          (s, i) => !weights[i] || (Number.isInteger(s) && s >= 1 && s <= 5),
        ),
    )
    .map((c) => {
      const points = c.scores.reduce((sum, s, i) => sum + s * weights[i], 0);
      return {
        ...c,
        points,
        score: Math.round((1000 * points) / (5 * weighted)) / 10,
      };
    })
    .sort((a, b) => b.points - a.points);
  return ranked;
}
export function tradeoffs(companies: Employer[], weights: number[]) {
  const [a, b] = comparison(companies, weights);
  if (!b) return null;
  const diff = criteria
    .map((name, i) => ({
      name,
      delta: (a.scores[i] - b.scores[i]) * weights[i],
      i,
    }))
    .sort((l, r) => r.delta - l.delta);
  const swing = diff
    .filter((f) => f.delta > 0 && f.delta > a.points - b.points)
    .map((f) => f.name);
  return {
    a,
    b,
    plus: diff.find((d) => d.delta > 0)?.name,
    minus: diff.findLast((d) => d.delta < 0)?.name,
    swing,
  };
}
