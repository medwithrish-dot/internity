// Each trace is small enough to work through by hand. The companion
// exercise asks learners to apply the idea to a different problem.
export type Trace = {
  title: string;
  idea: string;
  python: string;
  javascript: string;
  choices: string[];
  answer: number;
  explain: string;
  exercise: string;
};
export const topics: Trace[] = [
  {
    title: "Read a function",
    idea: "A function names a calculation. Parameters stand for values you’ll supply when you call it. Trace the call by replacing each parameter with its actual value. Return sends the result to the caller.",
    python:
      "def delivery(base, parcels):\n    fee = parcels * 2\n    return base + fee\n\nprint(delivery(3, 4))",
    javascript:
      "function delivery(base, parcels) {\n  const fee = parcels * 2;\n  return base + fee;\n}\nconsole.log(delivery(3, 4));",
    choices: ["8", "11", "14"],
    answer: 1,
    explain:
      "The call gives base the value 3 and parcels the value 4. The fee is 4 × 2 = 8. The function returns 3 + 8 and the last line prints 11.",
    exercise: "ticket-budget",
  },
  {
    title: "Choose a branch",
    idea: "A condition asks a yes-or-no question. An early return finishes the call immediately. Test the boundary itself, then a value either side of it.",
    python:
      "def charge(n):\n    if n <= 5:\n        return 0\n    return (n - 5) * 4\n\nprint(charge(5))",
    javascript:
      "function charge(n) {\n  if (n <= 5) return 0;\n  return (n - 5) * 4;\n}\nconsole.log(charge(5));",
    choices: ["0", "5", "20"],
    answer: 0,
    explain:
      "The ≤ test includes five. That branch returns zero and execution exits the function. With six orders, only one order costs four.",
    exercise: "tiered-fees",
  },
  {
    title: "Trace a loop",
    idea: "A loop repeats a block. A running total carries information from one iteration to the next. Draw a row for each trip through the loop and record any changed variables.",
    python:
      "balance = 10\nfor change in [4, -9, 2]:\n    balance += change\nprint(balance)",
    javascript:
      "let balance = 10;\nfor (const change of [4, -9, 2]) {\n  balance += change;\n}\nconsole.log(balance);",
    choices: ["−3", "14", "7"],
    answer: 2,
    explain:
      "Start at 10. Add 4 for 14, subtract 9 for 5, then add 2 for 7. The print statement runs once, after the loop.",
    exercise: "cash-warning",
  },
  {
    title: "Index a list",
    idea: "The first position has index zero. A slice keeps the starting position and excludes the ending position. Its length is the difference between the two indexes for a valid forward range.",
    python:
      "values = [3, 7, 8, 12]\npart = values[1:3]\nprint(part[0] + part[1])",
    javascript:
      "const values = [3, 7, 8, 12];\nconst part = values.slice(1, 3);\nconsole.log(part[0] + part[1]);",
    choices: ["10", "15", "27"],
    answer: 1,
    explain:
      "Indexes 1 and 2 hold 7 and 8. The new list starts at index zero again. Their sum is 15.",
    exercise: "daily-route",
  },
  {
    title: "Count by key",
    idea: "A dictionary or map lets you look up a value by name. For an unseen name start its count at zero, then add one. This avoids rescanning the whole list for each name.",
    python:
      "counts = {}\nfor k in ['a', 'b', 'a']:\n    counts[k] = counts.get(k, 0) + 1\nprint(counts['a'])",
    javascript:
      "const counts = new Map();\nfor (const k of ['a', 'b', 'a']) {\n  counts.set(k, (counts.get(k) ?? 0) + 1);\n}\nconsole.log(counts.get('a'));",
    choices: ["1", "3", "2"],
    answer: 2,
    explain:
      "The first a stores 1. The b gets its own counter. When a reappears its previous value is 1, so the final count for a is 2.",
    exercise: "first",
  },
  {
    title: "Undo with a stack",
    idea: "A stack works like a pile of trays. Push onto the end and pop from the same end. The most recent addition is the first one removed.",
    python:
      "history = [4, 6]\nhistory.append(9)\nhistory.pop()\nprint(history.pop())",
    javascript:
      "const history = [4, 6];\nhistory.push(9);\nhistory.pop();\nconsole.log(history.pop());",
    choices: ["6", "9", "4"],
    answer: 0,
    explain:
      "The first pop discards 9, leaving 4 and 6. The second pop removes 6 and returns it. Only 4 remains.",
    exercise: "undo",
  },
  {
    title: "Move a window",
    idea: "To move a fixed-size group one place, remove the oldest value and add the next one. Every step uses a constant number of operations regardless of the group’s width.",
    python:
      "sales = [2, 5, 4, 6]\ntotal = sum(sales[:3])\ntotal += sales[3] - sales[0]\nprint(total)",
    javascript:
      "const sales = [2, 5, 4, 6];\nlet total = sales[0] + sales[1] + sales[2];\ntotal += sales[3] - sales[0];\nconsole.log(total);",
    choices: ["11", "15", "17"],
    answer: 1,
    explain:
      "The first three values total 11. Add 6 and remove 2 to get 15. Check directly with the last three values, 5 + 4 + 6.",
    exercise: "window",
  },
  {
    title: "Search a sorted range",
    idea: "When values are sorted you can discard half the candidates by looking at the middle one. Here high is just beyond the last candidate. A qualifying midpoint could be the earliest answer, so keep it as the boundary.",
    python:
      "times = [2, 4, 4, 9]\nlo, hi = 0, len(times)\nmid = (lo + hi) // 2\nif times[mid] >= 4:\n    hi = mid\nprint(hi)",
    javascript:
      "const times = [2, 4, 4, 9];\nlet lo = 0, hi = times.length;\nconst mid = Math.floor((lo + hi) / 2);\nif (times[mid] >= 4) hi = mid;\nconsole.log(hi);",
    choices: ["1", "4", "2"],
    answer: 2,
    explain:
      "The middle index is 2. The value there is 4, so high moves to index 2. This is one step. Repeating the search would locate the first 4 at index 1.",
    exercise: "first-quote",
  },
  {
    title: "Trace a recursive call",
    idea: "Recursion breaks a function into a smaller version of itself. First identify the stopping case. Then write down what each call is waiting for and work back out.",
    python:
      "def total(n):\n    if n == 0:\n        return 0\n    return n + total(n - 1)\n\nprint(total(3))",
    javascript:
      "function total(n) {\n  if (n === 0) return 0;\n  return n + total(n - 1);\n}\nconsole.log(total(3));",
    choices: ["6", "3", "9"],
    answer: 0,
    explain:
      "total(3) waits for total(2), which waits for total(1), which reaches total(0). The chain returns 0, 1, 3 and finally 6. Every step reduces n.",
    exercise: "target-sprint",
  },
  {
    title: "Reuse a smaller answer",
    idea: "Dynamic programming stores results of smaller problems. If the only moves are one or two steps, the routes to a new position split into two groups by the last move.",
    python:
      "ways = [1, 1]\nfor i in range(2, 5):\n    ways.append(ways[i-1] + ways[i-2])\nprint(ways[4])",
    javascript:
      "const ways = [1, 1];\nfor (let i = 2; i < 5; i++) {\n  ways.push(ways[i-1] + ways[i-2]);\n}\nconsole.log(ways[4]);",
    choices: ["4", "5", "8"],
    answer: 1,
    explain:
      "There is one way to stay put and one to reach step 1. The next three counts are 2, 3 and 5. If only the last two counts are needed, the entire list can be replaced with two variables.",
    exercise: "stairs",
  },
];
