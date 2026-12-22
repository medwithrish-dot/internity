import type { Concept } from "./concepts.ts";
import type { InterviewPrompt } from "./studio.ts";
export const normalise = (s: string) =>
  s
    .toLowerCase()
    .replaceAll("²", "2")
    .replace(/[^a-z0-9]/g, "");
export function lookup(cards: Concept[], query: string) {
  const term = normalise(query);
  if (term === "beta" || term === "gamma")
    return cards.filter((c) =>
      normalise(c.title + " " + c.aliases).includes(term),
    );
  const exact = cards.filter((c) =>
    [c.id, c.title, ...c.aliases.split(",")].some((s) => normalise(s) === term),
  );
  return exact.length
    ? exact
    : cards.filter((c) =>
        normalise([c.title, c.aliases, c.field, c.id].join(" ")).includes(term),
      );
}
export const studyTopic = (skill: string) =>
  (
    ({
      Accounting: "statements",
      Valuation: "ev",
      "Business valuation": "ev",
      "Discounted cash flows": "dcf",
      "Profit & growth": "irr",
      Probability: "probability",
      "Conditional probability": "probability",
      Estimation: "estimate",
      Proportions: "weighted",
      "Data interpretation": "weighted",
      "Unit conversion": "units",
      "Exchange rates": "fx",
      "Binomial probability": "binomial",
      Sampling: "replacement",
      "Order statistics": "order",
      "Random walks": "walk",
      "Bayes’ rule": "bayes",
      "Advanced data interpretation": "weighted",
      Statistics: "regression",
      "Optimal stopping": "stopping",
      "Geometric waiting time": "waiting",
    }) as Record<string, string>
  )[skill];
export const technical = (cards: Concept[]): InterviewPrompt[] =>
  cards.map((c) => ({
    id: "oral-" + c.id,
    topic: "Technical",
    field: c.field,
    prompt: c.prompt,
    reference: c.answer,
    card: c,
  }));
export function probeFor(card: Concept, checks: number) {
  if (checks === 0)
    return card.id === "ebitda"
      ? "Which costs were already deducted from operating profit?"
      : card.id === "regression"
        ? "What does the slope measure, and in what units?"
        : "How would you explain " + card.title + " in one sentence?";
  if (checks === 4)
    return card.id === "ebitda"
      ? "An industrial business earns £15m EBITDA at eight times earnings. What is its enterprise value and why might that comparison fail for a bank?"
      : card.id === "regression"
        ? "Could a high training R² hide failure on new data? How would you test it?"
        : "How would you challenge one assumption? " + card.probe;
  return card.probe;
}
export function trace(tax: number) {
  const relief = tax / 10,
    income = relief - 10;
  return { relief, income, cash: relief, assets: income };
}
export function fit(x: number[], y: number[]) {
  if (!x.length || x.length !== y.length) return null;
  const mean = (a: number[]) => a.reduce((s, n) => s + n, 0) / a.length;
  const mx = mean(x),
    my = mean(y);
  const variance = mean(x.map((n) => (n - mx) ** 2));
  if (!variance) return null;
  const slope = mean(x.map((n, i) => (n - mx) * (y[i] - my))) / variance;
  const intercept = my - slope * mx;
  const predicted = x.map((n) => intercept + slope * n);
  const residuals = y.map((n, i) => n - predicted[i]);
  const total = mean(y.map((n) => (n - my) ** 2));
  return {
    slope,
    intercept,
    predicted,
    residuals,
    r2: total ? 1 - mean(residuals.map((e) => e * e)) / total : null,
  };
}
export function compound(cost: number, exit: number, years: number) {
  return cost > 0 && exit > 0 && years > 0
    ? 100 * ((exit / cost) ** (1 / years) - 1)
    : null;
}
export const perpetuity = (next: number, rate: number, growth: number) =>
  rate > growth ? (next * 100) / (rate - growth) : null;
