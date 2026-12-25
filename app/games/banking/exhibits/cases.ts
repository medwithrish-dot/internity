export type Table = {
  title: string;
  columns: string[];
  rows: (string | number)[][];
};
export type Pie = { title: string; labels: string[]; shares: number[] };
export type Exhibit = {
  title: string;
  note: string;
  tables?: Table[];
  pies?: Pie[];
};

const segments = ["Personal", "Private", "Individual"];
const mix: Exhibit = {
  title: "Customer mix",
  note: "2012 · Each customer belongs to one segment. Select a slice or label to compare its share across zones.",
  pies: [
    [55, 25, 20],
    [85, 5, 10],
    [45, 25, 30],
  ].map((shares, i) => ({
    title: "Zone " + "ABC"[i],
    labels: segments,
    shares,
  })),
};
const categories = [
  "Advisory",
  "IT equipment",
  "Bonuses",
  "Training",
  "Savings",
];
const budget: Exhibit = {
  title: "Department budgets",
  note: "Select a slice or label to highlight the same category in both departments, where available.",
  pies: [
    {
      title: "Production · £5.9m",
      labels: [...categories, "Maintenance", "Software"],
      shares: [35, 15, 16, 6, 5, 20, 3],
    },
    {
      title: "Finance · £6.2m",
      labels: [...categories, "Equities", "Subscriptions"],
      shares: [25, 7, 12, 10, 10, 31, 5],
    },
  ],
};
const ratings: Exhibit = {
  title: "Customer priorities",
  note: "2012 · Share of customers who value each feature. Multiple responses were allowed. Each row is a zone and age group.",
  tables: [
    {
      title: "Positive responses (%)",
      columns: [
        "Group",
        "Return",
        "Liquidity",
        "Tax relief",
        "Security",
        "Other",
      ],
      rows: [
        ["A · ≤25", 25, 30, 32, 23, 3],
        ["B · ≤25", 20, 21, 32, 31, 2],
        ["C · ≤25", 32, 41, 42, 33, 1],
        ["A · 26–50", 39, 26, 55, 34, 1],
        ["B · 26–50", 37, 20, 42, 37, 3],
        ["C · 26–50", 38, 38, 51, 4, 5],
        ["A · >50", 15, 12, 50, 40, 2],
        ["B · >50", 17, 10, 38, 44, 1],
        ["C · >50", 18, 9, 39, 46, 3],
      ],
    },
  ],
};
const funds: Exhibit = {
  title: "Investment funds",
  note: "Zone A · Number of individual participants in millions, split by age.",
  tables: [
    {
      title: "Participants (millions)",
      columns: ["Age", "2010", "2011", "2012"],
      rows: [
        ["Under 20", 0.2, 0.6, 0.7],
        ["20–25", 4.2, 4.5, 4.9],
        ["26–30", 4.2, 4.2, 4.1],
        ["31–40", 6, 7.1, 7.7],
        ["41–50", 7.6, 8, 9.5],
        ["51–60", 5.7, 6.2, 6.5],
        ["61–65", 4.2, 4.3, 5],
        ["Over 65", 2, 2.2, 2.3],
      ],
    },
  ],
};
const assets: Exhibit = {
  title: "Financial assets",
  note: "2011 · The figures are per person in euros. Population counts are in millions.",
  tables: [
    {
      title: "Assets by zone",
      columns: ["Zone", "Mean assets (€)", "Population (m)"],
      rows: [
        ["A", "30,000", 10.5],
        ["B", "37,000", 50],
        ["C", "35,000", 61],
        ["D", "33,000", 42.8],
        ["E", "31,500", 12.6],
        ["F", "32,500", 17.6],
      ],
    },
  ],
};
const branches: Exhibit = {
  title: "Branch network",
  note: "Branches open at the end of each year.",
  tables: [
    {
      title: "Number of branches",
      columns: ["Zone", "2010", "2011", "2012"],
      rows: [
        ["A", 120, 140, 210],
        ["B", 180, 250, 310],
        ["C", 260, 280, 290],
      ],
    },
  ],
};
const courses: Exhibit = {
  title: "Training attendance",
  note: "New practice data · Attendance counts for the last quarter.",
  tables: [
    {
      title: "Course bookings attended",
      columns: ["Course", "Working hours", "Out of hours"],
      rows: [
        ["Management", 46, 64],
        ["IT skills", 87, 50],
        ["Communication", 60, 60],
        ["Safety", 49, 52],
        ["Design", 82, 59],
        ["Accounting", 93, 71],
      ],
    },
  ],
};
const property: Exhibit = {
  title: "Property purchases",
  note: "New practice data · Hammersmith portfolio. Ignore transaction fees.",
  tables: [
    {
      title: "Acquisitions this year",
      columns: ["Use", "Area (m²)", "Price (£/m²)"],
      rows: [
        ["Office", "3,600", "4,250"],
        ["Retail", "2,200", "8,000"],
        ["Industrial", "4,000", "4,200"],
        ["Residential", "2,500", "7,440"],
      ],
    },
  ],
};

function item(
  exhibit: Exhibit,
  prompt: string,
  options: string[],
  answer: number,
  work: string,
) {
  return { exhibit, prompt, options, answer, work };
}
export const cases = [
  item(
    mix,
    "How many percentage points higher is the Personal share in Zone B than in Zone C?",
    ["30", "35", "40", "45"],
    2,
    "Personal accounts represent 85% in B and 45% in C. Subtract the shares to get 40 percentage points.",
  ),
  item(
    mix,
    "If Zone A has 2 million customers, how many more use Private than Individual banking?",
    ["100,000", "250,000", "400,000", "500,000"],
    0,
    "The gap is 25% − 20% = 5% of Zone A. Multiply 2,000,000 by 0.05 to get 100,000.",
  ),
  item(
    ratings,
    "Which group has the widest gap between its highest and lowest response rates, including Other?",
    ["C · ≤25", "A · >50", "C · 26–50", "A · 26–50"],
    3,
    "For each row, subtract the smallest rate from the largest. Zone A, ages 26–50, has a 55% tax relief rate and 1% Other rate. Its 54-point spread beats the next largest, 48 points for A over 50.",
  ),
  item(
    ratings,
    "For people aged 25 or younger, which zone has the largest excess of liquidity over security, and by how much?",
    ["A, 7 points", "C, 8 points", "B, 10 points", "C, 9 points"],
    1,
    "Subtract security from liquidity for each zone. A gives 30 − 23 = 7, B gives 21 − 31 = −10 and C gives 41 − 33 = 8 percentage points.",
  ),
  item(
    funds,
    "In 2011 the under-20s held €12,000 each on average. What was the total value of their fund holdings?",
    ["€720m", "€2,400m", "€7,200m", "€8,400m"],
    2,
    "The 2011 figure is 0.6 million. Multiplying 600,000 by €12,000 gives €7,200,000,000, or €7,200m.",
  ),
  item(
    funds,
    "Which age band added the most participants between 2010 and 2012, in absolute terms?",
    ["Under 20", "31–40", "61–65", "41–50"],
    3,
    "The 41–50 group grew by 9.5 − 7.6 = 1.9 million. The next largest increase was 1.7 million for ages 31–40.",
  ),
  item(
    funds,
    "What was the percentage growth in participants aged 20–30 combined from 2010 to 2012, to one decimal place?",
    ["7.1%", "6.7%", "8.3%", "16.7%"],
    0,
    "Combine the 20–25 and 26–30 rows. Growth from 8.4m to 9.0m is 0.6 ÷ 8.4 × 100 = 7.14%, rounded to 7.1%.",
  ),
  item(
    assets,
    "What is the range of the six zone means?",
    ["€5,500", "€7,000", "€33,000", "€67,000"],
    1,
    "The largest mean is €37,000 in B. Subtract the smallest, €30,000 in A, to find the €7,000 range.",
  ),
  item(
    assets,
    "What is the combined per-person mean for zones A and B, to the nearest euro?",
    ["€33,500", "€34,215", "€35,785", "€36,500"],
    2,
    "Weight each mean by population. (€30,000 × 10.5 + €37,000 × 50) ÷ 60.5 = €35,785.12, which rounds to €35,785.",
  ),
  item(
    branches,
    "Which zone recorded the highest percentage growth in branches from 2010 to 2012?",
    ["A", "B", "C", "A and B tied"],
    0,
    "Divide each increase by the starting count. A grew by 90 ÷ 120 = 75%, B by 130 ÷ 180 ≈ 72.2% and C by 30 ÷ 260 ≈ 11.5%.",
  ),
  item(
    branches,
    "What proportion of the network was in Zone B at the end of 2011, to the nearest whole per cent?",
    ["29%", "34%", "39%", "37%"],
    3,
    "The network had 140 + 250 + 280 = 670 branches. Zone B accounted for 250 ÷ 670 × 100 ≈ 37.3%, or 37%.",
  ),
  item(
    budget,
    "How much more does Production allocate to Training than to Savings?",
    ["£5,900", "£59,000", "£295,000", "£649,000"],
    1,
    "The difference is 6% − 5% = 1 percentage point. One per cent of £5,900,000 is £59,000.",
  ),
  item(
    budget,
    "How much more does Finance allocate to Training than Production does?",
    ["£236,000", "£248,000", "£266,000", "£325,000"],
    2,
    "Finance allocates 10% of £6.2m = £620,000. Production allocates 6% of £5.9m = £354,000. The difference is £266,000.",
  ),
  item(
    courses,
    "Which two courses attracted more attendees out of hours than during working hours?",
    [
      "Management and IT skills",
      "Communication and Safety",
      "Design and Accounting",
      "Management and Safety",
    ],
    3,
    "Compare the two columns within each row. Only Management (64 > 46) and Safety (52 > 49) had higher out-of-hours counts. Communication was tied.",
  ),
  item(
    property,
    "How much was invested in the Hammersmith property type with the smallest purchased area?",
    ["£15.3m", "£17.6m", "£16.8m", "£18.6m"],
    1,
    "The smallest area was 2,200 m² for Retail. Multiply 2,200 by £8,000 per m² to get £17,600,000.",
  ),
];
export const people = ["Steven", "John", "Lucy", "Michael", "Mary"];
export const fields = ["Language", "Experience", "Incentive"];
export const choices = [
  ["Beginner", "Intermediate", "Upper intermediate", "Advanced", "Proficient"],
  ["6 months", "1 year", "2 years", "5 years", "10+ years"],
  ["Cash", "Holiday", "Promotion", "Profit share", "Training"],
];
export const solution = [
  [4, 2, 0],
  [1, 0, 4],
  [0, 4, 1],
  [2, 1, 3],
  [3, 3, 2],
];
export const clues = [
  "Use each value once per category. Language and experience run from lowest to highest in the menus.",
  "The newest hire is intermediate and wants neither cash nor profit share.",
  "Lucy is a beginner and has more experience than Mary.",
  "The person seeking cash is proficient and has worked here for more than a year.",
  "Michael joined exactly one year after Steven and before John.",
  "Mary has five years of experience and ranks second in language ability.",
  "The beginner wants holiday. Mary wants promotion.",
];
export const deduction =
  "Mary has five years, so Lucy has 10+ years. The only remaining one-year gap places Steven at two years, Michael at one and John at six months. John is intermediate. Lucy is a beginner and Mary is advanced. Only Steven can take cash and be proficient, leaving Michael upper intermediate. With holiday and promotion assigned, John must choose training, leaving profit share for Michael.";
