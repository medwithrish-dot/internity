import { inductionSheet } from "./induction.ts";
import { caseSheet } from "./casePuzzles.ts";
import { option } from "./mockItemsCore.ts";
import { mix, puzzle } from "./logicPuzzles.ts";
const cases: Parameters<typeof option>[] = [
  [
    "Conditional overlap",
    "One festival visitor is drawn at random. Given that they booked exactly one workshop, what is the probability they are a resident?",
    "7/15",
    ["7/12", "7/20", "3/5"],
    "Residents who booked just one workshop number 42 + 28 = 70. Visitors from elsewhere contribute 24 + 56 = 80. The required share is 70/150 = 7/15.",
    [
      ["Visitor", "Neither", "Print only", "Film only", "Both"],
      ["Resident", "18", "42", "28", "32"],
      ["Other", "40", "24", "56", "10"],
    ],
  ],
  [
    "Sampling bias",
    "Choose a district with equal probability, then one project uniformly in that district. Given that it ran late, how likely is it to be from Shore?",
    "60%",
    ["37.5%", "50%", "75%"],
    "Shore contributes 0.5 × 9/30 = 0.15 to the late probability. Vale adds 0.5 × 15/75 = 0.10. The conditional share is 0.15/0.25. Pooling projects would give a different answer.",
    [
      ["District", "Projects", "Late"],
      ["Shore", "30", "9"],
      ["Vale", "75", "15"],
    ],
  ],
  [
    "Hidden dependence",
    "Two checks each flag half of all orders. Within each depot, the checks flag orders independently. What percentage of all orders pass both checks? Each depot handles the same volume.",
    "16%",
    ["25%", "32%", "34%"],
    "In the east the probability is 0.2 × 0.8. In the west it is 0.8 × 0.2. Both are 16%. Independence within each depot does not imply independence after pooling.",
    [
      ["Depot", "Weight flag", "Size flag"],
      ["East", "80%", "20%"],
      ["West", "20%", "80%"],
    ],
  ],
  [
    "Return paths",
    "Each parcel starts at Intake and follows only the listed routes. Each count records distinct parcels, even if a parcel repeats a route. All 14 enter Sort and can stop anywhere from there. What is the full range of possible numbers of parcels visiting Sort at least twice?",
    "Between 5 and 8 inclusive",
    ["Exactly 8", "Between 3 and 5 inclusive", "Exactly 5"],
    "A second visit requires a return from Scan or Repair. The three Repair returns could all be among the five Scan returns, or completely separate. Both extremes are feasible because either loop can be taken before the other.",
    [
      ["Route", "Parcels"],
      ["Intake → Sort", "14"],
      ["Sort → Scan", "9"],
      ["Scan → Sort", "5"],
      ["Sort → Repair", "5"],
      ["Repair → Sort", "3"],
    ],
  ],
  [
    "Route bounds",
    "All 25 runners start at Base. They follow only the paths listed and can stop anywhere. Counts are distinct runners per path. What is the minimum number of runners who went via Ridge to Lake?",
    "7",
    ["3", "5", "9"],
    "Marsh can supply at most five of the twelve arrivals at Lake. That leaves at least seven via Ridge. Seven is attainable by sending all five Marsh arrivals onwards and stopping four Ridge arrivals at Camp.",
    [
      ["Path", "Runners"],
      ["Base → Ridge", "16"],
      ["Base → Marsh", "9"],
      ["Ridge → Camp", "11"],
      ["Marsh → Camp", "5"],
      ["Camp → Lake", "12"],
    ],
  ],
  [
    "Repeated journeys",
    "All carts start at Dock. Counts give distinct carts using each route. There are no other routes. Carts can stop anywhere. Which statements must hold? I. At least three carts returned to Bay at least once. II. Exactly two carts finished at Lift. III. At least one cart visited both Lift and Gate.",
    "I and III only",
    ["I only", "II and III only", "All three"],
    "Three carts take the return route. At least 5 + 5 − 8 = 2 use both Lift and Gate. Two returning carts could go to Gate and the third back to Lift. Alternatively all three could go to Gate and one cart could stop at Bay. That gives three or two finishes at Lift.",
    [
      ["Route", "Carts"],
      ["Dock → Bay", "8"],
      ["Bay → Lift", "5"],
      ["Lift → Bay", "3"],
      ["Bay → Gate", "5"],
    ],
  ],
  [
    "Mixed orders",
    "A print studio charges fixed rates for soft and hard covers. The table shows two earlier orders. March sales of 220 books brought in £3,440. How many hard covers were sold in March?",
    "100",
    ["80", "120", "140"],
    "Subtracting the two orders shows that 40 upgrades cost £320, so the upgrade is £8. The first order gives a base price of (£1,520 − £320)/100 = £12. March upgrades total (£3,440 − 220 × £12)/£8 = 100.",
    [
      ["Order", "Soft", "Hard", "Receipts"],
      ["North", "60", "40", "£1,520"],
      ["South", "20", "80", "£1,840"],
    ],
  ],
  [
    "Changing input costs",
    "Each small frame uses 2 m of timber and each large frame uses 3 m. A workshop uses up its old stock before opening a new batch. How many metres of old stock went into Tuesday’s frames? No timber was wasted. Monday used only old stock and Wednesday only new.",
    "70 m",
    ["50 m", "60 m", "90 m"],
    "Monday reveals £4 per metre and Wednesday £7. Tuesday required 120 m. At the new rate that would cost £840. The £210 saving at £3 per metre implies 70 m of old stock.",
    [
      ["Day", "Small", "Large", "Timber cost"],
      ["Mon", "30", "20", "£480"],
      ["Tue", "15", "30", "£630"],
      ["Wed", "24", "14", "£630"],
    ],
  ],
  [
    "Stock recovery",
    "A theatre must cover £9,800 in total costs. It can sell its remaining seats at a single whole-pound price and keeps 90% of all ticket receipts. If every seat sells, what is the lowest price for each remaining seat that avoids a loss?",
    "£19",
    ["£18", "£20", "£17"],
    "Existing gross receipts are £9,400. There are 80 seats left. Solve 0.9 × (9,400 + 80p) ≥ 9,800. The bound is £18.61 recurring, so round up to £19.",
    [
      ["Area", "Seats", "Sold", "Price paid"],
      ["Stalls", "200", "160", "£40"],
      ["Circle", "140", "100", "£30"],
    ],
  ],
  [
    "Tariff evidence",
    "A cold store pays the same unknown standing charge each month, between £0 and £240 inclusive, plus a metered rate that can vary. Which month must have the highest metered rate for every possible standing charge?",
    "March",
    ["January", "February", "No single month"],
    "At £0 standing charge the rates in pence are 36, 32 and 38. At £240 they are 12, 20 and 22. March beats both at both endpoints. Each pairwise difference is linear in the charge so the lead holds throughout.",
    [
      ["Month", "kWh", "Bill"],
      ["Jan", "1,000", "£360"],
      ["Feb", "2,000", "£640"],
      ["Mar", "1,500", "£570"],
    ],
  ],
];
import { challengeSheet } from "./networkPuzzles.ts";
import { logicSets } from "./drillCount.ts";
export { logicSets };
export const logicName = "Mathematical logic";
export function logicSheet(set: number) {
  if (!Number.isInteger(set) || set < 1 || set > logicSets)
    throw new RangeError("Invalid logic set");
  if (set > 651) return inductionSheet(set - 652);
  if (set > 526) return caseSheet(set - 527);
  if (set > 26) return challengeSheet(set - 27);
  if (set === 1) return cases.map((args, i) => mix(option(...args), i));
  const offset = (set - 2) * 10;
  return Array.from({ length: 10 }, (_, i) =>
    puzzle(((offset + i) * 7) % 20, Math.floor(offset / 20) + 1),
  );
}
