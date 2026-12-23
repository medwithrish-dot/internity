export const budgets = [
  {
    title: "Plan a new shop",
    budget: 80000,
    categories: ["Fit-out", "Stock", "Reserve"],
    brief: "Fit-out costs £32,000. The first stock order costs £20,000. Keep the rest in reserve.",
    parts: [40, 25],
    why: "Each 1% is £800. Dividing each cost by £800 gives 40% for fit-out and 25% for stock.",
  },
  {
    title: "Fund a product launch",
    budget: 60000,
    categories: ["Events", "Ads", "Design"],
    brief: "Design costs £15,000. Split the remaining funds between events and ads in a ratio of 2 to 3.",
    parts: [30, 45],
    why: "After design, five equal shares split £45,000. Events take two shares (£18,000) and ads take three (£27,000).",
  },
  {
    title: "Revise a travel budget",
    budget: 50000,
    categories: ["Rail", "Hotels", "Meals"],
    brief: "Rail rises 20% from £15,000. Hotels fall 10% from £25,000. Give the balance to meals.",
    parts: [36, 45],
    why: "Rail increases to £18,000 and hotels fall to £22,500. Divide each by £50,000 to get the new shares.",
  },
  {
    title: "Share an investment fund",
    budget: 150000,
    categories: ["Wind", "Solar", "Storage"],
    brief: "Storage gets £30,000. Solar gets £24,000 more than wind. Allocate the full fund.",
    parts: [32, 48],
    why: "Set aside £30,000 and the £24,000 difference. Halving £96,000 puts £48,000 into wind and £72,000 into solar.",
  },
  {
    title: "Balance a training plan",
    budget: 120000,
    categories: ["Courses", "Mentors", "Software"],
    brief: "Mentors cost £36,000. Software takes a fifth of the funds left after mentors. Spend the rest on courses.",
    parts: [56, 30],
    why: "A fifth of £84,000 is £16,800 for software. Courses get £67,200, or 56% of the original budget.",
  },
];

export type Tile = { shape: number; dots: number; side: number };

// Shapes in reading order. The orange marker starts at the top, then moves clockwise.
export const matrices = [
  {
    make: (row: number, col: number) => ({ shape: (row + col) % 3, dots: 1, side: 0 }),
    answer: 2,
    why: "The shapes cycle from circle to diamond to square. Each row starts one step later. The last row needs a diamond.",
  },
  {
    make: (row: number, col: number) => ({ shape: 0, dots: row + 1, side: (row + col) % 4 }),
    answer: 0,
    why: "The marker moves a quarter turn clockwise with each step right or down. The bottom row has three dots, with the last marker at the top.",
  },
  {
    make: (row: number, col: number) => ({ shape: row, dots: 1 + ((col + 2 * row) % 3), side: col }),
    answer: 3,
    why: "Each row has its own shape. The marker is at the bottom in column three. The final row runs through two, three and then one dot.",
  },
  {
    make: (row: number, col: number) => ({ shape: (col + 2 * row) % 3, dots: 3 - col, side: (row - col + 4) % 4 }),
    answer: 1,
    why: "Each column fixes the dot count. Moving right cycles circle, diamond, square and moves the marker anticlockwise. The last tile is a circle with one dot and a top marker.",
  },
  {
    make: (row: number, col: number) => ({ shape: (2 * col + row + 2) % 3, dots: 1 + ((row + col) % 3), side: (2 * row + col + 1) % 4 }),
    answer: 2,
    why: "Every row contains one of each shape and each dot count. The marker turns clockwise across the row and flips sides down each column. The missing square has two dots and a left marker.",
  },
];

export function matrixOptions(round: number) {
  const { make, answer } = matrices[round];
  const tile = make(2, 2);
  const shape = (tile.shape + 1) % 3;
  const side = (tile.side + 3) % 4;
  const dots = 1 + (tile.dots % 3);
  const others = [
    { ...tile, shape, side },
    { ...tile, side, dots },
    { ...tile, dots, shape },
  ];
  others.splice(answer, 0, tile);
  return others;
}

export const verdicts = ["True", "False", "Cannot tell"];
export const reports = [
  {
    title: "Quarterly dispatch",
    lines: [
      "The depot dispatched 8,000 parcels in the March quarter.",
      "The on-time rate rose from 88% in the December quarter to 92% in the March quarter.",
      "A software upgrade was completed in February.",
    ],
    claim: "The on-time rate improved by four percentage points.",
    verdict: 0, evidence: 1,
    why: "Subtract 88% from 92% to get four percentage points. The number of parcels does not affect the difference in rates.",
  },
  {
    title: "Regional hiring",
    lines: [
      "Manchester had the largest number of applicants per vacancy.",
      "The London team advertised 24 roles and received 600 applications.",
      "All offices use the same interview format.",
    ],
    claim: "Manchester received more applications in total than London.",
    verdict: 2, evidence: 0,
    why: "The comparison is per vacancy. A higher ratio can still mean fewer applications if Manchester had fewer vacancies.",
  },
  {
    title: "Library access",
    lines: [
      "The city launched a pilot at six libraries in April.",
      "At least one branch in each district already offered evening sessions.",
      "Two of the six pilot libraries close at midday on Saturdays.",
    ],
    claim: "All six pilot libraries stay open until at least 4 pm on Saturdays.",
    verdict: 1, evidence: 2,
    why: "Two branches close at midday. Even one exception would disprove a claim about all six.",
  },
  {
    title: "Retail research",
    lines: [
      "The research team ran a voluntary poll for two weeks.",
      "Only shoppers who bought online last month could answer the poll.",
      "Of those who responded, 64% preferred home delivery.",
    ],
    claim: "Every poll respondent bought online last month.",
    verdict: 0, evidence: 1,
    why: "An online purchase was a requirement for responding. That does not imply that every eligible buyer responded.",
  },
  {
    title: "Fleet costs",
    lines: [
      "Fuel spending fell in the first quarter after the company replaced its vans.",
      "The business reports mileage annually in December.",
      "The fleet now serves three neighbouring counties.",
    ],
    claim: "Replacing the vans caused the reduction in fuel spending.",
    verdict: 2, evidence: 0,
    why: "The spending change came after the replacement. The report does not isolate the effect of prices or miles driven.",
  },
];
