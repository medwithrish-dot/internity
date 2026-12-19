import { shuffle, type Question } from "./types.ts";
export const reasoningCases: Question[] = [];
function choice(
  id: string,
  cat: number,
  skill: string,
  level: number,
  text: string,
  options: string[],
  why: string,
  hint: string,
  diagram?: number[],
  context?: string,
) {
  reasoningCases.push({
    id: "reason-" + id,
    cat,
    skill,
    level,
    text,
    choices: shuffle(
      options,
      Math.imul(7817 + reasoningCases.length, 2654435761) >>> 0,
    ),
    key: options[0],
    why,
    hint,
    diagram,
    context,
  });
}

const shapes = ["Circle", "Triangle", "Square", "Diamond"];
const grids: [string, number, number, string, string, string][] = [
  [
    "01212020",
    1,
    0,
    "Each row shifts the previous row one place left, wrapping at the edge. Which tile is missing?",
    "Track the first tile of the middle row.",
    "The middle row is triangle, square, circle. Moving the triangle to the right end completes the last row.",
  ],
  [
    "30113001",
    3,
    0,
    "Each new row moves one tile from one end to the other in the same way. Which tile completes the grid?",
    "Look for the old position of the first tile in row two.",
    "The last tile moves to the front. The row triangle, diamond, circle becomes circle, triangle, diamond.",
  ],
  [
    "03131212",
    0,
    1,
    "Each diagonal running down and left is constant. Along the top and right edges the shapes repeat in a cycle of four. Which tile follows?",
    "Trace the top row then continue down the right edge.",
    "Circle, diamond, triangle, square is one full cycle. The next tile is a circle.",
  ],
  [
    "03220302",
    3,
    1,
    "In each row the last tile is the shape missing from the first two, using only circle, square and diamond. Complete the last row.",
    "Cross off the two shapes already present.",
    "Circle and square leave diamond. The order of the pair makes no difference.",
  ],
  [
    "03321130",
    0,
    1,
    "In each row, one tile is different and the remaining two match. The different tile is always first. What is missing?",
    "Compare columns two and three.",
    "The two right tiles must match. The middle tile in row three is a circle.",
  ],
  [
    "01210222",
    2,
    1,
    "Each column uses three identical tiles or three different tiles. Which shape makes the last column valid?",
    "Look at the top two tiles in the right column.",
    "Both are squares, so the column cannot contain three different tiles. The last tile must also be a square.",
  ],
  [
    "22013133",
    0,
    2,
    "Compare the first pair in each row. Matching shapes produce one output and different shapes produce another. What is the third output?",
    "Classify the first two rows as same or different.",
    "The first pair matches and gives a circle. Two diamonds match too, so they give the same output.",
  ],
  [
    "01322121",
    1,
    2,
    "In each column the bottom tile copies either the top or the middle tile, alternating between the two sources. Which tile is missing?",
    "Find which source column one uses, then switch for column two.",
    "The bottom row takes the middle tile in column one and the top tile in column two. Column three returns to the middle row, giving a triangle.",
  ],
  [
    "01212323",
    0,
    1,
    "Read down each column. Each step advances one place in the same repeating four-shape cycle. Which tile completes it?",
    "Use the overlaps between the first two columns to reconstruct the cycle.",
    "Circle, triangle, square and diamond form the cycle. Circle follows diamond.",
  ],
  [
    "30121010",
    3,
    2,
    "The bottom row is a reflection of the top row across a vertical line through the middle column. Which tile completes it?",
    "Look at the tile the same distance from the centre on the opposite side.",
    "Read diamond, circle, triangle from right to left to get triangle, circle, diamond.",
  ],
  [
    "01223013",
    1,
    2,
    "The final tile must differ from both tiles above it and from its neighbour on the left. Which shape fits?",
    "For the final tile use the two above it and its neighbour on the left.",
    "The two above are square and circle and the neighbour is diamond. The remaining shape is triangle.",
  ],
  [
    "03111323",
    1,
    2,
    "Moving down, the first column advances one place per row in the cycle circle, triangle, square, diamond. The other two columns move together by a different constant number of places. Which tile completes the third column?",
    "Compare the two entries in column three and repeat that change.",
    "Triangle advances two places to diamond. Two more places take it back to triangle.",
  ],
];
grids.forEach(([digits, k, level, text, hint, why], i) => {
  choice(
    "grid-" + i,
    4,
    "Shape matrices",
    level,
    text,
    [shapes[k], ...shapes.filter((_, j) => j !== k)],
    why,
    hint,
    [...digits].map(Number),
  );
});

type Puzzle = [
  id: string,
  context: string,
  hint: string,
  tasks: [string, string, string, string, string][],
];
const puzzles: Puzzle[] = [
  [
    "talks",
    "Four talks run in slots 1 to 4, one per slot. Research runs immediately before Sales. Design runs before Finance. Finance cannot run last.",
    "Treat Research and Sales as a single block.",
    [
      [
        "Which talk must open the event?",
        "Design",
        "Finance",
        "Research",
        "Finance must have Design before it and cannot be last. The two-slot block can only occupy slots 3 and 4.",
      ],
      [
        "In which slot does Finance run?",
        "2",
        "3",
        "4",
        "Putting Finance third would leave no room for both Design before it and the consecutive Research and Sales block. It follows Design in slot two.",
      ],
      [
        "Which pair of talks can run consecutively in that order?",
        "Finance then Research",
        "Research then Design",
        "Sales then Finance",
        "The only order is Design, Finance, Research, Sales. Research cannot be split from Sales.",
      ],
      [
        "If each slot lasts 25 minutes from 10:00 with no gaps, when does Sales begin?",
        "11:15",
        "10:50",
        "11:40",
        "The block follows Design and Finance. Sales is fourth and starts after 75 minutes.",
      ],
    ],
  ],
  [
    "floors",
    "Four teams occupy different floors numbered 1 to 4 from bottom to top. Legal sits immediately above Audit. Data is above Legal. Sales is not on floor 1.",
    "Try all three positions for the adjacent pair.",
    [
      [
        "Which team is on the lowest floor?",
        "Audit",
        "Legal",
        "Sales",
        "Legal and Data both need a team below them. Sales cannot be first, leaving Audit.",
      ],
      [
        "What is the lowest possible floor for Data?",
        "3",
        "2",
        "4",
        "Audit and Legal take floors one and two. Data can be on three with Sales on four.",
      ],
      [
        "How many valid allocations of teams to floors are there?",
        "2",
        "1",
        "3",
        "Audit must be first and Legal second. Data and Sales can occupy the remaining floors in either order.",
      ],
      [
        "If Sales sits immediately below Data, which team is immediately above Legal?",
        "Sales",
        "Data",
        "Audit",
        "Audit and Legal occupy floors one and two. Sales must take three to be immediately below Data.",
      ],
    ],
  ],
  [
    "panels",
    "Pick exactly three panellists from Ana, Ben, Cy, Dev and Eve. Ana and Ben cannot both serve. If Cy serves, Dev must serve. Eve is required.",
    "Reserve Eve’s place, then test the possible remaining pairs.",
    [
      [
        "Which pair can serve with Eve?",
        "Cy and Dev",
        "Ana and Cy",
        "Ana and Ben",
        "Cy needs Dev and Ana cannot serve alongside Ben. Cy and Dev meet both restrictions.",
      ],
      [
        "Who besides Eve must serve on every panel?",
        "Dev",
        "Ben",
        "Cy",
        "Without Dev, Cy is excluded. That leaves Ana and Ben, who cannot serve together.",
      ],
      [
        "How many different panels satisfy all three rules?",
        "3",
        "2",
        "4",
        "Every panel has Eve and Dev. The final seat can go to Ana, Ben or Cy.",
      ],
      [
        "If Ana joins the panel, who must be excluded alongside Ben?",
        "Cy",
        "Dev",
        "Eve",
        "Ana and Eve take two seats. Cy would also require Dev, which would need two more seats.",
      ],
    ],
  ],
  [
    "courier",
    "A courier visits a bank, café, depot, exhibition and florist once each. The depot is third. The café is immediately after the bank. The florist is before the exhibition.",
    "The bank and café cannot straddle the depot.",
    [
      [
        "Which stop could be first on the courier route?",
        "Florist",
        "Exhibition",
        "Café",
        "The florist can precede the exhibition in the first two positions. Both other choices need an earlier stop.",
      ],
      [
        "Which pair of positions could the bank and café occupy together?",
        "4 and 5",
        "2 and 4",
        "2 and 3",
        "They must be adjacent and neither can take the depot’s third position.",
      ],
      [
        "If the exhibition is second, which stop comes directly after the depot?",
        "Bank",
        "Café",
        "Florist",
        "The florist must be first. The bank and café occupy the remaining two positions in that order.",
      ],
      [
        "If the bank comes before the depot, how many stops lie between the café and the exhibition?",
        "2",
        "1",
        "3",
        "Bank and café must occupy the first two stops. The depot and florist then precede the exhibition, giving two intervening stops.",
      ],
    ],
  ],
];
for (const [id, context, hint, tasks] of puzzles)
  tasks.forEach(([text, key, b, c, why], i) =>
    choice(
      id + "-" + i,
      5,
      "Constraint puzzles",
      i === 0 ? 1 : 2,
      text,
      [key, b, c],
      why,
      hint,
      undefined,
      context,
    ),
  );

const inference: [string, string, string, string, string][] = [
  [
    "A careers fair attracted 20% more visitors but registrations fell. Assuming each visitor could register once, what must have changed?",
    "Registrations per visitor fell",
    "The total number of stands fell",
    "Fewer visitors were eligible",
    "The numerator fell while the positive denominator rose. Stand numbers and eligibility are unknown.",
  ],
  [
    "A shop’s revenue per order rose after a minimum spend was introduced. Which finding most directly challenges the claim that total revenue rose?",
    "Order numbers halved while revenue per order rose by a tenth",
    "The share of orders containing more than one product rose",
    "A rival shop introduced a similar minimum spend",
    "Half as many orders at 110% of the old value give 55% of the old total.",
  ],
  [
    "An app reduced its average load time by removing results from older devices. What would best test whether performance actually improved?",
    "Compare the same mix of devices before and after",
    "Increase the sample of recently released devices",
    "Calculate the median for only the new version",
    "Keeping the device mix fixed removes a change in composition that could explain the lower mean.",
  ],
  [
    "A manager predicts shorter queues from adding a second till. What would most weaken the prediction?",
    "The current till regularly waits for a single upstream packing station",
    "Most customers already use contactless payment",
    "The new till is identical to the current one",
    "If packing limits throughput and the till is often idle, more till capacity may do little.",
  ],
  [
    "A scheme reports that 90% of surveyed alumni now have jobs. Only alumni who had previously reported finding work received the survey invitation. Which change most improves the employment estimate?",
    "Sample from a complete alumni list and follow up non-respondents",
    "Ask more employed alumni to complete the same questionnaire",
    "Collect detailed salary data from the existing respondents",
    "The original invitation rule excludes alumni who never reported finding work. A complete sampling frame lets that group appear.",
  ],
  [
    "Two branches have the same median waiting time. Which claim still needs evidence?",
    "Their proportion of waits above 30 minutes is the same",
    "Their reported middle waiting times are equal",
    "Neither branch has a lower median than the other",
    "Medians describe the centre. The upper tails can have very different lengths and frequencies.",
  ],
];
inference.forEach(([text, key, b, c, why], i) =>
  choice(
    "inference-" + i,
    3,
    "Evaluating evidence",
    1,
    text,
    [key, b, c],
    why,
    "Separate what was measured from the conclusion being claimed.",
  ),
);
const chance: [string, string, string, string, string][] = [
  [
    "A box contains three red and two blue badges. Two are drawn uniformly without replacement. What is the probability they have different colours?",
    "3/5",
    "1/2",
    "6/25",
    "There are ten unordered pairs. Each of three reds pairs with either blue, giving six favourable pairs.",
  ],
  [
    "Two friends independently pick one of four interview slots uniformly. Given that at least one chose slot 1, what is the chance both chose it?",
    "1/7",
    "1/4",
    "1/16",
    "Of 16 ordered pairs, nine avoid slot 1. Exactly one of the seven remaining pairs has both in slot 1.",
  ],
  [
    "A team picks a chair and a different recorder uniformly from five people. What is the probability Fran gets either role?",
    "2/5",
    "1/4",
    "9/25",
    "There are 20 ordered choices. Fran chairs in four and records in another four.",
  ],
  [
    "A fair coin is tossed three times. Given that the first and last tosses match, what is the probability of exactly two heads?",
    "1/4",
    "1/2",
    "3/8",
    "The possibilities are HHH, HTH, THT and TTT. Only HTH has exactly two heads.",
  ],
  [
    "An urn holds four numbered balls, 1 to 4. Draw two uniformly without replacement. What is the expected larger number?",
    "10/3",
    "5/2",
    "3",
    "Among six pairs the maximum is 2 once, 3 twice and 4 three times. Divide 2 + 6 + 12 by six.",
  ],
  [
    "A recruiter randomly orders four distinct CVs. What is the probability that Jo’s and Kim’s CVs are adjacent?",
    "1/2",
    "1/3",
    "2/3",
    "Treat the pair as one block. There are 3! orders of the blocks and two internal orders, giving 12 of 24 arrangements.",
  ],
];
chance.forEach(([text, key, b, c, why], i) =>
  choice(
    "chance-" + i,
    1,
    "Counting outcomes",
    i === 1 || i === 4 ? 2 : 1,
    text,
    [key, b, c],
    why,
    "List equally likely outcomes, then remove any ruled out by the condition.",
  ),
);
