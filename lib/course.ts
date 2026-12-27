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
  const signature = "def solve(" + params + "):\n";
  return {
    title,
    brief,
    tests,
    starter: signature + "    # Write your answer here\n    pass",
    hint,
    solution:
      signature +
      solution
        .split("\n")
        .map((line) => "    " + line)
        .join("\n"),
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
    title: "Your first Python function",
    minutes: 15,
    goal: "Turn a word problem into a calculation and return a result.",
    notes: [
      [
        "Start with the inputs",
        "Suppose a ticket costs £3 and you need four. A function lets you solve the same problem for any price and quantity. In def solve(price, count), the names are parameters. Calling solve(3, 4) gives price the value 3 and count the value 4.",
      ],
      [
        "Calculate in small steps",
        "Give the cost a name with subtotal = price * count. Python evaluates the right side first, then stores the result. Use + to add, - to subtract, * to multiply and / to divide. Multiplication comes before addition. Use brackets to group a sum when it needs to happen first.",
      ],
      [
        "Return the answer",
        "End the def line with a colon and indent the function body by four spaces. The line return subtotal + 2 adds a booking fee and sends the result back. Internity calls solve with several inputs, so keep its name and parameter order. Replace pass with your calculation.",
      ],
    ],
    example:
      "def solve(price, count):\n    subtotal = price * count\n    return subtotal + 2\n\nsolve(3, 4)",
    trace:
      "Four £3 tickets cost £12. A single £2 booking fee brings the result to 14. Try tracing solve(5, 1) yourself. You should get 7.",
    pitfall:
      "print(14) writes to the screen. A function that finishes without a return statement gives the caller None. The tests check the value you return.",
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
      "cost = price * count\nreturn budget - cost",
    ),
    questions: [
      question(
        "What is the value of 3 + 4 * 2 in Python?",
        ["14", "11", "9"],
        1,
        "Multiplication comes first. Add 3 to 8 to get 11.",
      ),
      question(
        "A function only runs print(12). What does it return?",
        ["12", "0", "None"],
        2,
        "The screen shows 12. The function reaches the end without a return statement, so its caller receives None.",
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
      "return days * (outward + home)",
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
        "A comparison gives one of two Boolean values, True or False. The operators < and > exclude equality. Use <= or >= for inclusive limits. Python also lets you chain two comparisons, as in 16 <= age < 18.",
      ],
      [
        "Combine requirements",
        "Use and when both checks must pass, or when either is enough and not to reverse a Boolean. Group alternative routes in brackets so a hard limit applies to both. In places > 0 and (member or invited), even an invited visitor needs a space.",
      ],
      [
        "Deal with exceptions first",
        "Put a colon after the if condition and indent the lines that run when it holds. A return inside that block ends the function. To check a boundary, try one value below it, the boundary itself and one above it.",
      ],
    ],
    example:
      "def solve(age, has_pass):\n    if age < 16:\n        return False\n    return age >= 18 or has_pass\n\nsolve(16, True)",
    trace:
      "At 16 the first comparison is False. On the last line, the visitor is under 18 but has a pass, so the result is True. At 15 the function returns False before reaching the pass check.",
    pitfall:
      "A single = assigns a value. Use == to compare two values. Quotation marks matter because '18' is text and 18 is a number.",
    practice: exercise(
      "Workshop entry",
      "places, member, invited",
      "Return True if there is a place available and the student is either a member or invited. Otherwise return False. Both member and invited are Booleans.",
      [
        [[1, true, false], true],
        [[0, true, true], false],
        [[5, false, true], true],
        [[2, false, false], false],
        [[0, false, true], false],
      ],
      "Reject a full workshop before checking the two ways to qualify.",
      "if places < 1:\n    return False\nreturn member or invited",
    ),
    questions: [
      question(
        "Which check accepts scores from 50 to 80 inclusive?",
        ["score >= 50 or score <= 80", "50 < score < 80", "50 <= score <= 80"],
        2,
        "Both bounds must hold. Equality is allowed at each end.",
      ),
      question(
        "What is the value of '5' == 5?",
        ["False", "True", "5"],
        0,
        "The first value is text. Python does not convert the string to a number for this comparison.",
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
      "if total >= 4000:\n    return 0\nif member and total >= 2000:\n    return 0\nreturn 350",
    ),
  },
  {
    slug: "loops",
    title: "Lists and loops",
    minutes: 22,
    goal: "Scan a list once to count matches, add values or find a maximum.",
    notes: [
      [
        "Read an ordered list",
        "A list holds values in order. For marks = [6, 9, 5], marks[0] gives 6 and len(marks) gives 3. The last index is len(marks) - 1. Python also counts backwards from the end, so marks[-1] gives 5.",
      ],
      [
        "Carry a running result",
        "A for loop visits each value in turn. In for mark in marks, mark takes the first value, then the next, until the list ends. Start a total at zero. The line total += mark adds the current mark. To count matches instead, add 1 when the condition holds.",
      ],
      [
        "Choose an initial value",
        "An empty loop leaves the starting result untouched. Zero works for sums and counts. For a maximum in a non-empty list, start with the first element so that lists of negative numbers work too. A single scan takes O(n) time, with work proportional to the number of items.",
      ],
    ],
    example:
      "def solve(marks):\n    total = 0\n    for mark in marks:\n        if mark >= 5:\n            total += mark\n    return total\n\nsolve([6, 2, 5])",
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
      "count = 0\nfor delay in delays:\n    if delay >= 5:\n        count += 1\nreturn count",
    ),
    questions: [
      question(
        "Which expression always reads the last item in a non-empty list a?",
        ["a[-1]", "a[len(a)]", "a[0]"],
        0,
        "Negative indexing starts at the end. For a four-item list, a[-1] and a[3] read the same item. Index 4 is outside the list.",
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
      "extra = 0\nfor minutes in shifts:\n    if minutes > 480:\n        extra += minutes - 480\nreturn extra",
    ),
  },
  {
    slug: "records",
    title: "Reading dictionaries",
    minutes: 22,
    goal: "Select useful fields from real-world data while preserving the original order.",
    notes: [
      [
        "Name the fields",
        "A dictionary groups related values under named keys. If job = {'city': 'Leeds', 'open': True}, then job['city'] gives 'Leeds'. You can put several job dictionaries in a list and visit each with a loop.",
      ],
      [
        "Build a result list",
        "Start with an empty list using result = []. Each call to result.append(value) adds one item to the end. Create the list before the loop so each new item joins the earlier ones.",
      ],
      [
        "Separate selection from output",
        "Read each record. Decide whether it qualifies using its fields. Then add only the field the caller asked for. Scanning from left to right preserves order and duplicate values. The output can grow to the size of the input.",
      ],
    ],
    example:
      "def solve(jobs):\n    cities = []\n    for job in jobs:\n        if job['open']:\n            cities.append(job['city'])\n    return cities\n\nsolve([{'city': 'York', 'open': True}])",
    trace:
      "The only job is open, so the function appends its city to the new list. The result is ['York']. The original job still has both fields.",
    pitfall:
      "append changes the list in place and returns None. Writing cities = cities.append('York') would replace the name cities with None.",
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
      "Compare room['rent'] with budget before appending room['name'].",
      "names = []\nfor room in rooms:\n    if room['rent'] <= budget:\n        names.append(room['name'])\nreturn names",
    ),
    questions: [
      question(
        "Given a non-empty list of job dictionaries, how do you read the first city?",
        ["jobs['city'][0]", "jobs[0]['city']", "jobs[1]['city']"],
        1,
        "Index 0 selects the first dictionary. The key 'city' reads the field from that dictionary.",
      ),
      question(
        "If a = ['A'], what does a.append('B') return?",
        ["None", "'B'", "['A', 'B']"],
        0,
        "The list now contains two items, but the append method itself returns None.",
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
      "codes = []\nfor event in events:\n    if event['places'] > 0 and event['fee'] <= limit:\n        codes.append(event['code'])\nreturn codes",
    ),
  },
  {
    slug: "lookups",
    title: "Strings, sets and counts",
    minutes: 25,
    goal: "Clean messy text, spot duplicates and count repeated keys.",
    notes: [
      [
        "Make a consistent key",
        "The string method strip() removes spaces from both ends. The method lower() gives a lower-case copy. Chaining them in name.strip().lower() turns both ' Lee ' and 'LEE' into 'lee'. Only combine spellings when the brief calls for it.",
      ],
      [
        "Remember what you have seen",
        "Create an empty set with seen = set(). The method seen.add(key) stores a key once. Test membership with key in seen and count distinct entries with len(seen). The expression if key skips empty strings.",
      ],
      [
        "Count with a dictionary",
        "Start with counts = {}. For each name, counts.get(key, 0) reads its count or gives zero for a new key. Add one and save the result in counts[key]. Each update costs constant time on average, so you can count a list in one pass.",
      ],
    ],
    example:
      "def solve(names):\n    counts = {}\n    for name in names:\n        key = name.strip().lower()\n        counts[key] = counts.get(key, 0) + 1\n    return counts.get('lee', 0)\n\nsolve(['Lee', 'Sam', ' LEE '])",
    trace:
      "The keys are lee, sam and lee. The first lee starts with zero. The second reads one and writes two. The result is 2.",
    pitfall:
      "String methods return new strings. Calling name.strip() on its own leaves name unchanged.",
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
      "Add each non-empty cleaned address to a set, then call len on it.",
      "seen = set()\nfor email in emails:\n    key = email.strip().lower()\n    if key:\n        seen.add(key)\nreturn len(seen)",
    ),
    questions: [
      question(
        "Which structure directly stores a frequency for every name?",
        [
          "A single Boolean",
          "A set of names",
          "A dictionary of counts by name",
        ],
        2,
        "A dictionary keeps a separate count for each distinct key.",
      ),
      question(
        "How many items are in a set after adding 'A', 'a', 'A' without cleaning?",
        ["1", "2", "3"],
        1,
        "The two capital versions share one key. The lower-case version has its own key.",
      ),
      question(
        "What does counts.get('x', 0) return when the key 'x' is missing?",
        ["0", "1", "None"],
        0,
        "The second argument tells get which value to use for a missing key.",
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
      "seen = set()\nfor code in codes:\n    key = code.strip().lower()\n    if not key:\n        continue\n    if key in seen:\n        return key\n    seen.add(key)\nreturn ''",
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
        "Binary search needs a boundary. With prices in ascending order, entries below your target come first and those at or above it follow. Checking just one price rules out a whole group. If the input is unsorted, you lose that guarantee.",
      ],
      [
        "Keep two boundaries",
        "Start lo at 0 and hi at len(values). Positions below lo are too small. Positions from hi onwards qualify. The loop while lo < hi runs as long as there are candidates left. Use (lo + hi) // 2 to round the middle index down to an integer.",
      ],
      [
        "Shrink the unknown range",
        "If the middle qualifies, keep it as a candidate with hi = mid. Otherwise move lo to mid + 1. When the boundaries meet, lo is the first qualifying index or the length if none qualified. Halving the remaining range takes O(log n) steps and a constant number of variables.",
      ],
    ],
    example:
      "def solve(values, target):\n    lo = 0\n    hi = len(values)\n    while lo < hi:\n        mid = (lo + hi) // 2\n        if values[mid] >= target:\n            hi = mid\n        else:\n            lo = mid + 1\n    return lo\n\nsolve([2, 5, 5, 8], 5)",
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
      "lo = 0\nhi = len(times)\nwhile lo < hi:\n    mid = (lo + hi) // 2\n    if times[mid] > now:\n        hi = mid\n    else:\n        lo = mid + 1\nif lo == len(times):\n    return -1\nreturn lo",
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
      "The first unaffordable fare has an index equal to the number of affordable fares. The list length works if all qualify.",
      "lo = 0\nhi = len(fares)\nwhile lo < hi:\n    mid = (lo + hi) // 2\n    if fares[mid] > budget:\n        hi = mid\n    else:\n        lo = mid + 1\nreturn lo",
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
        "The slice values[:k] takes the first k items. Use sum(values[:k]) for the first total. Then range(k, len(values)) gives each new index i from k to the end of the list. Add the value at i and subtract the one at i - k as it leaves the window.",
      ],
      [
        "Check only full windows",
        "Set best to the first complete sum so an all-negative list still works. After each slide, keep the better total with max or min. Every item enters the window once and leaves at most once, so the full scan takes O(n) time.",
      ],
    ],
    example:
      "def solve(values, k):\n    total = sum(values[:k])\n    best = total\n    for i in range(k, len(values)):\n        total += values[i] - values[i - k]\n        best = max(best, total)\n    return best\n\nsolve([4, 3, 8], 2)",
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
      "Start with the first three days. Compare full sums with min after each slide.",
      "total = sum(prices[:3])\nbest = total\nfor i in range(3, len(prices)):\n    total += prices[i] - prices[i - 3]\n    best = min(best, total)\nreturn best",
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
      "total = sum(visits[:k])\nbest = total\nstart = 0\nfor i in range(k, len(visits)):\n    total += visits[i] - visits[i - k]\n    if total > best:\n        start = i - k + 1\n        best = total\nreturn start",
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
        "The list method sort rearranges the list in place. Pass a key function that gives each item a ranking. The expression lambda r: (r['cost'], r['id']) produces a pair of values called a tuple. Python compares costs first and uses the ID to break ties. To put higher scores first, use the negative score as your first key.",
      ],
      [
        "Return just the requested fields",
        "The slice ranked[:limit] keeps at most limit items from the front. A list comprehension such as [r['id'] for r in ranked] collects one ID per record. For n records and m matches, filtering costs O(n) and sorting the matches typically costs O(m log m).",
      ],
    ],
    example:
      "def solve(rooms, limit):\n    ranked = []\n    for room in rooms:\n        if room['open']:\n            ranked.append(room)\n    ranked.sort(key=lambda r: (r['cost'], r['id']))\n    return [r['id'] for r in ranked[:limit]]",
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
      "Keep submitted teams. Sort by negative score first and use the original ID as the second key.",
      "teams_in = []\nfor team in teams:\n    if team['submitted']:\n        teams_in.append(team)\nteams_in.sort(key=lambda t: (-t['score'], t['id']))\nreturn [t['id'] for t in teams_in[:limit]]",
    ),
    questions: [
      question(
        "Which sort key puts higher scores first, then smaller IDs?",
        [
          "lambda t: (t['score'], t['id'])",
          "lambda t: (-t['score'], -t['id'])",
          "lambda t: (-t['score'], t['id'])",
        ],
        2,
        "A score of 9 becomes -9 and sorts before -8. Leaving the IDs positive keeps them in ascending order for tied teams.",
      ),
      question(
        "What happens when you sort a fresh shortlist of records?",
        [
          "The original list is also reordered",
          "Only the shortlist changes order",
          "Both lists become empty",
        ],
        1,
        "The lists have independent ordering, even when both contain the same dictionaries.",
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
      "roles, max_travel, limit",
      "Each role has a unique numeric id, travel time in minutes and a fit score. Keep roles within max_travel inclusive. Sort by highest fit, then shortest travel, then lowest id. Return at most limit IDs. The limit is a non-negative integer.",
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
      "Filter on travel time first. Sort by a tuple of three values in priority order, then slice and extract the IDs.",
      "selected = []\nfor role in roles:\n    if role['travel'] <= max_travel:\n        selected.append(role)\nselected.sort(key=lambda r: (-r['fit'], r['travel'], r['id']))\nreturn [r['id'] for r in selected[:limit]]",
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
