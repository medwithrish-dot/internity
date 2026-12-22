import { shuffle, type Question } from "./types.ts";

const conclusions = [
  "A alone",
  "B alone",
  "Both together only",
  "Either alone",
  "Neither, even together",
];
const source = `
1|C|ev|What is a target’s equity value if net debt is the only adjustment?|The agreed enterprise value is £216m.|Borrowings exceed cash by £41m.|A gives operating value. B gives net debt. Neither fixes the other, but together they give £175m.
1|A|ebitda|Does a firm with positive sales earn an EBITDA margin above 20%?|For every £1 of turnover, operating costs before depreciation and amortisation are 82p, with no other EBITDA items.|Turnover rose 17% this year.|A leaves 18p of EBITDA per pound, a definite no. B gives sales growth without the cost share.
1|E|cash|What was the closing cash balance in June?|The May closing balance was £60k.|June customer receipts were £125k.|Even assuming no other receipts, June payments remain unknown. Payments of £25k and £75k produce different balances from the same facts.
2|B|weighted|Did more than half of all spring applicants attend an assessment centre?|Three quarters of interviewees attended.|Among all spring applicants, centre attendees outnumbered non-attendees by 34.|The interview group may be small. B compares both parts of the entire population directly, so the answer is yes.
1|D|share|A firm has one class of 20m shares. What is its market capitalisation?|The share price is £4.50.|A holding of 10% is worth £9m at the market price.|A implies 20m × £4.50 and B implies £9m divided by 10%. Each gives £90m independently.
2|E|fx|How many pounds did an exporter receive when converting a single euro invoice?|The invoice was €440k.|The budget assumed €1.10 per pound.|A budget assumption does not establish the executed rate or charges. Even without fees, €1.10 and €1.25 give different receipts.
1|B|irr|Did an investment more than double in value over four years without any distributions?|It earned a positive return every year.|Its compound annual growth rate was 20%.|Four small increases may leave it short. B gives a multiple of 1.2 to the fourth power, about 2.074, which clears the threshold.
2|C|weighted|What fraction of a university cohort both applied to and received an internship offer?|Two thirds applied.|Exactly 30% of applicants received an offer.|A alone omits success and B omits participation. Multiplying the two gives 20% of the cohort.
1|D|bps|What is the fee on an £80m placement?|The fee is 45 basis points of the entire placement.|The fee is half the £720k charged on a prior deal.|A gives £80m × 0.0045 and B gives £720k divided by two. Each determines £360k.
2|A|covenant|Under a maximum leverage rule of three times positive EBITDA, is the borrower compliant?|Net debt equals 2.9 times EBITDA.|Net debt has fallen by £15m since last year.|The given multiple falls below three. A reduction alone gives neither current earnings nor current leverage.
2|C|ratios|What was the ratio of successful to unsuccessful pitches last quarter?|There were eight more unsuccessful pitches than successful ones.|The team delivered 32 pitches, each either successful or unsuccessful.|A gap alone leaves the scale free. B gives only total size. Solving the sum and difference yields 12 wins and 20 losses, or 3 to 5.
1|E|weighted|How many graduate account holders also hold a credit card?|60% of the bank’s 5,000 customers have graduate accounts.|40% of the same customers have credit cards.|The two groups might be disjoint, or every cardholder might have a graduate account. Overlap could be anywhere from zero to 2,000.
2|A|fcff|Did working capital absorb cash if it consists only of inventory plus receivables less payables, with all movements operating?|Inventory and receivables together rose £7m while payables rose £4m.|Receivables fell £2m.|A establishes a £3m increase, which absorbs cash. The change in a single component does not establish the direction of the whole.
2|D|eps|What is basic earnings per share if all earnings belong to ordinary shareholders?|Net earnings are £8m and weighted average shares are 4m.|Earnings per share rose by one quarter from £1.60.|Direct division gives £2 under A. The growth calculation under B gives the same value. Neither requires the other statement.
1|B|credit|Can every loan in a portfolio be current at the reporting date, meaning no required payment is overdue?|All loans have collateral worth more than the balance.|At least one borrower missed a required payment that remains overdue.|Collateral can coexist with arrears. A single unresolved missed payment in B rules out an entirely current book.
2|E|discount|What is the present value of a certain £100 payment with no interim flows?|The annual effective discount rate is 5%.|The payment occurs after the first anniversary.|The timing is only bounded. A payment after two years and one after five years both meet B but have different present values at 5%.
2|C|reverse|How much revenue did the smaller division generate before the reorganisation?|The two divisions generated £96m together before reorganisation.|The larger division earned 50% more revenue than the smaller one in that period.|A gives the total, B the ratio. They give 2.5 parts of £38.4m each. Either input alone permits several values.
1|A|costs|Is the contribution per unit strictly positive at a £50 selling price?|The variable cost per unit is at most £49.|Annual fixed costs are £1m.|A guarantees at least £1 contribution. Fixed costs affect the break-even volume but say nothing about unit variable costs.
2|B|bond|Did a bond issue raise more than its face amount before fees?|Its annual coupon exceeds 4%.|The issue was priced at £98 per £100 of principal.|A high coupon alone does not reveal price. B establishes a discount to par and therefore a definite no.
2|D|probability|For two events with strictly positive probabilities, are they independent?|The probability of the first event given the second equals the probability of the first.|Their joint probability equals the product of their individual probabilities.|Each is a complete independence test here. Positivity allows multiplication or division by the probability of the conditioning event.
`;
export const sufficiency: Question[] = source
  .trim()
  .split("\n")
  .map((s, i) => {
    const [difficulty, key, concept, stem, a, b, why] = s.split("|");
    return {
      id: "evidence-" + (i + 1),
      cat: 0,
      skill: "Data sufficiency",
      level: +difficulty,
      concept,
      text: stem + " A. " + a + " B. " + b + " Which statements suffice?",
      choices: shuffle(conclusions.slice(), 310 + i),
      key: conclusions["ABCDE".indexOf(key)],
      why,
      hint: "Test each statement on its own before combining them. A definite no is also sufficient.",
      ratingReason:
        +difficulty === 1
          ? "Compare the information each statement contributes"
          : "Prove a unique conclusion or construct competing examples",
    };
  });

const logic = `
T|Every pitch approved by the panel has a named sponsor. The Cedar pitch has no named sponsor.|Cedar has not been approved by the panel.|Having a sponsor is necessary for approval. Without one, approval would contradict the rule.
U|All completed valuations are signed. The Plover workbook is signed.|Plover contains a completed valuation.|A signature is necessary for completion but could also appear on a draft. The reverse implication is absent.
T|Use formal logic. No deals completed on Monday.|Every deal completed on Monday had a sterling price.|A universal statement fails only if there is a counterexample. No completed deal exists to contradict it. This is vacuous truth.
F|Every urgent review gets a second reader. At least one urgent review took place.|No reviews received a second reader.|The existence condition supplies at least one urgent review, so there must be a second reader somewhere.
U|Either Finance or Legal or both must attend each credit meeting. Legal attended the afternoon credit meeting.|Finance was absent from the afternoon credit meeting.|The inclusive condition permits both attendance patterns. Legal alone and Legal plus Finance each satisfy the rule.
F|A trade is cleared exactly when it passes both checks. This trade passed the pricing check but failed the limit check. These are the two checks.|This trade is cleared.|The two conditions are jointly necessary and sufficient. Passing just one fails the necessary condition.
`;
for (const [i, s] of logic.trim().split("\n").entries()) {
  const [key, context, text, why] = s.split("|");
  const options = ["Must follow", "Must be false", "Undetermined"];
  sufficiency.push({
    id: "condition-" + (i + 1),
    cat: 5,
    skill: "Conditional reasoning",
    level: i === 2 ? 2 : 1,
    context,
    text: "Assuming the premises are true, assess this claim. " + text,
    choices: shuffle(options.slice(), 500 + i),
    key: options["TFU".indexOf(key)],
    why,
    hint: "Look for a counterexample that still obeys every premise. Check whether any example must exist.",
    ratingReason: "Separate implications, their converses and existence claims",
  });
}
