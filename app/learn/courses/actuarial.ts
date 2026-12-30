import type { Course } from "./lessons.ts";
import { paths } from "../../../lib/actuarialPaths.ts";
import { actuarialCases } from "../../../lib/actuarialCases.ts";
import { calc, randomFor, shuffle } from "../../../lib/mockItemsCore.ts";

const ideas: Record<string, string[]> = {
  pensions: [
    "A final salary scheme turns each year of service into a slice of annual income. Check which pay counts before you multiply by years served.",
    "Draw a line at the start of the year. An uplift on benefits already earned belongs on the opening side. Add this year’s new benefit separately.",
    "Compare assets with the value of promised benefits. A recovery plan spreads the shortfall over time. Keep any up-front payment out of the instalments.",
    "An early pension can mean smaller payments for more years. Work out the reduction under the scheme rules before comparing annual incomes.",
    "A deferred member has left the scheme but keeps a benefit. Each year’s increase applies to the updated amount unless the rules specify simple growth.",
    "Write employee and employer contributions on separate lines. A matching cap limits what the employer adds even when the employee saves more.",
  ],
  "life-actuarial": [
    "To claim in year two, someone must first survive year one. Follow that branch and then apply the second year’s conditional probability.",
    "Where the policy guarantees a minimum payout, the insurer only needs to fund the gap above the existing fund. The gap cannot fall below zero.",
    "Match each death to the time people were exposed to risk. Half a year contributes half a person-year to the denominator.",
    "Renewals shrink the group still covered. Apply each later rate to those who reached that date.",
    "Work backwards from the payment date. A maturity payment depends on the policy still qualifying when it falls due.",
    "Equal premiums spread the expected cost over payment dates. Count only the payments expected under the contract.",
  ],
  "gi-pricing": [
    "The loss ratio is expected claims divided by premium. A 60% target means 60p of each premium pound pays claims. Divide the claims cost by 0.60 to recover the price.",
    "A territory factor adjusts a common base price for location. When a customer moves, remove the old location effect before applying the new one.",
    "The excess is the part of each loss paid by the customer. A small loss can disappear from the insurer’s bill entirely when the excess rises.",
  ],
  "gi-reserving": [
    "Closing a claim can leave some future cost. Estimate how many closed files will reopen, then multiply by the average additional payment.",
    "Read a claims triangle along one accident year. Project the amount observed so far to its final value, then separate future payments from cash already paid.",
    "Salvage is value recovered after a loss. Check whether the amount quoted is gross or already reduced for recoveries before deducting anything.",
  ],
  "specialty-insurance": [
    "Several policies can suffer from one event at a port. Combine only the cargo present at the same time and check the insured share of each shipment.",
    "A waiting period leaves the opening days of a shutdown uninsured. Mark those days on a timeline before applying a daily benefit or duration cap.",
    "Launch cover can pay different amounts at different stages. Follow the conditions for reaching each stage before pricing its contribution to the expected loss.",
  ],
  reinsurance: [
    "A reinsurer may return some of the transferred premium to cover acquisition costs. Calculate that commission on the portion transferred.",
    "Annual stop loss responds to combined losses for the year. Subtract the amount retained by the insurer and cap the remainder at the cover limit.",
    "Grouping losses changes how often a deductible applies. Decide which claims form one event before calculating the recovery.",
  ],
  "health-actuarial": [
    "Use one month of cover for one member as the unit of exposure. This allows members joining halfway through a year to count fairly.",
    "Sketch the stages of care. Everyone entering a stage incurs its cost, but only the fraction referred onward incurs the next cost.",
    "A lower price applies only to treatments that switch provider. Separate transferred volume from the care still paid at the original rate.",
  ],
  "capital-actuarial": [
    "Start with the assets that qualify under the stated rules. Some funding can only count up to a limit, even when the balance sheet shows more.",
    "Calculate the surplus at the sending business after protecting its own minimum. The receiving business can use only the amount that reaches it.",
    "Express the required buffer as a cash amount before subtracting it from available capital. A dividend uses the remaining headroom.",
  ],
};
export const actuarialCourses: Course[] = paths.map((p) => {
  const examples = actuarialCases(p.id, (a) => a);
  return {
    id: p.id,
    title: p.name,
    group: "Finance",
    level: "Intermediate",
    summary: p.purpose,
    practice: ["Try a timed mock", "/plan/assessment?career=" + p.id],
    steps: actuarialCases(p.id, (_, b) => b).map((item, i) => {
      const r = randomFor(p.id, i + 1),
        example = calc(r, examples[i]),
        q = calc(r, item),
        options = shuffle([...q.choices], r);
      return {
        title: q.skill,
        idea: ideas[p.id][i],
        worked: example.prompt + "\n\n" + example.explanation,
        question: q.prompt,
        options,
        answer: options.indexOf(q.choices[q.answer]),
        why: q.explanation,
      };
    }),
  };
});
