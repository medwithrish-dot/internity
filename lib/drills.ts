import { type Field, paths } from "../app/mocks/paths.ts";
import {
  calc,
  shuffle,
  randomFor,
  type MockQuestion,
} from "./mockItemsCore.ts";
import { financeCases } from "./mockItemsFinance.ts";
import { techCases } from "./mockItemsTech.ts";
import { extensions } from "./mockExtensions.ts";
import { sectorItems } from "./sectorItems.ts";
import { assessmentSet } from "./mockQuestions.ts";
import { matterSheet } from "./lawMatters.ts";
import { drillSize, sheetCount } from "./drillCount.ts";
import { challenge } from "./challenge.ts";
import { careers } from "./careerPaths.ts";

const decks = new Map<Field, MockQuestion[][]>();
// A fixed seed keeps links and saved bests stable. Only one ten-question sheet
// is sent to a subscriber. The bank is built on demand for the chosen field.
function build(field: Field) {
  const seen = new Set<string>();
  const papers: MockQuestion[][] = [];
  const sector = field === "law" || field === "engineering";
  const pathsHere = sector ? careers.filter((c) => c.role === field) : [];
  for (let n = 1; n <= 100; n++)
    for (const q of assessmentSet(field, n)) seen.add(q.prompt);
  for (let n = 0; n < (field === "law" ? 50 : sheetCount(field)); n++) {
    const list: MockQuestion[] = [];
    const skills = new Set<string>();
    const r = randomFor("drills-v1/" + field, n);
    const add = (q: MockQuestion) => {
      if (
        list.length === drillSize ||
        seen.has(q.prompt) ||
        skills.has(q.skill)
      )
        return;
      const choices = shuffle(q.choices, r);
      list.push({
        ...q,
        technical: true,
        choices,
        answer: choices.indexOf(q.choices[q.answer]),
      });
      seen.add(q.prompt);
      skills.add(q.skill);
    };
    if (field === "quant" || field === "asset") {
      const x = 31 + n,
        y = r(12, 25),
        a = r(2, 9);
      if (field === "quant") {
        add(
          calc(r, [
            "Offer value",
            `A game pays £${x} on exactly one head in three fair, independent flips and otherwise loses £${y}. What is expected net profit in pounds?`,
            (3 * x - 5 * y) / 8,
            `Three of eight equally likely outcomes win. The other five lose. (3 × ${x} − 5 × ${y}) ÷ 8`,
          ]),
        );
        add(
          calc(r, [
            "Ordered draws",
            `A bag has ${x} green and ${a} gold counters. How many ordered pairs of distinct counters have different colours? Each counter has a unique number.`,
            2 * x * a,
            `Choose one counter of each colour and allow either order. 2 × ${x} × ${a}`,
          ]),
        );
        add(
          calc(r, [
            "Conditional count",
            `Of ${x} contracts, ${y} expire on Friday and ${a} of those expire in the morning. Given a random contract expires on Friday, what fraction expire later that day? Give a decimal to four places.`,
            (y - a) / y,
            `Restrict the sample to Friday and remove the morning group. (${y} − ${a}) ÷ ${y}`,
          ]),
        );
      } else {
        add(
          calc(r, [
            "Fund flows",
            `A portfolio starts at £${x}m and grows by ${a}% before a £${y}m withdrawal at the end of the period. What remains in £m?`,
            x * (1 + a / 100) - y,
            `Apply the return before the withdrawal. ${x} × (1 + ${a} ÷ 100) − ${y}`,
          ]),
        );
        add(
          calc(r, [
            "Rebalancing gap",
            `A fund holds £${x}m equities and £${y}m cash. After receiving £${a}m cash, what equity purchase in £m would bring the equity weight to 75%? Report a sale as a negative purchase.`,
            (x + y + a) * 0.75 - x,
            `Use the new total as the denominator. (${x} + ${y} + ${a}) × 0.75 − ${x}`,
          ]),
        );
        add(
          calc(r, [
            "Fee drag",
            `A fund charges ${y} basis points a year on average assets of £${x}m. What is the fee in pounds for ${a} months on a straight-line basis? Round to four decimal places if needed.`,
            (x * y * 100 * a) / 12,
            `One basis point is 0.0001 of assets. ${x} × 1,000,000 × ${y} ÷ 10,000 × ${a} ÷ 12`,
          ]),
        );
      }
    }
    if (sector)
      for (let i = 0; i < 4; i++) {
        const path = pathsHere[(4 * n + i) % pathsHere.length];
        const spec = challenge(path.id, 151 + n);
        if (spec) add(calc(r, spec));
      }
    for (let tries = 0; list.length < drillSize && tries < 80; tries++) {
      const pool =
        field === "law" || field === "engineering"
          ? sectorItems(field, r, "Alder Works")
          : [
              ...(Object.hasOwn(paths.Tech, field)
                ? techCases(field, r)
                : financeCases(field, r)),
              ...extensions(field, r),
            ].map((item) => calc(r, item));
      shuffle(pool, r).forEach(add);
    }
    if (list.length !== drillSize)
      throw new Error(
        "Insufficient distinct exercises for " +
          field +
          " " +
          n +
          " " +
          list.length,
      );
    papers.push(shuffle(list, r));
  }
  return papers;
}
export function drillSheet(field: Field, sheet: number) {
  if (!Number.isInteger(sheet) || sheet < 1 || sheet > sheetCount(field))
    throw new RangeError("Unknown exercise set");
  if (field === "law" && sheet > 50) return matterSheet(sheet);
  if (!decks.has(field)) decks.set(field, build(field));
  return decks.get(field)![sheet - 1];
}
