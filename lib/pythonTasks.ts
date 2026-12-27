import type { Task } from "./challenges.ts";

// Reuse the language-independent input/output cases. Each exercise has a
// separate Python explanation, nudge, reference implementation and scaffold.
type Notes = [
  lesson: string,
  hint: string,
  solution: string,
  starter?: string,
  cost?: string,
];
const notes: Record<string, Notes> = {
  "ticket-budget": [
    "A Python function starts with def, then a name and parameters. The colon starts an indented block. The return statement sends a value back to whoever called the function.",
    "The // operator divides and rounds down. Try 17 // 5. The ordinary / gives 3.4 instead.",
    "return budget // people",
    "share = 0  # Replace zero with your calculation\nreturn share",
  ],
  doors: [
    "A comparison produces True or False. The operator and requires both conditions to be true. Unlike a quoted string, the boolean False is actually false.",
    "Check registered and seats > 0 together. A seat count of zero must fail.",
    "return registered and seats > 0",
    "return registered  # Also check the seat count",
  ],
  sum: [
    "A list holds values in order. A for loop assigns one item at a time to the loop variable. Indent the update inside the loop and put return one level further out.",
    "Begin at zero. Use += to add each amount. For an empty list the loop does nothing.",
    "total = 0\nfor amount in donations:\n    total += amount\nreturn total",
    "total = 0\nfor amount in donations:\n    pass  # Update total here\nreturn total",
  ],
  slugs: [
    "Strings have methods that return new strings. The original remains unchanged. Chaining methods passes each result to the next method.",
    "Use strip() before replace() so the outer spaces do not become hyphens.",
    "return name.strip().lower().replace(' ', '-')",
    "clean = name.strip()\nreturn clean",
  ],
  count: [
    "A comparison inside a loop lets you take an action for only some entries. >= includes scores equal to the threshold.",
    "Keep the count outside the loop. Add one inside the if block, then return after all scores.",
    "passed = 0\nfor score in scores:\n    if score >= threshold:\n        passed += 1\nreturn passed",
    "passed = 0\nfor score in scores:\n    pass\nreturn passed",
  ],
  peak: [
    "A running maximum must start from a possible value. If every number is negative, starting at zero would create a winner that was never observed.",
    "The list is non-empty. Use loads[0] for the first element.",
    "highest = loads[0]\nfor value in loads:\n    if value > highest:\n        highest = value\nreturn highest",
    "highest = 0\nfor value in loads:\n    if value > highest:\n        highest = value\nreturn highest",
  ],
  spread: [
    "Use parentheses to calculate one unit’s cost, then multiply it by the number sold. Keeping prices in whole pence avoids rounding intermediate results.",
    "A customer buys at the higher price, then sells at the lower one.",
    "return (ask - bid) * units",
  ],
  batches: [
    "Integer division counts full boxes. You also need one box if any order remains. The remainder operator % gives the number left over.",
    "For 13 orders in boxes of 6, 13 // 6 is 2 and 13 % 6 is 1.",
    "boxes = orders // capacity\nif orders % capacity:\n    boxes += 1\nreturn boxes",
  ],
  "tiered-fees": [
    "Python tests conditions in order. An early return exits that branch completely. For a later price band, charge the earlier bands at their own prices first.",
    "At 300 requests the charge is 200 × 3. Only the excess is billed at 1p.",
    "if requests <= 100:\n    return 0\nif requests <= 300:\n    return (requests - 100) * 3\nreturn 600 + requests - 300",
  ],
  "cash-warning": [
    "enumerate pairs each movement with its position. Pass 1 as the second argument to number days from one. Return on the first negative balance.",
    "A balance of exactly zero still covers payments.",
    "cash = opening\nfor day, move in enumerate(changes, 1):\n    cash += move\n    if cash < 0:\n        return day\nreturn 0",
  ],
  "signal-flips": [
    "range(1, len(checks)) visits indexes from the second entry to the last. The stop value is excluded.",
    "Compare checks[i] with checks[i - 1] using !=.",
    "flips = 0\nfor i in range(1, len(checks)):\n    if checks[i] != checks[i - 1]:\n        flips += 1\nreturn flips",
  ],
  allocation: [
    "Split the total into a base and a remainder. A list comprehension builds one result per person. The expression before for decides which value each gets.",
    "For a remainder of two, only indexes zero and one get the extra token.",
    "base = tokens // people\nextra = tokens % people\nreturn [base + (1 if i < extra else 0) for i in range(people)]",
  ],
  tags: [
    "A set answers membership questions. A separate list records discovery order. Use add for a set and append for a list.",
    "Append only when the tag is not in seen.",
    "seen = set()\nresult = []\nfor tag in tags:\n    if tag not in seen:\n        result.append(tag)\n        seen.add(tag)\nreturn result",
  ],
  filter: [
    "A dictionary pairs keys with values. Access a named field using a quoted key such as item['name']. Filter a list comprehension by placing an if condition at the end.",
    "Use <= so a project at exactly the budget is included.",
    "return [p['name'] for p in projects if p['cost'] <= budget]",
  ],
  first: [
    "Build a count dictionary first. A second pass in the original order lets you return the earliest letter with frequency one.",
    "counts.get(letter, 0) gives a new letter a starting count of zero.",
    "counts = {}\nfor letter in letters:\n    counts[letter] = counts.get(letter, 0) + 1\nfor letter in letters:\n    if counts[letter] == 1:\n        return letter\nreturn ''",
  ],
  runs: [
    "Track the current streak and the longest one separately. An absence resets only the current run.",
    "Update the longest value after every attendance day so a streak at the end counts.",
    "current = best = 0\nfor day in days:\n    current = current + 1 if day else 0\n    best = max(best, current)\nreturn best",
  ],
  diff: [
    "A difference between successive scores uses neighbouring positions. Starting the loop at 1 guarantees a previous item.",
    "max(0, negative_value) keeps the result at zero when everything falls.",
    "best = 0\nfor i in range(1, len(scores)):\n    best = max(best, scores[i] - scores[i-1])\nreturn best",
  ],
  palindrome: [
    "Two pointers can move past spaces without creating a reversed copy of the string. Compare lowercased letters one pair at a time.",
    "Handle spaces on either side before comparing. Stop once the pointers cross.",
    "i, j = 0, len(code) - 1\nwhile i < j:\n    if code[i] == ' ':\n        i += 1\n    elif code[j] == ' ':\n        j -= 1\n    else:\n        if code[i].lower() != code[j].lower():\n            return False\n        i += 1\n        j -= 1\nreturn True",
    undefined,
    "O(n) time and O(1) extra space for the two positions.",
  ],
  directory: [
    "Normalise names before looking for duplicates. An empty string is false in an if condition, so blank entries can be skipped after stripping.",
    "Use a set for membership and a list to preserve the order in which clean names appear.",
    "seen, result = set(), []\nfor raw in names:\n    name = raw.strip().lower()\n    if name and name not in seen:\n        seen.add(name)\n        result.append(name)\nreturn result",
  ],
  "queue-rank": [
    "sorted accepts a key function. A tuple compares its first field first and uses its second only for a tie. Negating urgency puts larger values first.",
    "Use lambda row: (-row[1], row[0]) as the key, then extract just the ids.",
    "ordered = sorted(requests, key=lambda row: (-row[1], row[0]))\nreturn [row[0] for row in ordered]",
  ],
  rollup: [
    "Store each desk’s latest total in a dictionary. Track first appearances in a separate list to preserve order across Python runtimes.",
    "A zero balance still belongs in the result. Test membership rather than checking whether the balance is positive.",
    "net, order = {}, []\nfor desk, amount in trades:\n    if desk not in net:\n        order.append(desk)\n        net[desk] = 0\n    net[desk] += amount\nreturn [[desk, net[desk]] for desk in order]",
  ],
  "invoice-gaps": [
    "A set can record numbers that should never appear again. Initialise it from paid invoices. Add any unpaid id immediately after returning it to the output list.",
    "Use set(paid) and check membership with not in.",
    "blocked = set(paid)\nresult = []\nfor number in issued:\n    if number not in blocked:\n        result.append(number)\n        blocked.add(number)\nreturn result",
  ],
  "daily-route": [
    "A slice names[k:] takes the suffix beginning at k. names[:k] keeps the prefix before k. Joining them in the opposite order rotates the list.",
    "Reduce weeks modulo the roster size after handling the empty roster.",
    "if not names:\n    return []\nk = weeks % len(names)\nreturn names[k:] + names[:k]",
  ],
  "row-peak": [
    "To add one column, select the same index from every row. Generate those values inside sum without building a separate list.",
    "Keep the first index on ties by using >. Begin with no best sum instead of assuming values are positive.",
    "best, slot = None, 0\nfor i in range(len(grid[0])):\n    total = sum(row[i] for row in grid)\n    if best is None or total > best:\n        best, slot = total, i\nreturn slot",
  ],
  pairs: [
    "A dictionary turns a search for a second value into a lookup. The earliest index for each number is enough. Check before inserting so an element cannot pair with itself.",
    "Look for target - value in the dictionary. Keep the first occurrence of each number.",
    "seen = {}\nfor i, value in enumerate(numbers):\n    other = target - value\n    if other in seen:\n        return [seen[other], i]\n    if value not in seen:\n        seen[value] = i\nreturn []",
  ],
  brackets: [
    "A stack holds the closing characters you expect, with the most recent on top. append pushes one item and pop takes the last one off.",
    "Check for an empty stack before calling pop. Any leftover character means a missing closer.",
    "match = {'(': ')', '[': ']'}\nexpected = []\nfor c in text:\n    if c in match:\n        expected.append(match[c])\n    elif not expected or expected.pop() != c:\n        return False\nreturn not expected",
  ],
  search: [
    "Binary search cuts a sorted range in half each time. Keep the upper boundary at the first possible answer, including the end position if no item is large enough.",
    "Compute mid with // 2. If the middle qualifies, try earlier positions.",
    "lo, hi = 0, len(slots)\nwhile lo < hi:\n    mid = (lo + hi) // 2\n    if slots[mid] < target:\n        lo = mid + 1\n    else:\n        hi = mid\nreturn lo",
  ],
  window: [
    "The first window contains the first k items. Sliding forward by one removes its oldest value and adds the next one.",
    "At index i, the departing value is visits[i - k].",
    "current = sum(visits[i] for i in range(k))\nbest = current\nfor i in range(k, len(visits)):\n    current += visits[i] - visits[i-k]\n    best = max(best, current)\nreturn best",
  ],
  "period-cash": [
    "A prefix list stores the sum before each position. Start with zero so that a query beginning on day zero needs no special case.",
    "Subtract the prefix at start from the one just beyond end.",
    "prefix = [0]\nfor change in changes:\n    prefix.append(prefix[-1] + change)\nreturn [prefix[b+1] - prefix[a] for a, b in periods]",
  ],
  "first-quote": [
    "Find the first index that is not too early. When the midpoint qualifies there may still be a valid quote to the left. Return −1 if the final position is outside the list.",
    "Treat len(times) as the initial right boundary. Use // for an integer midpoint.",
    "lo, hi = 0, len(times)\nwhile lo < hi:\n    mid = (lo + hi) // 2\n    if times[mid] < order:\n        lo = mid + 1\n    else:\n        hi = mid\nreturn lo if lo < len(times) else -1",
  ],
  mentors: [
    "Sort both sequences. A slot too short for the least demanding student cannot help anyone else. A suitable slot can serve that student without sacrificing a longer slot.",
    "A single index into students doubles as the number already served.",
    "students.sort()\nmentors.sort()\ncount = 0\nfor slot in mentors:\n    if count < len(students) and slot >= students[count]:\n        count += 1\nreturn count",
  ],
  "quiet-week": [
    "Adding non-negative costs cannot repair an over-budget window. Shrink it from the left until it fits, then record its length.",
    "Use a while loop for removal. One expensive day may force several older days out.",
    "left = spend = best = 0\nfor right, cost in enumerate(costs):\n    spend += cost\n    while spend > budget:\n        spend -= costs[left]\n        left += 1\n    best = max(best, right - left + 1)\nreturn best",
  ],
  undo: [
    "Use a list as a stack. Undo pops the latest remaining word. Joining once at the end avoids rebuilding the entire sentence for each edit.",
    "Guard pop() with if words so an empty undo is harmless.",
    "words = []\nfor action in actions:\n    if action == 'UNDO':\n        if words:\n            words.pop()\n    else:\n        words.append(action)\nreturn ' '.join(words)",
  ],
  "next-high": [
    "Keep unresolved indexes in a stack. Each higher value resolves every smaller one waiting on top. A stack of positions lets you calculate the distance directly.",
    "Equal values must wait. Each index is pushed once and popped at most once.",
    "pending = []\nwait = [0] * len(values)\nfor i, x in enumerate(values):\n    while pending and values[pending[-1]] < x:\n        j = pending.pop()\n        wait[j] = i - j\n    pending.append(i)\nreturn wait",
  ],
  "idle-pairs": [
    "Equal balances at two boundaries imply a zero net movement between them. Store how many times each previous balance occurred.",
    "Begin with one occurrence of zero. Count prior matches before adding the current one.",
    "seen = {0: 1}\nbalance = count = 0\nfor move in moves:\n    balance += move\n    n = seen.get(balance, 0)\n    count += n\n    seen[balance] = n + 1\nreturn count",
  ],
  merge: [
    "Python compares lists element by element. Sorting [start, end] pairs puts the earliest start first. Only the most recent output block can overlap the next interval.",
    "A touching interval extends the current block. Keep the larger of the two end times.",
    "merged = []\nfor start, end in sorted(slots):\n    if not merged or start > merged[-1][1]:\n        merged.append([start, end])\n    else:\n        merged[-1][1] = max(merged[-1][1], end)\nreturn merged",
  ],
  network: [
    "A breadth-first search reaches people in order of distance. Use an integer cursor to read a queue without shifting the entire list on every removal.",
    "Mark a student as seen when adding them to the queue. The starting distance is zero.",
    "queue, seen = [(start, 0)], {start}\ni = 0\nwhile i < len(queue):\n    person, depth = queue[i]\n    i += 1\n    if person == end:\n        return depth\n    for other in graph[person]:\n        if other not in seen:\n            seen.add(other)\n            queue.append((other, depth + 1))\nreturn -1",
  ],
  "desk-ledger": [
    "Keep two dictionary entries per symbol. Fills change units held. A price move changes gain in proportion to the open units. Fees reduce the gain directly.",
    "Use get(symbol, 0) for unseen symbols. A report reads the cumulative gain without clearing it.",
    "units, gain, result = {}, {}, []\nfor symbol, action, amount in entries:\n    held = units.get(symbol, 0)\n    net = gain.get(symbol, 0)\n    if action == 'fill':\n        units[symbol] = held + amount\n    elif action == 'move':\n        gain[symbol] = net + held * amount\n    elif action == 'fee':\n        gain[symbol] = net - amount\n    else:\n        result.append(net)\nreturn result",
  ],
  stairs: [
    "Classify each route by the size of the last move. For stage i the two possible previous stages are i − 1 and i − 2. Their counts add because no route can have both endings.",
    "Use a simultaneous assignment to advance both counts without overwriting a value too early.",
    "a, b = 1, 1\nfor i in range(2, n + 1):\n    a, b = b, a + b\nreturn b",
  ],
  "chapter-order": [
    "Track how many prerequisites each workshop still needs. Process ready workshops in order and release their dependants. A cycle leaves some workshops permanently blocked.",
    "Build independent neighbour lists with a comprehension. Multiplying a list of lists repeats references to the same list.",
    "after = [[] for _ in range(n)]\nneed = [0] * n\nfor a, b in links:\n    after[a].append(b)\n    need[b] += 1\nready = [i for i in range(n) if not need[i]]\ni = 0\nwhile i < len(ready):\n    for b in after[ready[i]]:\n        need[b] -= 1\n        if need[b] == 0:\n            ready.append(b)\n    i += 1\nreturn len(ready) == n",
  ],
  "outage-zones": [
    "Start a depth-first search at every unvisited failure. Clear cells when discovered so no two neighbours schedule the same cell twice.",
    "Check both lower and upper limits. Python’s negative indexes would wrap to the opposite edge.",
    "count = 0\nfor r in range(len(grid)):\n    for c in range(len(grid[r])):\n        if not grid[r][c]:\n            continue\n        count += 1\n        grid[r][c] = 0\n        stack = [(r, c)]\n        while stack:\n            x, y = stack.pop()\n            for a, b in ((x-1,y),(x+1,y),(x,y-1),(x,y+1)):\n                if 0 <= a < len(grid) and 0 <= b < len(grid[a]) and grid[a][b]:\n                    grid[a][b] = 0\n                    stack.append((a, b))\nreturn count",
  ],
  "project-hours": [
    "Keep the best score at each available capacity. For each project compare skipping it with taking it and using the best score for the remaining hours.",
    "Iterate backwards with range(hours, cost - 1, -1) to prevent taking the same project twice.",
    "best = [0] * (hours + 1)\nfor cost, points in projects:\n    for h in range(hours, cost - 1, -1):\n        best[h] = max(best[h], best[h-cost] + points)\nreturn best[hours]",
  ],
  "target-sprint": [
    "Recursion represents a sequence of choices. Each call decides whether one task belongs in the plan, then advances past it. Positive hours mean no additional task can fit once the target reaches zero.",
    "Count an exact fit once. Count an overshoot or exhausted list with hours left as zero.",
    "def count(i, left):\n    if left == 0:\n        return 1\n    if left < 0 or i == len(hours):\n        return 0\n    return count(i+1, left) + count(i+1, left-hours[i])\nreturn count(0, target)",
  ],
  "batch-cap": [
    "A larger allowed workload can always reuse a schedule that works at a smaller capacity. That monotone property makes binary search possible even without an explicit sorted list.",
    "Use the biggest job and total work as bounds. Test each midpoint by filling days greedily.",
    "lo, hi = max(jobs), sum(jobs)\nwhile lo < hi:\n    mid = (lo + hi) // 2\n    used, load = 1, 0\n    for job in jobs:\n        if load + job > mid:\n            used += 1\n            load = 0\n        load += job\n    if used <= days:\n        hi = mid\n    else:\n        lo = mid + 1\nreturn lo",
  ],
  "team-height": [
    "Convert the list of managers into direct reports. The head forms the first layer. Each following layer gathers all reports of the previous one.",
    "Use extend to add a list of people, rather than append which would add the list as one item.",
    "if not managers:\n    return 0\nreports = [[] for _ in managers]\nfor i, manager in enumerate(managers):\n    if manager >= 0:\n        reports[manager].append(i)\nlayer = [managers.index(-1)]\ndepth = 0\nwhile layer:\n    children = []\n    for person in layer:\n        children.extend(reports[person])\n    depth += 1\n    layer = children\nreturn depth",
  ],
};

export function pythonTask(task: Task): Task {
  const [lesson, hint, body, start, cost] = notes[task.id];
  const params =
    task.id === "network"
      ? "graph, start, end"
      : task.id === "count"
        ? "scores, threshold"
        : task.params;
  const wrap = (code: string) =>
    "def solve(" +
    params +
    "):\n" +
    code
      .split("\n")
      .map((line) => "    " + line)
      .join("\n");
  return {
    ...task,
    params,
    lesson,
    hint,
    cost: cost ?? task.cost,
    brief: task.brief
      .replace(/\btrue\b/g, "True")
      .replace(/\bfalse\b/g, "False")
      .replace(
        "Starting at from, return the fewest introductions to reach to",
        "Starting at start, return the fewest introductions to reach end",
      )
      .replace("Each object", "Each dictionary"),
    starter: wrap(start ?? "# Write your answer here\nreturn None"),
    solution: wrap(body),
  };
}
