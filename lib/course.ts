import type { Case } from "./challenges.ts";

function exercise(
  title: string,
  params: string,
  brief: string,
  examples: [unknown[], unknown][],
  hint: string,
  solution: string,
) {
  const tests: Case[] = examples.map(([args, expected]) => ({
    args,
    expected,
  }));
  const signature = "function solve(" + params + ") {\n";
  return {
    title,
    brief,
    tests,
    starter: signature + "  // Write your answer here\n}",
    hint,
    solution:
      signature +
      solution
        .split("\n")
        .map((line) => "  " + line)
        .join("\n") +
      "\n}",
  };
}

function question(
  prompt: string,
  options: [string, string, string],
  answer: number,
  why: string,
) {
  return { prompt, options, answer, why };
}

export const course = [
  {
    slug: "functions",
    title: "Your first function",
    minutes: 15,
    goal: "Turn a word problem into a calculation and return a result.",
    notes: [
      [
        "Start with the inputs",
        "JavaScript runs instructions in order. A function groups instructions under a name so you can run them again with new values. In solve(price, count), the names in brackets are parameters. Calling solve(3, 4) gives price the value 3 and count the value 4.",
      ],
      [
        "Calculate in small steps",
        "Use + to add, - to subtract, * to multiply and / to divide. Multiplication happens before addition. Put a sum in round brackets if it needs to happen first. Use const to give a value a name you will not reassign.",
      ],
      [
        "Return the answer",
        "The braces contain the function body. A return statement ends the call and gives a value back to the caller. Internity calls solve with several inputs and checks each returned value. Keep the function name and parameter order as supplied.",
      ],
    ],
    example:
      "function solve(price, count) {\n  const subtotal = price * count;\n  return subtotal + 2;\n}\n\nsolve(3, 4);",
    trace:
      "Four £3 tickets cost £12. A single £2 booking fee brings the result to 14. Try tracing solve(5, 1) yourself. You should get 7.",
    pitfall:
      "console.log shows a value while you debug. A function with no return gives the caller undefined, even when the log looks right.",
    practice: exercise(
      "Society budget",
      "budget, price, count",
      "Your society buys count tickets at price pounds each. Return the money left from budget. A negative result means you overspent.",
      [
        [[50, 3, 8], 26],
        [[10, 2, 5], 0],
        [[5, 4, 2], -3],
        [[16, 7, 0], 16],
      ],
      "Multiply price by count first. Subtract that cost from the starting budget.",
      "const cost = price * count;\nreturn budget - cost;",
    ),
    questions: [
      question(
        "What is the result of 3 + 4 * 2 in JavaScript?",
        ["14", "11", "9"],
        1,
        "Multiplication comes first. Add 3 to 8 to get 11.",
      ),
      question(
        "A function only runs console.log(12). What value does its caller receive?",
        ["12", "0", "undefined"],
        2,
        "Printing and returning are separate operations. The implicit return is undefined.",
      ),
      question(
        "A group splits the total of food and travel equally. Which expression gives each person’s share?",
        [
          "(food + travel) / people",
          "food + travel / people",
          "food / people + travel",
        ],
        0,
        "The brackets group both costs before the division.",
      ),
    ],
    mock: exercise(
      "Commute claim",
      "days, outward, home",
      "Return the total cost of travelling to work and back for days working days. Each day you pay outward pence to get there and home pence to return.",
      [
        [[3, 150, 200], 1050],
        [[0, 400, 300], 0],
        [[1, 0, 25], 25],
        [[5, 95, 75], 850],
      ],
      "Work out the cost of a single day, then scale it.",
      "return days * (outward + home);",
    ),
  },
  {
    slug: "decisions",
    title: "Decisions and boundaries",
    minutes: 18,
    goal: "Translate eligibility rules into conditions and check the cut-offs.",
    notes: [
      [
        "Compare values",
        "A comparison produces a Boolean value, true or false. The operators < and > exclude equality. Use <= or >= for inclusive limits and === for an exact match, including the type of the value.",
      ],
      [
        "Combine requirements",
        "Use && when both checks must pass, || when either is enough and ! to reverse a Boolean. A string is text between quotes. The string '18' and the number 18 have different types.",
      ],
      [
        "Deal with exceptions first",
        "An if block runs when its condition is true. A return inside it ends the function immediately. Check hard limits first so that later rules cannot override them. Try inputs just below, on and just above each limit.",
      ],
    ],
    example:
      "function solve(age, hasPass) {\n  if (age < 16) return false;\n  return age >= 18 || hasPass;\n}\n\nsolve(16, true);",
    trace:
      "At 16 the first comparison is false. The age check on the next line fails, but the pass satisfies the second condition, giving true.",
    pitfall:
      "A single = assigns a value. Use === to compare values in a condition.",
    practice: exercise(
      "Workshop entry",
      "places, member, invited",
      "Return true only when there is at least one place and the student is a member or has an invitation. member and invited are Booleans.",
      [
        [[1, true, false], true],
        [[0, true, true], false],
        [[5, false, true], true],
        [[2, false, false], false],
        [[0, false, true], false],
      ],
      "Reject a full workshop before checking the two ways to qualify.",
      "if (places < 1) return false;\nreturn member || invited;",
    ),
    questions: [
      question(
        "Which check accepts scores from 50 to 80 inclusive?",
        [
          "score >= 50 || score <= 80",
          "score > 50 && score < 80",
          "score >= 50 && score <= 80",
        ],
        2,
        "Both bounds must hold. Equality is allowed at each end.",
      ),
      question(
        "What is the result of '5' === 5?",
        ["false", "true", "5"],
        0,
        "The quoted value is a string. Strict equality requires the same type.",
      ),
      question(
        "An office closes at 17. The code accepts hour <= 17. Which test exposes the mistake?",
        ["16", "17", "18"],
        1,
        "At 17 the office is closed, but the code still accepts the hour.",
      ),
    ],
    mock: exercise(
      "Delivery fees",
      "total, member",
      "Return a fee in pence. Orders worth at least 4000 pence ship free for everyone. Members also get free delivery from 2000 pence inclusive. All other orders cost 350 pence to send.",
      [
        [[2500, true], 0],
        [[1999, true], 350],
        [[2000, true], 0],
        [[3999, false], 350],
        [[4000, false], 0],
        [[10, false], 350],
      ],
      "Test the universal threshold, then the member threshold.",
      "if (total >= 4000) return 0;\nif (member && total >= 2000) return 0;\nreturn 350;",
    ),
  },
  {
    slug: "loops",
    title: "Arrays and loops",
    minutes: 22,
    goal: "Scan a list once to count matches, add values or find a maximum.",
    notes: [
      [
        "Read an ordered list",
        "An array holds values in order. For const marks = [6, 9, 5], marks[0] is 6 and marks.length is 3. The final index is marks.length - 1. An empty array has length zero.",
      ],
      [
        "Carry a running result",
        "Use let for a value that changes. A for...of loop takes each value in turn. Start a total at zero, then write total += mark to add the current mark. To count matches, add 1 only when your condition holds.",
      ],
      [
        "Choose an initial value",
        "An empty loop leaves the starting result untouched. Zero works for sums and counts. For a maximum in a non-empty list, start with the first element so that lists of negative numbers work too. A single scan takes O(n) time, with work proportional to the number of items.",
      ],
    ],
    example:
      "function solve(marks) {\n  let total = 0;\n  for (const mark of marks) {\n    if (mark >= 5) total += mark;\n  }\n  return total;\n}\n\nsolve([6, 2, 5]);",
    trace:
      "The total starts at 0, becomes 6, stays at 6 for the rejected mark and ends at 11. An empty list returns 0.",
    pitfall:
      "Returning inside the loop can cut the scan short. Return the total once the loop has finished.",
    practice: exercise(
      "Count late trains",
      "delays",
      "Each value is a delay in minutes. Count trains at least five minutes late. Negative values mean early arrivals.",
      [
        [[[6, 0, 5, -1]], 2],
        [[[]], 0],
        [[[4, 4]], 0],
        [[[5, 5, 8]], 3],
      ],
      "Start at zero. Add one to the count for each qualifying delay.",
      "let count = 0;\nfor (const delay of delays) {\n  if (delay >= 5) count += 1;\n}\nreturn count;",
    ),
    questions: [
      question(
        "Which expression reads the final value of a non-empty array a?",
        ["a[a.length - 1]", "a[a.length]", "a[-1]"],
        0,
        "Indexing starts at zero, so four elements occupy indices 0 to 3.",
      ),
      question(
        "A maximum starts at zero. Which input reveals the bug?",
        ["[0, 2]", "[-2, -7]", "[3, -2]"],
        1,
        "The largest entry is -2. Neither negative value can replace zero.",
      ),
      question(
        "A loop visits every element exactly once. How many visits for an empty list?",
        ["1", "The loop never ends", "0"],
        2,
        "There are no values to visit, so the loop body never runs.",
      ),
    ],
    mock: exercise(
      "Overtime minutes",
      "shifts",
      "Each entry gives minutes worked in one shift. Return the total minutes above 480 across all shifts. A short shift cannot cancel overtime on another day.",
      [
        [[[500, 450, 490]], 30],
        [[[]], 0],
        [[[480, 0]], 0],
        [[[481, 481, 481]], 3],
        [[[650, 270]], 170],
      ],
      "Add the excess for each individual shift longer than 480 minutes.",
      "let extra = 0;\nfor (const minutes of shifts) {\n  if (minutes > 480) extra += minutes - 480;\n}\nreturn extra;",
    ),
  },
  {
    slug: "records",
    title: "Working with records",
    minutes: 22,
    goal: "Select useful fields from real-world data while preserving the original order.",
    notes: [
      [
        "Name the fields",
        "An object groups related values under named keys. For const job = { city: 'Leeds', open: true }, job.city reads the city. An array of objects lets you handle many records with the same fields.",
      ],
      [
        "Build a result list",
        "Create a fresh array with const result = []. Each call to result.push(value) adds a value to the end. const prevents reassigning result but still lets you add to it.",
      ],
      [
        "Separate selection from output",
        "Read each record. Decide whether it qualifies using its fields. Then add only the field the caller asked for. Scanning from left to right preserves order and duplicate values. The output can grow to the size of the input.",
      ],
    ],
    example:
      "function solve(jobs) {\n  const cities = [];\n  for (const job of jobs) {\n    if (job.open) cities.push(job.city);\n  }\n  return cities;\n}\n\nsolve([{city: 'York', open: true}]);",
    trace:
      "The only job is open, so the function appends its city to the new list. The result is ['York']. The original job still has both fields.",
    pitfall:
      "push returns the new length. Call it as a statement, then return the finished list after the loop.",
    practice: exercise(
      "Affordable rooms",
      "rooms, budget",
      "Each room has a name and a rent. Return the names of rooms with rent at or below budget, in input order.",
      [
        [
          [
            [
              { name: "Elm", rent: 90 },
              { name: "Oak", rent: 120 },
            ],
            100,
          ],
          ["Elm"],
        ],
        [[[], 50], []],
        [
          [
            [
              { name: "Z", rent: 30 },
              { name: "A", rent: 20 },
            ],
            30,
          ],
          ["Z", "A"],
        ],
        [[[{ name: "B", rent: 30 }], 29], []],
      ],
      "Compare room.rent with budget before appending room.name.",
      "const names = [];\nfor (const room of rooms) {\n  if (room.rent <= budget) names.push(room.name);\n}\nreturn names;",
    ),
    questions: [
      question(
        "Given a non-empty array of jobs, which expression reads the first city?",
        ["jobs.city[0]", "jobs[0].city", "jobs[1].city"],
        1,
        "Select the first object by index, then read its field.",
      ),
      question(
        "After const a = ['A']; what does a.push('B') return?",
        ["2", "'B'", "['A', 'B']"],
        0,
        "The array has two items after the append. The return value is its new length.",
      ),
      question(
        "A scan keeps every open job in input order. The cities are York, Bath, York and all jobs are open. What comes back?",
        ["['Bath', 'York']", "['York', 'Bath']", "['York', 'Bath', 'York']"],
        2,
        "Selection alone leaves ordering and duplicates intact.",
      ),
    ],
    mock: exercise(
      "Shortlist workshops",
      "events, limit",
      "Each event has a code, places and fee. Return the codes of events with a spare place and a fee no greater than limit. Keep input order.",
      [
        [
          [
            [
              { code: "UX", places: 2, fee: 4 },
              { code: "ML", places: 0, fee: 1 },
            ],
            5,
          ],
          ["UX"],
        ],
        [[[], 0], []],
        [
          [
            [
              { code: "B", places: 1, fee: 0 },
              { code: "A", places: 2, fee: 0 },
            ],
            0,
          ],
          ["B", "A"],
        ],
        [
          [
            [
              { code: "X", places: 3, fee: 3 },
              { code: "Y", places: 1, fee: 2 },
            ],
            2,
          ],
          ["Y"],
        ],
      ],
      "Both tests belong in the same condition. Append only the code.",
      "const codes = [];\nfor (const event of events) {\n  if (event.places > 0 && event.fee <= limit) codes.push(event.code);\n}\nreturn codes;",
    ),
  },
  {
    slug: "lookups",
    title: "Strings, sets and maps",
    minutes: 25,
    goal: "Clean messy text, spot duplicates and count repeated keys.",
    notes: [
      [
        "Make a consistent key",
        "A string is a sequence of characters. The method trim() removes spaces at the ends. toLowerCase() returns a lower-case copy. Chain these methods so that ' Lee ' and 'LEE' have the same key. Only combine values when the brief says they are equivalent.",
      ],
      [
        "Remember what you have seen",
        "Use const seen = new Set() for membership. seen.add(key) stores a key once, seen.has(key) tests membership and seen.size counts distinct keys. A set is useful when you only need to know whether something occurred.",
      ],
      [
        "Count with a map",
        "A Map pairs each key with a value. counts.get(key) returns undefined for a missing key. Use ?? 0 to supply zero in that case. Then counts.set(key, value) writes the new count. One scan with typical constant-time lookups avoids a second scan per item.",
      ],
    ],
    example:
      "function solve(names) {\n  const counts = new Map();\n  for (const name of names) {\n    const key = name.trim().toLowerCase();\n    counts.set(key, (counts.get(key) ?? 0) + 1);\n  }\n  return counts.get('lee') ?? 0;\n}\n\nsolve(['Lee', 'Sam', ' LEE ']);",
    trace:
      "The keys are lee, sam and lee. The first lee starts with zero. The second reads one and writes two. The result is 2.",
    pitfall:
      "String methods return new strings. Calling name.trim() on its own leaves name unchanged.",
    practice: exercise(
      "Unique attendees",
      "emails",
      "Count distinct email addresses after removing surrounding spaces and ignoring case. Ignore empty addresses.",
      [
        [[["A@X", " a@x ", "B@x"]], 2],
        [[[]], 0],
        [[[" ", ""]], 0],
        [[["x", "X", " y "]], 2],
      ],
      "Add each non-empty cleaned address to a Set, then read its size.",
      "const seen = new Set();\nfor (const email of emails) {\n  const key = email.trim().toLowerCase();\n  if (key !== '') seen.add(key);\n}\nreturn seen.size;",
    ),
    questions: [
      question(
        "Which structure directly stores a frequency for every name?",
        ["A single Boolean", "A Set of names", "A Map from name to count"],
        2,
        "A map lets each distinct key carry its own running value.",
      ),
      question(
        "What is the size of a Set after adding 'A', 'a', 'A' without cleaning?",
        ["1", "2", "3"],
        1,
        "The two capital versions share one key. The lower-case version has its own key.",
      ),
      question(
        "What does counts.get('x') ?? 0 give when x is missing?",
        ["0", "1", "undefined"],
        0,
        "The lookup gives undefined, so the fallback supplies zero.",
      ),
    ],
    mock: exercise(
      "First repeat",
      "codes",
      "Return the first code encountered for a second time, after trimming and converting to lower case. Return the cleaned code. Ignore blank entries and return an empty string if none repeats.",
      [
        [[["A", "B", " b ", "a"]], "b"],
        [[[]], ""],
        [[["L", " M "]], ""],
        [[[" ", "", " Z", "z"]], "z"],
        [[["x", "x", "y", "y"]], "x"],
      ],
      "Check membership before adding a key. You can return as soon as you find a repeat.",
      "const seen = new Set();\nfor (const code of codes) {\n  const key = code.trim().toLowerCase();\n  if (key === '') continue;\n  if (seen.has(key)) return key;\n  seen.add(key);\n}\nreturn '';",
    ),
  },
  {
    slug: "search",
    title: "Binary search",
    minutes: 30,
    goal: "Use a sorted list to find a boundary in logarithmic time.",
    notes: [
      [
        "Check the ordering",
        "Binary search needs a condition that goes from false to true at most once. In a list sorted from smallest to largest, every value after the first qualifying entry must also qualify. This lets you discard a whole group after checking one value.",
      ],
      [
        "Keep two boundaries",
        "Start lo at 0 and hi at the array length. Positions below lo are too small. Positions from hi onwards qualify. While lo < hi, round (lo + hi) / 2 down with Math.floor to get a valid middle index.",
      ],
      [
        "Shrink the unknown range",
        "If the middle qualifies, keep it as a candidate with hi = mid. Otherwise move lo to mid + 1. When the boundaries meet, lo is the first qualifying index or the length if none qualified. Halving the remaining range takes O(log n) steps and a constant number of variables.",
      ],
    ],
    example:
      "function solve(values, target) {\n  let lo = 0;\n  let hi = values.length;\n  while (lo < hi) {\n    const mid = Math.floor((lo + hi) / 2);\n    if (values[mid] >= target) hi = mid;\n    else lo = mid + 1;\n  }\n  return lo;\n}\n\nsolve([2, 5, 5, 8], 5);",
    trace:
      "The middle indices are 2, 1 and 0. Both fives qualify, so hi falls to 1. The value 2 fails, moving lo to 1. The result points to the first five.",
    pitfall:
      "Setting lo = mid can leave a one-item range unchanged forever. Exclude a failed middle index with mid + 1.",
    practice: exercise(
      "Next departure",
      "times, now",
      "Times are sorted minutes after midnight. Use binary search to return the index of the first departure strictly after now. Return -1 when there is none.",
      [
        [[[2, 5, 5, 9], 5], 3],
        [[[], 8], -1],
        [[[3, 5], 0], 0],
        [[[2, 2], 2], -1],
        [[[1, 4, 4], 2], 1],
      ],
      "Change the comparison in the worked example to >. Translate a final index equal to the length into -1.",
      "let lo = 0;\nlet hi = times.length;\nwhile (lo < hi) {\n  const mid = Math.floor((lo + hi) / 2);\n  if (times[mid] > now) hi = mid;\n  else lo = mid + 1;\n}\nif (lo === times.length) return -1;\nreturn lo;",
    ),
    questions: [
      question(
        "Which list supports binary search for the first value at least a target for every target?",
        ["[2, 2, 5, 9]", "[2, 9, 5, 9]", "[9, 8, 7, 6]"],
        0,
        "Only the ascending list guarantees that every item after a match qualifies.",
      ),
      question(
        "lo is 3 and hi is 4. The value at mid fails. Where must lo move?",
        ["2", "3", "4"],
        2,
        "The middle is 3. Advancing to 4 removes the final rejected item.",
      ),
      question(
        "How does the worst-case number of checks grow for this halving search?",
        ["O(n²)", "O(log n)", "O(n)"],
        1,
        "Every step removes roughly half of the remaining candidates.",
      ),
    ],
    mock: exercise(
      "Affordable fares",
      "fares, budget",
      "Fares are sorted in ascending order. Use binary search to return how many fares are at most budget, including duplicates.",
      [
        [[[2, 3, 3, 6], 3], 3],
        [[[], 4], 0],
        [[[3, 4], 1], 0],
        [[[4, 4], 4], 2],
        [[[1, 3, 9], 8], 2],
      ],
      "The first unaffordable fare has an index equal to the number of affordable fares. The array length works if all qualify.",
      "let lo = 0;\nlet hi = fares.length;\nwhile (lo < hi) {\n  const mid = Math.floor((lo + hi) / 2);\n  if (fares[mid] > budget) hi = mid;\n  else lo = mid + 1;\n}\nreturn lo;",
    ),
  },
  {
    slug: "windows",
    title: "Sliding windows",
    minutes: 30,
    goal: "Find the best consecutive stretch without recalculating every total.",
    notes: [
      [
        "Spot the pattern",
        "A window is a consecutive part of a list. A fixed-width window of size k moves one position at a time. In [4, 3, 8] the two windows of size two are [4, 3] and [3, 8]. Sorting would destroy this order.",
      ],
      [
        "Reuse the overlap",
        "In a for loop, let i = 0 sets the starting index, i < values.length checks whether to continue, and i++ advances one place. Add the value at i. Once i reaches k, subtract the value at i - k because it has left the window.",
      ],
      [
        "Check only full windows",
        "The first full window ends at index k - 1. From there keep the best sum with Math.max or Math.min. Start with the first complete sum or use -Infinity for a maximum and Infinity for a minimum. Each value enters and leaves at most once, so the work is O(n).",
      ],
    ],
    example:
      "function solve(values, k) {\n  let sum = 0;\n  let best = -Infinity;\n  for (let i = 0; i < values.length; i++) {\n    sum += values[i];\n    if (i >= k) sum -= values[i - k];\n    if (i >= k - 1) best = Math.max(best, sum);\n  }\n  return best;\n}\n\nsolve([4, 3, 8], 2);",
    trace:
      "The first full sum is 7. Add 8 and remove 4 to get 11. Keeping the larger total gives 11. Here k is always between 1 and the list length.",
    pitfall:
      "A partial window can look better than a valid one, especially when values are negative. Check the width before comparing.",
    practice: exercise(
      "Cheapest three days",
      "prices",
      "Return the lowest sum of three consecutive daily prices. There are at least three days.",
      [
        [[[4, 3, 8, 1, 1]], 10],
        [[[5, 5, 5]], 15],
        [[[2, 2, 2, 9]], 6],
        [[[9, 1, 2, 0, 8]], 3],
      ],
      "Use a fixed width of three. Compare full sums with Math.min.",
      "let sum = 0;\nlet best = Infinity;\nfor (let i = 0; i < prices.length; i++) {\n  sum += prices[i];\n  if (i >= 3) sum -= prices[i - 3];\n  if (i >= 2) best = Math.min(best, sum);\n}\nreturn best;",
    ),
    questions: [
      question(
        "How many complete windows of width 3 fit in a list of length 6?",
        ["2", "4", "6"],
        1,
        "The starting indices are 0, 1, 2 and 3.",
      ),
      question(
        "The incoming index is 7 and k is 3. Which index leaves?",
        ["4", "5", "3"],
        0,
        "The old window covered 4 to 6. The new one covers 5 to 7.",
      ),
      question(
        "What is the highest two-item consecutive sum in [-8, -1, -4]?",
        ["0", "-1", "-5"],
        2,
        "The valid sums are -9 and -5. Neither zero nor a single item is a valid window.",
      ),
    ],
    mock: exercise(
      "Busiest hour block",
      "visits, k",
      "Return the starting index of the k consecutive hours with the most visits. Choose the earliest start in a tie. k is a positive integer no greater than the list length.",
      [
        [[[1, 3, 4, 0], 2], 1],
        [[[2, 2, 2], 2], 0],
        [[[1, 0, 8], 1], 2],
        [[[3, 5], 2], 0],
        [[[0, 0, 1, 2, 4], 3], 2],
      ],
      "Update the index only for a strictly larger sum. The start of a window ending at i is i - k + 1.",
      "let best = -Infinity;\nlet start = 0;\nlet sum = 0;\nfor (let i = 0; i < visits.length; i++) {\n  sum += visits[i];\n  if (i >= k) sum -= visits[i - k];\n  if (i >= k - 1 && sum > best) {\n    start = i - k + 1;\n    best = sum;\n  }\n}\nreturn start;",
    ),
  },
  {
    slug: "shortlist",
    title: "Final project · Build a shortlist",
    minutes: 35,
    goal: "Combine filtering, ranking and tie-breaks in an interview-style task.",
    notes: [
      [
        "Define the contract",
        "Before coding, state which records qualify, what determines their order and what to return when the result is empty. Make up a tiny input with a tie and a rejected record. Predict the answer out loud.",
      ],
      [
        "Rank the candidates",
        "The array method sort changes the array it runs on. Build a fresh shortlist first. In sort((a, b) => a.cost - b.cost), the arrow defines a comparison function. A negative result puts a first. Reverse the subtraction for descending order. If the result is zero, || can fall back to a second numeric comparison.",
      ],
      [
        "Return just the requested fields",
        "slice(0, limit) copies at most limit items from the start. map(item => item.id) returns a new array containing one ID per item. Explain the cost to an interviewer. For n inputs and m qualifying records, a scan costs O(n) and a typical comparison sort costs O(m log m).",
      ],
    ],
    example:
      "function solve(rooms, limit) {\n  const open = [];\n  for (const room of rooms) {\n    if (room.open) open.push(room);\n  }\n  open.sort((a, b) => a.cost - b.cost || a.id - b.id);\n  return open.slice(0, limit).map(room => room.id);\n}",
    trace:
      "Suppose rooms 3 and 1 both cost £40 and room 2 costs £35. If all are open, a limit of two returns [2, 1]. The lower ID breaks the tie.",
    pitfall:
      "Slicing before sorting can throw away your best candidate. Test the case where the strongest entry comes last.",
    practice: exercise(
      "Hackathon leaderboard",
      "teams, limit",
      "Each team has a unique numeric id, a score and a submitted flag. Rank submitted teams by highest score, then lowest id. Return at most limit IDs. The limit is a non-negative integer.",
      [
        [
          [
            [
              { id: 3, score: 9, submitted: true },
              { id: 2, score: 10, submitted: false },
              { id: 1, score: 9, submitted: true },
            ],
            2,
          ],
          [1, 3],
        ],
        [[[], 3], []],
        [
          [
            [
              { id: 1, score: 4, submitted: true },
              { id: 8, score: 10, submitted: true },
            ],
            1,
          ],
          [8],
        ],
        [[[{ id: 9, score: 3, submitted: true }], 0], []],
      ],
      "Select submitted teams, compare b.score - a.score first, then use a.id - b.id.",
      "const entries = [];\nfor (const team of teams) {\n  if (team.submitted) entries.push(team);\n}\nentries.sort((a, b) => b.score - a.score || a.id - b.id);\nreturn entries.slice(0, limit).map(team => team.id);",
    ),
    questions: [
      question(
        "Which comparison puts higher scores first, then smaller IDs?",
        [
          "a.score - b.score || a.id - b.id",
          "b.score - a.score || b.id - a.id",
          "b.score - a.score || a.id - b.id",
        ],
        2,
        "Reverse the score subtraction to rank high scores first. Keep IDs ascending.",
      ),
      question(
        "What happens when you sort a fresh shortlist of records?",
        [
          "The original list is also reordered",
          "Only the shortlist changes order",
          "Both arrays become empty",
        ],
        1,
        "The arrays have independent ordering, even when they reference the same objects.",
      ),
      question(
        "Which test best checks that ranking happens before a limit of one is applied?",
        [
          "The best eligible record is last",
          "There is one record",
          "The list is empty",
        ],
        0,
        "Taking the first record before ranking loses the best option if it comes last.",
      ),
    ],
    mock: exercise(
      "Internship matches",
      "roles, maxTravel, limit",
      "Each role has a unique numeric id, travel time in minutes and a fit score. Keep roles within maxTravel inclusive. Sort by highest fit, then shortest travel, then lowest id. Return at most limit IDs. The limit is a non-negative integer.",
      [
        [
          [
            [
              { id: 1, travel: 40, fit: 9 },
              { id: 2, travel: 10, fit: 7 },
              { id: 3, travel: 20, fit: 8 },
            ],
            20,
            2,
          ],
          [3, 2],
        ],
        [[[], 10, 2], []],
        [
          [
            [
              { id: 8, travel: 3, fit: 4 },
              { id: 5, travel: 3, fit: 4 },
              { id: 6, travel: 2, fit: 4 },
            ],
            5,
            3,
          ],
          [6, 5, 8],
        ],
        [[[{ id: 1, travel: 0, fit: 10 }], 0, 0], []],
        [
          [
            [
              { id: 4, travel: 1, fit: 4 },
              { id: 9, travel: 10, fit: 9 },
            ],
            10,
            1,
          ],
          [9],
        ],
        [[[{ id: 1, travel: 9, fit: 10 }], 8, 3], []],
      ],
      "Filter on travel time first. Use three comparisons in priority order before slicing and mapping.",
      "const selected = [];\nfor (const role of roles) {\n  if (role.travel <= maxTravel) selected.push(role);\n}\nselected.sort((a, b) => b.fit - a.fit || a.travel - b.travel || a.id - b.id);\nreturn selected.slice(0, limit).map(role => role.id);",
    ),
  },
];

export type Section = (typeof course)[number];
export const taster = course[0];
export function canStudy(section: Section, premium: boolean) {
  return premium || section.slug === taster.slug;
}

// Only serialise the section the learner is entitled to. Keep the mock key on the server.
export function lessonFor(section: Section) {
  const { questions, mock, ...content } = section;
  return {
    ...content,
    questions: questions.map(({ prompt, options }) => ({ prompt, options })),
    mock: {
      title: mock.title,
      brief: mock.brief,
      starter: mock.starter,
      tests: mock.tests,
    },
  };
}
export type Lesson = ReturnType<typeof lessonFor>;
