import { shuffle, type Question } from "./types.ts";

// The options are estimates. Rank them against unrounded values.
export const estimates: Question[] = [];
function near(
  concept: string,
  level: number,
  text: string,
  value: number,
  options: number[],
  hint: string,
  working: string,
) {
  const [first, next] = [...options].sort(
    (a, b) => Math.abs(a - value) - Math.abs(b - value),
  );
  if (
    !Number.isFinite(value) ||
    Math.abs(first - value) + 1e-7 >= Math.abs(next - value)
  )
    throw Error(text);
  estimates.push({
    id: "sprint-" + (estimates.length + 1),
    cat: 0,
    level,
    skill: "Estimation",
    concept,
    text: "Choose the closest estimate. " + text,
    key: String(first),
    choices: shuffle(options.map(String), estimates.length + 1221),
    hint,
    why:
      hint +
      " " +
      working +
      " ≈ " +
      Number(value.toFixed(4)) +
      ". The closest choice is " +
      first +
      ".",
    ratingReason: [
      "One mental approximation",
      "Choose a base and combine two operations",
      "Balance several effects or identify a misleading shortcut",
    ][level],
  });
}
near(
  "estimate",
  1,
  "What is 62 × 0.48 × 0.32?",
  62 * 0.48 * 0.32,
  [8, 9.5, 11, 14],
  "Think 60 × one half × one third. Rounding both fractions up biases that estimate upwards.",
  "62 × 48 × 32 ÷ 10,000",
);
near(
  "reverse",
  1,
  "A jacket costs £83 after a 21% cut. What was its price in pounds?",
  83 / 0.79,
  [98, 105, 115, 130],
  "About four fifths remains. Adding 21% to the lower price uses the wrong base.",
  "83 ÷ 0.79",
);
near(
  "fx",
  1,
  "A client converts €985 at €1.16 per pound. How many pounds?",
  985 / 1.16,
  [740, 850, 980, 1140],
  "A pound buys more than a euro. Try multiplying the proposed sterling amount back by 1.16.",
  "985 ÷ 1.16",
);
near(
  "bps",
  1,
  "How many pounds is a 19 basis point fee on £5.1m?",
  5100000 * 0.0019,
  [970, 5100, 9700, 97000],
  "Twenty basis points is one five-hundredth. Keep the millions when switching units.",
  "5,100,000 × 19 ÷ 10,000",
);
near(
  "weighted",
  1,
  "About 72% of funds earn 4% and the rest earn 11%. Estimate the portfolio return in per cent.",
  4 + 0.28 * 7,
  [5, 6, 7.5, 9],
  "Start at the lower rate and add just over a quarter of the gap.",
  "4 + 0.28 × 7",
);
near(
  "roots",
  0,
  "What is the side in metres of a square plot covering 3,820 m²?",
  Math.sqrt(3820),
  [56, 62, 69, 75],
  "Compare 60 squared with the area. Each extra metre initially adds about 120 square metres.",
  "√3,820",
);
near(
  "irr",
  1,
  "What annual percentage return would double the fund over six years without interim cash flows?",
  100 * (2 ** (1 / 6) - 1),
  [9, 12, 17, 21],
  "Divide 72 by six for an estimate at moderate rates. It is approximate because returns compound.",
  "100 × (2^(1/6) − 1)",
);
near(
  "ratios",
  0,
  "At a split of 7 to 12, how many of 1,912 seats go to the smaller group?",
  (1912 * 7) / 19,
  [580, 700, 820, 1115],
  "There are 19 parts overall, about 100 seats per part.",
  "1,912 × 7 ÷ 19",
);
near(
  "estimate",
  1,
  "How many minutes would 39 files take at 92 seconds each?",
  (39 * 92) / 60,
  [35, 45, 60, 90],
  "Think 40 files at one and a half minutes each.",
  "39 × 92 ÷ 60",
);
near(
  "cash",
  1,
  "A desk spends £2.05m a year. Estimate average cash spent per week in pounds over 52 weeks.",
  2050000 / 52,
  [3900, 17000, 39000, 56000],
  "Divide two million by fifty, then check the order of magnitude.",
  "2,050,000 ÷ 52",
);
near(
  "probability",
  2,
  "A trade independently fails 3% of the time. What is the percentage chance of at least one failure in ten?",
  100 * (1 - 0.97 ** 10),
  [3, 18, 26, 30],
  "Subtract the all-success probability. Adding ten failure rates counts overlaps more than once.",
  "100 × (1 − 0.97¹⁰)",
);
near(
  "estimate",
  2,
  "Revenue rises 12% then falls 11%. Estimate the signed percentage change overall.",
  100 * (1.12 * 0.89 - 1),
  [-1.3, -0.3, 0, 1],
  "The one-point sum misses the negative product term of about 1.3 points.",
  "100 × (1.12 × 0.89 − 1)",
);
near(
  "ev",
  1,
  "At 7.9 times £31m earnings, with £57m debt and £9m surplus cash, what is equity worth in £m?",
  7.9 * 31 - 57 + 9,
  [180, 197, 245, 293],
  "Round to eight times earnings and subtract about £50m of net debt.",
  "7.9 × 31 − 57 + 9",
);
near(
  "share",
  1,
  "A start-up with 8.2m existing shares sells 2.1m new shares. What percentage will the new investor own?",
  210 / 10.3,
  [17, 20, 26, 34],
  "Use total shares after the issue. Roughly two out of ten are new.",
  "100 × 2.1 ÷ 10.3",
);
near(
  "discount",
  2,
  "What is £118 in two years worth today in pounds at 9% annual discounting?",
  118 / 1.09 ** 2,
  [91, 99, 108, 128],
  "Two years at 9% grows £100 to just under £119. Reverse that growth.",
  "118 ÷ 1.09²",
);
near(
  "estimate",
  0,
  "What is 497 × 503?",
  497 * 503,
  [247000, 250000, 253000, 260000],
  "The factors straddle 500. Their product is just short of 500 squared.",
  "500² − 3²",
);
near(
  "ratios",
  1,
  "What is the gap in percentage points between 198 out of 603 and 151 out of 399?",
  100 * (151 / 399 - 198 / 603),
  [2, 5, 8, 15],
  "Compare about one third with three eighths. Subtract percentages, not headcounts.",
  "100 × (151/399 − 198/603)",
);
near(
  "earnout",
  1,
  "An earn-out pays £480k with probability 31% and £95k otherwise. What is the expected payment in £k?",
  95 + 0.31 * 385,
  [95, 149, 214, 288],
  "Keep the smaller payment certain and add about a third of the extra amount.",
  "95 + 0.31 × (480 − 95)",
);
near(
  "units",
  1,
  "A fleet covers 84,000 miles at 39 miles per gallon. At £6.40 per gallon, estimate the fuel bill in £k.",
  (84 * 6.4) / 39,
  [9, 14, 21, 33],
  "Use 40 miles per gallon to approximate fuel volume before applying price.",
  "84 × 6.4 ÷ 39",
);
near(
  "dcf",
  2,
  "Next year’s £4.1m cash flow grows forever at 2.9%. With a 9.1% discount rate, estimate value in £m.",
  4.1 / 0.062,
  [34, 45, 66, 141],
  "The rate spread is about six percentage points. Convert that to 0.06 before dividing.",
  "4.1 ÷ (0.091 − 0.029)",
);
near(
  "fx",
  2,
  "One pound buys 1.27 dollars. One euro buys 1.08 dollars. Estimate euros received for £3,050.",
  (3050 * 1.27) / 1.08,
  [2590, 3050, 3590, 4180],
  "Cancel dollars in the cross rate. One pound should buy a little over one euro.",
  "3,050 × 1.27 ÷ 1.08",
);
near(
  "reverse",
  2,
  "A base salary rose 8% in each of three years to £44,100. What was it initially in £k?",
  44.1 / 1.08 ** 3,
  [31, 35, 39, 41],
  "Three rises compound to about 26% in total. Divide the final amount by the multiplier.",
  "44.1 ÷ 1.08³",
);
near(
  "probability",
  1,
  "Each of 41 teams submits 29 pitches with an 8% win probability per pitch. Estimate expected wins.",
  41 * 29 * 0.08,
  [24, 48, 96, 120],
  "Round to 40 teams and 30 pitches. Expected wins add even if outcomes are linked.",
  "41 × 29 × 0.08",
);
near(
  "estimate",
  2,
  "A factory raises output by 29% while hours rise 12%. What is the approximate percentage gain in output per hour?",
  100 * (1.29 / 1.12 - 1),
  [12, 15, 17, 21],
  "Divide the 17-point difference by the new hours multiplier. Simple subtraction overstates the gain.",
  "100 × (1.29 ÷ 1.12 − 1)",
);
