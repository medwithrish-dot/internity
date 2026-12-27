import { pythonTask } from "./pythonTasks.ts";
import { workshops } from "./challengeWorkshops.ts";
export type Case = { args: unknown[]; expected: unknown };
export const tracks = [
  "Foundations",
  "Lists & strings",
  "Interview patterns",
  "Stretch challenges",
];
export type Task = {
  id: string;
  title: string;
  track: number;
  concept: string;
  minutes: number;
  brief: string;
  lesson: string;
  params: string;
  starter: string;
  tests: Case[];
  hint: string;
  solution: string;
  cost: string;
  probe: string;
};
export function task(
  id: string,
  title: string,
  track: number,
  concept: string,
  minutes: number,
  params: string,
  brief: string,
  cost: string,
  probe: string,
  cases: [unknown[], unknown][],
): Task {
  return pythonTask({
    id,
    title,
    track,
    concept,
    minutes,
    params,
    brief,
    cost,
    probe,
    tests: cases.map(([args, expected]) => ({ args, expected })),
  });
}
export const challenges: Task[] = [
  task(
    "ticket-budget",
    "Split a team budget",
    0,
    "Variables & return",
    4,
    "budget, people",
    "Share a whole number of pounds equally across a team. Return the whole pounds per person, rounding down. There is always at least one person.",
    "O(1) time and space. The number of calculations is fixed.",
    "How would you also return the amount left over?",
    [
      [[50, 4], 12],
      [[15, 3], 5],
      [[0, 2], 0],
      [[3, 5], 0],
    ],
  ),
  task(
    "doors",
    "Check the guest list",
    0,
    "Conditions",
    5,
    "registered, seats",
    "Return True only if the student is registered and at least one seat is free. Otherwise return False.",
    "O(1) time and space.",
    "Which test would catch a mistaken use of or instead of and?",
    [
      [[true, 2], true],
      [[true, 0], false],
      [[false, 8], false],
      [[false, 0], false],
    ],
  ),
  task(
    "sum",
    "Total a fundraising drive",
    0,
    "Loops",
    6,
    "donations",
    "Return the sum of the donations, given in pence. Empty lists should give zero.",
    "O(n) time to visit n donations. One total uses O(1) extra space.",
    "What happens if return sits inside the loop?",
    [
      [[[10, 25, 5]], 40],
      [[[]], 0],
      [[[7]], 7],
      [[[0, 2, 2, 0]], 4],
    ],
  ),
  task(
    "slugs",
    "Make a project slug",
    0,
    "Strings",
    6,
    "name",
    "Turn a project name into a lowercase URL label. Trim the ends and replace every single internal space with a hyphen. Input contains only letters and single spaces between words.",
    "O(n) time and space for n characters.",
    "How could you deal with repeated internal spaces?",
    [
      [[" Demo Day "], "demo-day"],
      [["HELLO"], "hello"],
      [["One Two Three"], "one-two-three"],
      [[""], ""],
    ],
  ),
  task(
    "count",
    "Count passing tests",
    0,
    "Iteration & boundaries",
    7,
    "scores, threshold",
    "Count how many scores meet or exceed the pass threshold.",
    "O(n) time, O(1) extra space.",
    "How do you test the boundary without looking at the implementation?",
    [
      [[[4, 5, 7], 5], 2],
      [[[1, 1], 1], 2],
      [[[], 9], 0],
      [[[0, 2], 5], 0],
    ],
  ),
  task(
    "peak",
    "Find peak demand",
    0,
    "Debugging",
    7,
    "loads",
    "Fix the starter code to return the highest change in usage. A non-empty list can contain only negative numbers.",
    "O(n) time, O(1) extra space.",
    "What contract would you agree for empty input?",
    [
      [[[-5, -1, -4]], -1],
      [[[0]], 0],
      [[[1, 8, 3]], 8],
      [[[-11]], -11],
    ],
  ),
  task(
    "tags",
    "Remove duplicate tags",
    1,
    "Sets",
    8,
    "tags",
    "Return the unique project tags, keeping the first appearance of each. Treat case as significant.",
    "O(n) expected time and O(n) space.",
    "What changes if case should be ignored but original spelling retained?",
    [
      [[["py", "ai", "py"]], ["py", "ai"]],
      [[[]], []],
      [[["A", "a", "A"]], ["A", "a"]],
      [[["x", "x"]], ["x"]],
    ],
  ),
  task(
    "filter",
    "Pick projects under budget",
    1,
    "Objects & filtering",
    9,
    "projects, budget",
    "Return the names of projects costing at most the given budget, in input order. Each dictionary has name and cost.",
    "O(n) time and up to O(n) additional space.",
    "Can you combine filtering and mapping in one loop?",
    [
      [
        [
          [
            { name: "Bus", cost: 12 },
            { name: "Bike", cost: 5 },
          ],
          6,
        ],
        ["Bike"],
      ],
      [[[], 0], []],
      [
        [
          [
            { name: "A", cost: 0 },
            { name: "B", cost: 1 },
          ],
          0,
        ],
        ["A"],
      ],
      [
        [
          [
            { name: "X", cost: 5 },
            { name: "Y", cost: 4 },
          ],
          5,
        ],
        ["X", "Y"],
      ],
    ],
  ),
  task(
    "first",
    "First unique initial",
    1,
    "Frequency maps",
    12,
    "letters",
    "Return the first lowercase letter that appears exactly once, or an empty string if none does.",
    "O(n) expected time and O(k) space for k distinct letters.",
    "Why can’t you stop at the first letter you see?",
    [
      [["abbacde"], "c"],
      [[""], ""],
      [["xxyy"], ""],
      [["abc"], "a"],
    ],
  ),
  task(
    "runs",
    "Longest attendance streak",
    1,
    "Running state",
    10,
    "days",
    "Each day is 1 for attendance or 0 for absence. Return the longest unbroken run of ones.",
    "O(n) time and O(1) extra space.",
    "How would you return the first day of the best run?",
    [
      [[[1, 1, 0, 1]], 2],
      [[[]], 0],
      [[[0, 0]], 0],
      [[[1, 0, 1, 1, 1]], 3],
    ],
  ),
  task(
    "diff",
    "Find the fastest improvement",
    1,
    "Adjacent pairs",
    10,
    "scores",
    "Return the largest positive increase from one score to the very next. Return zero if no improvement exists.",
    "O(n) time, O(1) space.",
    "Why does tracking the minimum so far solve a different problem?",
    [
      [[[1, 3, 6]], 3],
      [[[8, 3]], 0],
      [[[]], 0],
      [[[-2, 4, 1]], 6],
    ],
  ),
  task(
    "palindrome",
    "Check a mirror code",
    1,
    "Two pointers",
    12,
    "code",
    "Return whether a string of English letters and spaces reads the same backwards. Ignore spaces and case.",
    "O(n) time and O(1) extra space for the two positions.",
    "What would you change to ignore punctuation too?",
    [
      [["Never odd or even"], true],
      [["AB a"], true],
      [["abc"], false],
      [[""], true],
    ],
  ),
  task(
    "pairs",
    "Find a team pairing",
    2,
    "Hash lookup",
    15,
    "numbers, target",
    "Return the indices of two different entries that sum to target. Return the pair with the earliest second index, then earliest first index. Return [] if no pair exists.",
    "O(n) expected time and O(n) space. Enumerating every pair takes O(n²) time.",
    "How does the dictionary trade memory for speed?",
    [
      [
        [[3, 2, 4], 6],
        [1, 2],
      ],
      [
        [[3, 3], 6],
        [0, 1],
      ],
      [[[3], 6], []],
      [
        [[-2, -2, 7], 5],
        [0, 2],
      ],
      [
        [[0, 1, -1, 0], 0],
        [1, 2],
      ],
    ],
  ),
  task(
    "brackets",
    "Validate a nested formula",
    2,
    "Stacks",
    15,
    "text",
    "Return True if all brackets are correctly matched and nested. Input contains only ( ) [ ] characters.",
    "O(n) time and O(n) space for deeply nested input.",
    "Why do separate counters miss crossing pairs?",
    [
      [["([])"], true],
      [["([)]"], false],
      [["]"], false],
      [["("], false],
      [[""], true],
    ],
  ),
  task(
    "search",
    "Find the first available slot",
    2,
    "Binary search",
    18,
    "slots, target",
    "Given sorted start times in minutes, return the first index with value at least target. If none qualifies, return the list length.",
    "O(log n) time, O(1) extra space. The sorted order is essential.",
    "What happens if you return immediately on equality?",
    [
      [[[2, 4, 4, 8], 4], 1],
      [[[], 1], 0],
      [[[3, 5], 6], 2],
      [[[3, 4], 1], 0],
      [[[1, 5, 9], 6], 2],
    ],
  ),
  task(
    "window",
    "Busiest time window",
    2,
    "Sliding windows",
    15,
    "visits, k",
    "Find the largest sum of exactly k consecutive hourly visitor counts. Counts are non-negative and k is between one and the list length.",
    "O(n) time and O(1) space instead of summing k values for each start.",
    "How would negative readings affect the initial best value?",
    [
      [[[2, 1, 7, 3], 2], 10],
      [[[0, 4], 1], 4],
      [[[2, 2, 2], 3], 6],
      [[[9, 2, 1, 4], 2], 11],
    ],
  ),
  task(
    "merge",
    "Merge calendar blocks",
    3,
    "Sorting & intervals",
    22,
    "slots",
    "Merge overlapping or touching [start,end] intervals into sorted blocks. Times are whole minutes and start is less than end.",
    "O(n log n) time for sorting and O(n) space for the result and sorted copy.",
    "How would you change this if back-to-back events must remain separate?",
    [
      [
        [
          [
            [5, 8],
            [1, 3],
            [3, 6],
          ],
        ],
        [[1, 8]],
      ],
      [[[]], []],
      [
        [
          [
            [1, 9],
            [2, 3],
          ],
        ],
        [[1, 9]],
      ],
      [
        [
          [
            [12, 15],
            [3, 4],
          ],
        ],
        [
          [3, 4],
          [12, 15],
        ],
      ],
    ],
  ),
  task(
    "network",
    "Shortest introduction chain",
    3,
    "Breadth-first search",
    25,
    "graph, start, end",
    "Each index is a student. Its list contains the indices they can introduce you to directly. Starting at start, return the fewest introductions to reach end, or −1. All indices are valid.",
    "O(V + E) time for V students and E connections. O(V) extra space.",
    "Why might depth-first search find a longer route first?",
    [
      [[[[1, 2], [2], [3], []], 0, 3], 2],
      [[[[1], [0], []], 0, 2], -1],
      [[[[]], 0, 0], 0],
      [[[[1], []], 1, 0], -1],
    ],
  ),
  task(
    "desk-ledger",
    "Reconcile a trading desk",
    3,
    "Running totals by symbol",
    22,
    "entries",
    "Process up to 50,000 rows in time order. Each row is [symbol, action, amount]. A fill changes the open units by a signed amount. A move changes the quote by a signed number of pence. A fee costs the stated pence once. At each report (amount 0), append the cumulative gain in pence for that symbol to your result list. Start every symbol at zero. Short positions are allowed. All numbers are integers and amounts have magnitude at most 1,000.",
    "O(n) expected time and O(s) working space for s symbols, excluding the output.",
    "How would you report the combined gain across all symbols in constant time?",
    [
      [
        [
          [
            ["L", "fill", 10],
            ["L", "move", 3],
            ["L", "fill", -4],
            ["L", "move", -2],
            ["L", "report", 0],
          ],
        ],
        [18],
      ],
      [
        [
          [
            ["B", "report", 0],
            ["B", "fee", 8],
            ["B", "report", 0],
          ],
        ],
        [0, -8],
      ],
      [
        [
          [
            ["C", "fill", -6],
            ["C", "move", -3],
            ["C", "report", 0],
            ["C", "fee", 4],
            ["C", "report", 0],
          ],
        ],
        [18, 14],
      ],
      [
        [
          [
            ["K", "fill", 5],
            ["S", "fill", 2],
            ["K", "move", 9],
            ["S", "move", -8],
            ["S", "report", 0],
            ["K", "report", 0],
          ],
        ],
        [-16, 45],
      ],
      [
        [
          [
            ["T", "move", 9],
            ["T", "fill", 2],
          ],
        ],
        [],
      ],
    ],
  ),
  task(
    "stairs",
    "Count build sequences",
    3,
    "Dynamic programming",
    20,
    "n",
    "A build must advance n stages. Each release can advance one or two stages. Count the ordered ways to reach exactly n, where 0 ≤ n ≤ 40. There is one way to stay at zero.",
    "O(n) time and O(1) extra space, since earlier counts can be discarded.",
    "How would you support a third release size?",
    [
      [[0], 1],
      [[1], 1],
      [[4], 5],
      [[10], 89],
      [[40], 165580141],
    ],
  ),
  ...workshops(task),
].sort((a, b) => a.track - b.track);
export const findTask = (slug: string) => challenges.find((t) => t.id === slug);

const freeIds = new Set(
  tracks.flatMap((_, i) =>
    challenges
      .filter((q) => q.track === i)
      .slice(0, 2)
      .map((q) => q.id),
  ),
);
export const isFreeChallenge = (id: string) => freeIds.has(id);

// Only send public catalogue fields to the browser. Solutions, test cases and
// starter code stay on the server until a challenge is opened with access.
export function challengeCatalogue() {
  return challenges.map(({ id, title, minutes, track, concept, brief }) => ({
    id,
    title,
    minutes,
    track,
    concept,
    description: brief.split(/(?<=\.)\s+/, 1)[0],
    free: isFreeChallenge(id),
  }));
}
export type ChallengePreview = ReturnType<typeof challengeCatalogue>[number];
