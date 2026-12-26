import { workshops } from "./challengeWorkshops.ts";
export type Case = { args: unknown[]; expected: unknown };
export const tracks = [
  "Foundations",
  "Arrays & strings",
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
  lesson: string,
  hint: string,
  body: string,
  cost: string,
  probe: string,
  cases: [unknown[], unknown][],
  starter = "  // Write your code here\n  return null;",
): Task {
  const wrap = (content: string) =>
    "function solve(" + params + ") {\n" + content + "\n}";
  return {
    id,
    title,
    track,
    concept,
    minutes,
    brief,
    lesson,
    params,
    hint,
    cost,
    probe,
    starter: wrap(starter),
    solution: wrap(
      body
        .split("\n")
        .map((l) => "  " + l)
        .join("\n"),
    ),
    tests: cases.map(([args, expected]) => ({ args, expected })),
  };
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
    "A function takes inputs in brackets and sends a result back with return. The / operator divides. Math.floor(3.8) gives 3. A const stores a value you won’t reassign.",
    "Replace the zero with the budget divided by the team size.",
    "const share = budget / people;\nreturn Math.floor(share);",
    "O(1) time and space. The number of calculations is fixed.",
    "How would you also return the amount left over?",
    [
      [[50, 4], 12],
      [[15, 3], 5],
      [[0, 2], 0],
      [[3, 5], 0],
    ],
    "  const share = 0;\n  return Math.floor(share);",
  ),
  task(
    "doors",
    "Check the guest list",
    0,
    "Conditions",
    5,
    "registered, seats",
    "Return true only if the student is registered and at least one seat is free. Otherwise return false.",
    "A comparison like seats > 0 produces a boolean, true or false. && is true when both sides are true. A single = assigns a value. Use === when testing equality.",
    "Combine the registration flag and a positive seat count with &&.",
    "return registered && seats > 0;",
    "O(1) time and space.",
    "Why would using || admit the wrong people?",
    [
      [[true, 2], true],
      [[true, 0], false],
      [[false, 8], false],
      [[false, 0], false],
    ],
    "  return registered;",
  ),
  task(
    "sum",
    "Total a fundraising drive",
    0,
    "Loops",
    6,
    "donations",
    "Return the sum of the donations, given in pence. Empty lists should give zero.",
    "An array is an ordered list. A for...of loop gives you each item in turn. Start a running total with let because it changes. total += value adds value to total.",
    "Add each donation inside the loop. Return after the loop finishes.",
    "let total = 0;\nfor (const amount of donations) total += amount;\nreturn total;",
    "O(n) time to visit n donations. One total uses O(1) extra space.",
    "What happens if return sits inside the loop?",
    [
      [[[10, 25, 5]], 40],
      [[[]], 0],
      [[[7]], 7],
      [[[0, 2, 2, 0]], 4],
    ],
    "  let total = 0;\n  for (const amount of donations) {\n    // Update total\n  }\n  return total;",
  ),
  task(
    "slugs",
    "Make a project slug",
    0,
    "Strings",
    6,
    "name",
    "Turn a project name into a lowercase URL label. Trim the ends and replace every single internal space with a hyphen. Input contains only letters and single spaces between words.",
    "Strings have methods. trim() removes outer whitespace. toLowerCase() changes case. replaceAll('a', 'b') returns a new string, leaving the original untouched.",
    "Chain the three methods in the order the task gives them.",
    "return name.trim().toLowerCase().replaceAll(' ', '-');",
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
    "scores, pass",
    "Count how many scores meet or exceed the pass threshold.",
    "An if block runs only when its condition is true. Use >= to include equality. count++ increases a counter by one.",
    "Set the count to zero before iterating. Try a score exactly equal to the threshold.",
    "let count = 0;\nfor (const s of scores) {\n  if (s >= pass) count++;\n}\nreturn count;",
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
    "Indices start at zero. loads[0] is the first reading. An initial value outside the data can accidentally become the answer.",
    "Use a real measurement as the starting maximum.",
    "let best = loads[0];\nfor (const x of loads) best = Math.max(best, x);\nreturn best;",
    "O(n) time, O(1) extra space.",
    "What contract would you agree for empty input?",
    [
      [[[-5, -1, -4]], -1],
      [[[0]], 0],
      [[[1, 8, 3]], 8],
      [[[-11]], -11],
    ],
    "  let best = 0;\n  for (const x of loads) best = Math.max(best, x);\n  return best;",
  ),
  task(
    "tags",
    "Remove duplicate tags",
    1,
    "Sets",
    8,
    "tags",
    "Return the unique project tags, keeping the first appearance of each. Treat case as significant.",
    "A Set stores distinct values in insertion order. new Set(list) builds one from an array. Use [...collection] to get an array back.",
    "Build one Set from the tags, then spread its contents into a new array.",
    "return [...new Set(tags)];",
    "O(n) expected time and O(n) space.",
    "What changes if case should be ignored but original spelling retained?",
    [
      [[["js", "ai", "js"]], ["js", "ai"]],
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
    "Return the names of projects costing at most the given budget, in input order. Each object has name and cost.",
    "Use p.cost to read a field. filter keeps items matching a condition. map turns each kept item into a new value. The arrow p => p.name means take p and return its name.",
    "Filter before mapping. Once you have only names, the prices are gone.",
    "return projects.filter(p => p.cost <= budget).map(p => p.name);",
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
    "A Map links a key to a value. Use get to read a count and set to update it. The expression counts.get(c) ?? 0 gives zero when the key is missing.",
    "Count every letter once. Then scan the original string again to preserve order.",
    "const counts = new Map();\nfor (const c of letters) counts.set(c, (counts.get(c) ?? 0) + 1);\nfor (const c of letters) if (counts.get(c) === 1) return c;\nreturn '';",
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
    "Maintain two values. One describes the run ending now. The other remembers the best run seen anywhere. The conditional x ? a : b selects a when x is truthy.",
    "Reset the current length at every zero, but never reset the best.",
    "let best = 0, current = 0;\nfor (const day of days) {\n  current = day ? current + 1 : 0;\n  best = Math.max(best, current);\n}\nreturn best;",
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
    "A loop starting at index 1 can safely look back at index i − 1. The last valid index is length − 1.",
    "Subtract the previous value from the current value. Do not compare non-adjacent scores.",
    "let best = 0;\nfor (let i=1; i<scores.length; i++) {\n  best = Math.max(best, scores[i] - scores[i-1]);\n}\nreturn best;",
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
    "Two pointers can inspect a string from opposite ends. Move both inwards after matching a pair. A mismatch gives an immediate answer.",
    "Normalise the input first. Empty strings and one letter both pass.",
    "const s = code.replaceAll(' ', '').toLowerCase();\nfor (let i=0, j=s.length-1; i<j; i++,j--) {\n  if (s[i] !== s[j]) return false;\n}\nreturn true;",
    "O(n) time and O(n) space for the cleaned copy.",
    "Could you skip spaces while scanning the original string?",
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
    "Store the first index for each number. To complete x, look for target − x among earlier values. Checking before insertion prevents reusing the same index.",
    "Only insert a value when the map does not have it already.",
    "const first = new Map();\nfor (let i=0; i<numbers.length; i++) {\n  const x = numbers[i], need = target-x;\n  if (first.has(need)) return [first.get(need),i];\n  if (!first.has(x)) first.set(x,i);\n}\nreturn [];",
    "O(n) expected time and O(n) space. Enumerating every pair takes O(n²) time.",
    "What trade-off do you make by keeping the map?",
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
    "Return true if all brackets are correctly matched and nested. Input contains only ( ) [ ] characters.",
    "A stack is last in, first out. Array.push adds to the top and pop removes the most recent value. Each opening mark creates an obligation to close it later.",
    "Push the expected closing symbol. A closing symbol must match the last expectation. Finish with an empty stack.",
    "const stack = [];\nfor (const c of text) {\n  if (c === '(') stack.push(')');\n  else if (c === '[') stack.push(']');\n  else if (stack.pop() !== c) return false;\n}\nreturn stack.length === 0;",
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
    "Given sorted start times in minutes, return the first index with value at least target. If none qualifies, return the array length.",
    "Keep a half-open search interval [lo, hi). The answer can be hi. Each comparison removes about half the candidates, so doubling the input adds about one step.",
    "If the middle value is large enough it might be the first match. Keep that boundary.",
    "let lo=0, hi=slots.length;\nwhile (lo<hi) {\n  const mid=Math.floor((lo+hi)/2);\n  if (slots[mid]<target) lo=mid+1;\n  else hi=mid;\n}\nreturn lo;",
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
    "Two windows one hour apart overlap in every position except two. Add the incoming hour, subtract the hour falling out and keep the best complete window.",
    "The first complete window ends at index k − 1. Start subtracting at index k.",
    "let sum=0,best=0;\nfor (let i=0;i<visits.length;i++) {\n  sum+=visits[i];\n  if(i>=k) sum-=visits[i-k];\n  if(i>=k-1) best=Math.max(best,sum);\n}\nreturn best;",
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
    "Sort by start using a numeric comparator. After sorting, an interval can extend only the most recent merged block or start a new one.",
    "Use the larger end when combining. A short meeting can sit entirely inside a longer meeting.",
    "const out=[];\nfor (const [a,b] of slots.slice().sort((x,y)=>x[0]-y[0])) {\n  const last=out.at(-1);\n  if(last && a<=last[1]) last[1]=Math.max(last[1],b);\n  else out.push([a,b]);\n}\nreturn out;",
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
    "graph, from, to",
    "Each index is a student. Its list contains the indices they can introduce you to directly. Starting at from, return the fewest introductions to reach to, or −1. All indices are valid.",
    "Explore neighbours in distance order using a queue. Store each discovered distance and never enqueue the same student twice. Use an index into the queue to avoid shifting its contents.",
    "Set the start distance to zero. Unvisited students start with distance −1.",
    "const dist=graph.map(()=>-1), queue=[from];\ndist[from]=0;\nfor(let i=0;i<queue.length;i++){\n  const v=queue[i];\n  for(const u of graph[v]) if(dist[u]===-1){\n    dist[u]=dist[v]+1;\n    queue.push(u);\n  }\n}\nreturn dist[to];",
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
    "Process up to 50,000 rows in time order. Each row is [symbol, action, amount]. A fill changes the open units by a signed amount. A move changes the quote by a signed number of pence. A fee costs the stated pence once. At each report (amount 0), append the cumulative gain in pence for that symbol to your result array. Start every symbol at zero. Short positions are allowed. All numbers are integers and amounts have magnitude at most 1,000.",
    "A move contributes the current position times the change in price. A fill changes future exposure and leaves any gains already earned in the running total. A report reads that total without resetting it.",
    "Keep two numbers for each symbol, its position and its cumulative gain. Test a price drop while short.",
    `const book = new Map();
const reports = [];
for (const [symbol, action, amount] of entries) {
  if (!book.has(symbol)) book.set(symbol, {units:0, gain:0});
  const line = book.get(symbol);
  if (action === "fill") line.units += amount;
  if (action === "move") line.gain += line.units * amount;
  if (action === "fee") line.gain -= amount;
  if (action === "report") reports.push(line.gain);
}
return reports;`,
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
    "Every route ends with either a one-stage move or a two-stage move. These disjoint cases give a recurrence using the previous two counts.",
    "Start with one way for zero and one way for one. Update both values together.",
    "let a=1,b=1;\nfor(let i=2;i<=n;i++) [a,b]=[b,a+b];\nreturn b;",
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
