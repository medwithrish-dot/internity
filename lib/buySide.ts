import { shuffle, type MockQuestion, type Random } from "./mockItemsCore.ts";

// Each exhibit is self-contained so the case can also appear in a mixed mock.
function caseItem(
  skill: string,
  table: string[][],
  prompt: string,
  choices: [string, string, string, string],
  answer: number,
  explanation: string,
): MockQuestion {
  return {
    skill: "Buy-side · " + skill,
    table,
    prompt,
    choices,
    answer,
    explanation,
    technical: true,
  };
}

const vans = [
  ["Late deliveries", "Before", "After"],
  ["Trial depots", "14%", "8%"],
  ["Other depots", "10%", "7%"],
];
const glass = [
  ["Orders", "Last year", "This year", "Profit per order"],
  ["Standard", "600", "900", "£12"],
  ["Bespoke", "400", "100", "£42"],
];
const kiln = [
  ["Process", "Ready per hour", "After upgrade"],
  ["Forming", "90", "110"],
  ["Firing", "70", "70"],
  ["Packing", "85", "95"],
];
const routes = [
  ["Bookings", "Last season", "This season"],
  ["New pier", "0", "1,400"],
  ["Old pier", "4,800", "3,900"],
  ["Comparable bay", "5,000", "5,250"],
];
const cold = [
  ["Cold stores", "Metered kWh", "Pallet days"],
  ["Before", "120,000", "40,000"],
  ["After", "108,000", "30,000"],
];
const badge = [
  ["Monthly orders", "Assigned offer", "Control"],
  ["Customers", "500", "500"],
  ["Orders per customer", "4.6", "4.0"],
  ["Redeemed voucher", "180", "0"],
];
const service = [
  ["Service plans", "Renewed", "Eligible"],
  ["Town centres, prior", "90", "100"],
  ["Town centres, latest", "736", "800"],
  ["Rural, prior", "560", "800"],
  ["Rural, latest", "72", "100"],
];
const fund = [
  ["Annual figures", "Entry", "Sale"],
  ["Operating profit", "£8m", "£10m"],
  ["Price / profit", "6×", "7×"],
  ["Net debt", "£21m", "£12m"],
];

export const buySideCases: MockQuestion[] = [
  caseItem(
    "Delivery pilot",
    vans,
    "A fund is valuing a courier. Trial depots changed the loading order. Assume their late rate would otherwise have moved by the same number of percentage points as the other depots. How many late deliveries did the change prevent per 10,000 trial deliveries?",
    ["300", "600", "900", "1,100"],
    0,
    "Other depots improved by 3 percentage points. Without the change, the trial rate would therefore have fallen from 14% to 11%. The extra fall to 8% is 3 per 100, or 300 per 10,000. Crediting all 600 to the trial doubles the estimate.",
  ),
  caseItem(
    "Order mix",
    glass,
    "A glassworks completed the same number of orders in both years. Profit per order within each line held steady. Management blames rising production costs for a fall in profit. What does the mix alone explain?",
    ["A £3,600 fall", "A £12,600 fall", "A £9,000 fall", "No change"],
    2,
    "Three hundred bespoke orders were replaced by standard ones. Each substitution gave up £42 − £12 = £30. That accounts for a £9,000 decline without any change in unit costs.",
  ),
  caseItem(
    "Capacity claim",
    kiln,
    "A ceramics business wants a higher sale price for a planned upgrade. Each pot passes through all three stages in order, with no rejects or opening stocks. With unlimited demand, how much extra steady output can the buyer include in its hourly forecast?",
    ["10 pots", "20 pots", "15 pots", "None"],
    3,
    "The slowest stage sets the sustainable rate. Both lines can fire only 70 pots an hour. Faster forming builds a queue. Check kiln utilisation before paying for more upstream capacity.",
  ),
  caseItem(
    "Pier expansion",
    routes,
    "A ferry operator opened a second pier. The buyer expects combined bookings without expansion to have grown at the same percentage rate as the comparable bay. How many bookings did the expansion add above that baseline?",
    ["500", "260", "1,400", "250"],
    1,
    "The bay grew by 250 ÷ 5,000 = 5%. The old operation alone would have reached 4,800 × 1.05 = 5,040 bookings. Actual combined bookings were 5,300. Only 260 beat the baseline. The new pier may have taken passengers from the old one.",
  ),
  caseItem(
    "Energy intensity",
    cold,
    "A cold-storage chain says an insulation project cut usage by 10%. A pallet day is one pallet stored for one day. How did electricity use per pallet day change, and what should the investment team conclude?",
    [
      "Down 10%. The project worked.",
      "Up 20%. Check fixed loads and weather before attributing the change.",
      "Up 10%. The project failed.",
      "Down 25%. Demand was steady.",
    ],
    1,
    "Usage per pallet day rose from 120,000 ÷ 40,000 = 3 to 108,000 ÷ 30,000 = 3.6 kWh. That is a 20% increase. A smaller volume can spread the same refrigeration load across fewer pallets, so this ratio alone cannot establish the insulation effect.",
  ),
  caseItem(
    "Voucher economics",
    badge,
    "A parts distributor randomly assigned customers to receive a voucher or no offer. An incremental order contributes £9 before discounts. Each redeemer claimed one £12 discount. What was the estimated net monthly lift for the offer group?",
    ["£2,700", "−£1,188", "£540", "£1,080"],
    2,
    "Use all 500 assigned customers, including those who ignored the offer. The estimated uplift is 500 × (4.6 − 4) = 300 orders. Deduct 180 × £12 from 300 × £9 to get £540. Comparing only redeemers would select customers who chose to buy.",
  ),
  caseItem(
    "Renewal mix",
    service,
    "A seller cites a sharp rise in the overall renewal rate. Hold the previous mix of eligible plans fixed. By how many percentage points would the renewal rate have risen?",
    ["2", "About 17.6", "20", "About 15.6"],
    0,
    "Town centres rose from 90% to 92%. Rural sites rose from 70% to 72%. Both rates improved by two points, so any fixed mix gives the same two-point increase. The move towards town centres explains the rest of the headline gain.",
  ),
  caseItem(
    "Return bridge",
    fund,
    "Enterprise value equals operating profit times the quoted multiple. Equity equals enterprise value less net debt. Credit profit growth first at the entry multiple, then reprice the sale profit. In £m, what did growth, repricing and debt reduction respectively add to equity?",
    ["14, 8, 9", "12, 10, −9", "14, 10, 9", "12, 10, 9"],
    3,
    "Growth added (10 − 8) × 6 = £12m. Repricing added (7 − 6) × 10 = £10m. Lower debt released another £9m. Together they explain the rise from £27m to £58m of equity. Changing the order reallocates the interaction between growth and repricing.",
  ),
  caseItem(
    "Selection bias",
    [
      ["Equipment hire", "Return on time", "Rentals"],
      ["Text reminder", "94%", "900"],
      ["No reminder", "79%", "600"],
    ],
    "A hire chain sent reminders only to customers who volunteered a mobile number. The seller wants to value the 15-point gap as a permanent benefit. Which next step best tests the claim?",
    [
      "Double the number of volunteers and keep the same comparison.",
      "Ask late customers if they usually read messages.",
      "Randomly assign consenting customers to reminders or no reminders for the same hire period and compare assigned groups.",
      "Compare reminder recipients who clicked the link with those who did not.",
    ],
    2,
    "Customers who opt in may already plan returns more carefully. Random assignment within the eligible group gives a cleaner comparison. It still says little about people the business cannot reach.",
  ),
  caseItem(
    "Pull-forward sales",
    [
      ["Crates sold", "Promotion", "Next month"],
      ["Offer region", "1,500", "700"],
      ["Expected without offer", "1,000", "1,000"],
    ],
    "A fruit wholesaler discounted every crate sold in the offer region during the promotion month. Contribution fell from £8 to £6 per crate for that month only. Assuming no other changes, what did the promotion add to two-month contribution?",
    ["−£1,400", "+£1,600", "+£1,000", "−£600"],
    0,
    "Actual contribution was 1,500 × £6 + 700 × £8 = £14,600. The two-month baseline was 2,000 × £8 = £16,000. Looking only at the first month hides the drop in later orders.",
  ),
  caseItem(
    "Repair quality",
    [
      ["Workshop", "Jobs", "Returns recorded", "Days observed per job"],
      ["Existing process", "400", "24", "30"],
      ["New process", "400", "12", "9"],
    ],
    "A fund is reviewing a repair chain. Both cohorts started with the same fault mix. Which conclusion survives scrutiny?",
    [
      "The new process halved the full 30-day return rate.",
      "The new process must be worse because 12 returns occurred in nine days.",
      "A larger new cohort with the same follow-up period would settle the question.",
      "The new rate is at least 3%. Compare both groups after 30 days.",
    ],
    3,
    "Already 12 of 400 new jobs have come back, but there are 21 more days in which others could return. The old 6% is a completed rate. Increasing sample size cannot supply the missing observation time.",
  ),
  caseItem(
    "Wind conditions",
    [
      ["Wind farm", "Generation (GWh)", "Model at old settings (GWh)"],
      ["Prior winter", "48", "48"],
      ["After refit", "54", "60"],
    ],
    "An infrastructure investor models output under the old controls using each winter’s actual wind. Assume the model is accurate. Which result should enter the review of the refit?",
    [
      "A 12.5% gain from the refit",
      "A 10% shortfall against the weather-adjusted baseline",
      "A 6% shortfall against the weather-adjusted baseline",
      "No effect because generation rose",
    ],
    1,
    "In the recent winter the old controls would have produced 60 GWh. The refit delivered 54, a shortfall of 6 ÷ 60 = 10%. The year-on-year gain compares winters with different wind resources.",
  ),
  caseItem(
    "Inventory release",
    [
      ["Cash flow (£m)", "Year 1", "Year 2"],
      ["Operating cash before stock movements", "11", "10"],
      ["Cash released from stock", "0", "5"],
      ["Maintenance spending", "3", "4"],
    ],
    "A packaging firm ran down surplus inventory in year two. The buyer expects stock to stay flat next year and all other year-two flows to repeat. What annual cash after maintenance can support debt payments, and how does it compare with year one?",
    ["£11m, up £3m", "£10m, up £2m", "£6m, down £2m", "£5m, down £3m"],
    2,
    "The stock release supplied cash only once. Recurring cash is £10m − £4m = £6m, against £11m − £3m = £8m before. A lender relying on the £11m reported after maintenance would count the same released inventory again.",
  ),
  caseItem(
    "Site overlap",
    [
      ["Extra daily activity", "Site A", "Site B"],
      ["Parcels billed", "300", "200"],
      ["Existing network parcels diverted", "180", "20"],
      ["Daily site cost", "£180", "£300"],
    ],
    "A parcel network can open one locker site. Each genuinely new parcel contributes £3 before site costs. Diverted parcels keep their existing contribution with no saving. Which site adds more daily profit, and by how much?",
    ["B by £60", "A by £420", "B by £180", "A by £120"],
    0,
    "A adds (300 − 180) × £3 − £180 = £180. B adds (200 − 20) × £3 − £300 = £240. The busier locker takes more business from the existing network.",
  ),
  caseItem(
    "Pilot contamination",
    [
      ["Jobs per shift", "Before", "After"],
      ["Training depots", "80", "96"],
      ["Comparison depots", "80", "90"],
    ],
    "Mechanics moved between depots during a training pilot. Suppose the comparison depots gained four jobs per shift solely from visiting trained mechanics. The remaining change there measures a common trend. What was the estimated training effect per shift in the training depots?",
    ["6 jobs", "12 jobs", "16 jobs", "10 jobs"],
    3,
    "The comparison depots gained ten jobs, four from exposure to training. The underlying trend is six jobs. Remove those six from the observed gain of 16. Subtracting all ten would understate the effect.",
  ),
  caseItem(
    "Price of a turnaround",
    [
      ["Annual saving", "Gross", "Chance of success"],
      ["Waste sorting", "£2m", "75%"],
      ["Route redesign", "£3m", "50%"],
    ],
    "A bidder values sustainable annual savings at 5×. When both projects succeed, £1m of annual savings is counted twice. Successes are independent, failures deliver zero and the £4m implementation bill is paid regardless. What is the maximum extra price supported by expected savings alone?",
    ["£11m", "£9.125m", "£6m", "£13.125m"],
    1,
    "Gross expected savings are 0.75 × £2m + 0.5 × £3m = £3m. Both succeed with probability 0.375, so deduct £0.375m of overlap before applying the multiple. The value is 5 × £2.625m − £4m = £9.125m.",
  ),
];

export function buySideQuestion(item: MockQuestion, r: Random): MockQuestion {
  const choices = shuffle(item.choices, r);
  return {
    ...item,
    choices,
    answer: choices.indexOf(item.choices[item.answer]),
  };
}
