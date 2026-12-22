import { shuffle, type Question, type Exhibit } from "./types.ts";

export const dataSkill = "Advanced data interpretation";
export function dossier(name: string, entities: string, data: string) {
  const names = entities.split("|");
  const exhibits: Exhibit[] = data
    .trim()
    .split("\n")
    .map((line, i) => {
      const [title, ...columns] = line.trim().split("|");
      const headers = columns.map((c) => c.split(":")[0]);
      const values = columns.map((c) => c.split(":")[1].trim().split(" "));
      if (values.some((v) => v.length !== names.length)) throw Error(title);
      return {
        title: String.fromCharCode(65 + i) + " · " + title,
        rows: [
          ["Unit", ...headers],
          ...names.map((n, j) => [n, ...values.map((v) => v[j])]),
        ],
      };
    });
  const items: Question[] = [];
  function add(
    level: number,
    text: string,
    options: string[],
    why: string,
    cells: string,
    hint: string,
    concept = "weighted",
  ) {
    const id =
      "brief-" +
      name.split(" · ")[0].toLowerCase().replaceAll(" ", "-") +
      "-" +
      (items.length + 1);
    items.push({
      id,
      cat: 0,
      skill: dataSkill,
      level,
      text,
      collection: name,
      exhibits,
      choices: shuffle(options, Math.imul(31337, items.length + 1)),
      key: options[0],
      why,
      hint,
      concept,
      cells: cells.split(" ").filter(Boolean),
      ratingReason: [
        "Read or transform a single figure",
        "Select inputs and combine two or three steps",
        "Reconcile sources, filters or alternative bases",
      ][level],
    });
  }
  return { items, add, exhibits };
}

const repairs = dossier(
  "Bench Works · April service review",
  "York|Exeter|Dundee",
  `
Completed work |April jobs:1200 900 1500
One return visit per affected job|April affected (%):5 8 4
Follow-up costs|£ per visit:42 32 48
Workshop staffing|April technicians:12 9 10
Previous month|March jobs:1000 750 1250
Training plans|Budget (£):30000 44000 25000|Training (%):8 6 10`,
);
const { add } = repairs;
const cities = ["York", "Exeter", "Dundee"];
add(
  0,
  "Which workshop finished the largest number of jobs in April?",
  ["Dundee", "Exeter", "York", "A tie"],
  "Dundee completed 1,500 jobs. York had 1,200 and Exeter had 900. Compare April totals directly, without adjusting for team size.",
  "A",
  "Check the reporting month.",
  "units",
);
add(
  1,
  "Which workshop had the most April jobs requiring a return visit?",
  ["Exeter", "York", "Dundee", "York and Dundee jointly"],
  "Exeter had 900 × 8% = 72. York and Dundee tied at 60 each (1,200 × 5% and 1,500 × 4%). The largest workshop has the lowest rate.",
  "A B",
  "Multiply each rate by its own base.",
);
add(
  2,
  "Which workshop had the highest April return costs, and by how much did it exceed the runner-up?",
  ["Dundee by £360", "Exeter by £12", "Dundee by £576", "York by £216"],
  "York cost 1,200 × 5% × £42 = £2,520, Exeter 900 × 8% × £32 = £2,304 and Dundee 1,500 × 4% × £48 = £2,880. Subtract the second highest from the highest. £576 compares the extremes, £216 compares the bottom two and visit counts alone cannot measure cost.",
  "A B C",
  "Rank total costs before subtracting.",
);
add(
  2,
  "What percentage of the network’s April jobs required a return visit, to two decimal places?",
  ["5.33%", "5.67%", "6.40%", "4.00%"],
  "Add affected jobs (60 + 72 + 60) and divide by all 3,600 jobs. 192 ÷ 3,600 gives 5.33%. Averaging the three percentages gives each city equal weight. March volumes and the lowest local rate answer different questions.",
  "A B",
  "Count jobs across all sites before dividing.",
);
add(
  1,
  "Which workshop earned the highest profit in April?",
  ["Insufficient information", ...cities],
  "The jobs have no selling prices and most costs are missing. Neither volume, staffing nor return costs alone can rank profits.",
  "",
  "List the two sides of a profit calculation.",
  "cash",
);
add(
  1,
  "How much did April output per technician at Dundee exceed the network average by, in jobs to two decimals?",
  ["33.87", "50.00", "30.00", "116.13"],
  "Dundee delivered 1,500 ÷ 10 = 150. Network output was 3,600 ÷ 31 = 116.13. Subtract this from 150. Using either smaller site alone gives a gap of 50.",
  "A D",
  "Use total workers for the network average.",
);
add(
  1,
  "At a limit of 110 April jobs per technician, how many extra people would Dundee alone need?",
  ["4", "3", "14", "5"],
  "1,500 ÷ 110 is 13.64. Round up to 14 staff, then deduct the 10 already employed. Three more still leave 70 jobs uncovered.",
  "A3 D3",
  "Round capacity requirements up to a whole person.",
  "units",
);
add(
  1,
  "How much training money is set aside across all three sites?",
  ["£7,540", "£7,920", "£7,500", "£99,000"],
  "York allocates £2,400, Exeter £2,640 and Dundee £2,500. Sum those amounts. Applying the simple average of 8% to £99,000 ignores different budgets.",
  "F",
  "Convert each allocation into pounds.",
);
add(
  1,
  "If each site had repeated its March volume, how many fewer jobs would the network have completed in April?",
  ["600", "300", "750", "500"],
  "April totalled 3,600 against March’s 3,000. Subtract the totals. A single workshop’s increase misses the others.",
  "A E",
  "Calculate the change in job counts.",
  "units",
);
add(
  2,
  "Which workshop’s training allocation would cover its full April return bill with money to spare?",
  ["Exeter", "Dundee", "York", "All three"],
  "Compare allocation less cost. York has £2,400 − £2,520 = −£120. Exeter has £2,640 − £2,304 = £336. Dundee has £2,500 − £2,880 = −£380. A high allocation percentage alone does not guarantee a surplus.",
  "A B C F",
  "Compare two cash totals for each workshop.",
);
export const repairQuestions = repairs.items;
