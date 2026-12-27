import Link from "next/link";
import { isFreeChallenge } from "@/lib/challenges";
import { codingProgress } from "../python/progress";
import { ArrowRight } from "lucide-react";
const lessons = [
  [
    "Return a result",
    "A function takes inputs between the brackets. Indent each line inside it by four spaces. Use return to send the result back to the caller. Use print to see it on screen.",
    "def share(total, people):\n    return total // people\n\nprint(share(17, 3))  # 5 whole pounds",
    "ticket-budget",
  ],
  [
    "Check the boundary",
    "Use = to store a value and == to test equality. Both tests joined by and must pass. Change age to 17, then try 18 with no ticket.",
    'age, ticket = 18, True\nif age >= 18 and ticket:\n    print("Welcome")',
    "doors",
  ],
  [
    "Build a running total",
    "Put the starting value before the loop. Each pass adds one value. What would print for an empty list?",
    "total = 0\nfor size in [2, 4, 1]:\n    total += size\nprint(total)  # 7",
    "sum",
  ],
  [
    "Select items",
    "The test after if runs for each item. The expression before for tells Python what to put in the new list.",
    "prices = [9, 3, 5]\nkept = [p for p in prices if p >= 5]\nprint(kept)  # [9, 5]",
    "filter",
  ],
  [
    "Find a position",
    "enumerate supplies the index and value together. Indices start at zero. Returning inside the loop stops as soon as the first match is found.",
    "def find(items, target):\n    for i, item in enumerate(items):\n        if item == target:\n            return i\n    return -1\n\nprint(find([8, 5, 5], 5))  # 1",
    "first",
  ],
  [
    "Halve the search area",
    "On a sorted list you can discard half the remaining values at each step. Keep the lower bound inclusive and the upper bound exclusive. Here we seek the first position where 6 would fit.",
    "items = [1, 4, 7, 8]\nlo, hi = 0, len(items)\nwhile lo < hi:\n    mid = (lo + hi) // 2\n    if items[mid] < 6:\n        lo = mid + 1\n    else:\n        hi = mid\nprint(lo)  # 2",
    "search",
  ],
  [
    "Keep the best so far",
    "For a non-empty list, begin with its first value. Starting at zero would give a misleading answer when every value is negative.",
    "temps = [-8, -2, -4]\nbest = temps[0]\nfor t in temps[1:]:\n    best = max(best, t)\nprint(best)  # -2",
    "peak",
  ],
  [
    "Visit each neighbour once",
    "Store each stop’s neighbours in a dictionary. Track visited stops in a set to avoid walking a cycle forever. Try adding a disconnected stop.",
    "links = {1: [2], 2: [1, 3], 3: []}\nseen, todo = {1}, [1]\nwhile todo:\n    for stop in links[todo.pop()]:\n        if stop not in seen:\n            seen.add(stop)\n            todo.append(stop)\nprint(len(seen))  # 3",
    "network",
  ],
];
export const metadata = {
  title: "Python handbook for beginners | Internity",
};
export default async function Page() {
  const { premium } = await codingProgress();
  return (
    <main className="page narrow stack">
      <span className="eyebrow">Python essentials</span>
      <h1>Coding handbook</h1>
      <Link className="link" href="/coding/course">
        Try the guided Python course <ArrowRight size={17} />
      </Link>
      <p>
        Read in order if you’re new to coding. Each chapter leads to a practical
        exercise.
      </p>
      {lessons.map(([title, body, code, id], i) => (
        <details className="panel" key={title} open={i === 0}>
          <summary>
            0{i + 1}　{title}
          </summary>
          <p>{body}</p>
          <pre className="snippet">{code}</pre>
          <Link className="link" href={"/coding/python/" + id}>
            {premium || isFreeChallenge(id)
              ? "Practise this"
              : "Preview Premium exercise"}{" "}
            <ArrowRight size={17} />
          </Link>
        </details>
      ))}
      <section className="panel">
        <h3>Before a technical assessment</h3>
        <p>
          Check the employer’s editor, allowed languages and rules. For a dry
          run,{" "}
          <Link href="/coding/python" className="link">
            try a Python challenge
          </Link>
          .
        </p>
        <p>
          Read{" "}
          <a
            className="link"
            href="https://amazon.jobs/content/en/how-we-hire/university/sde-oa"
          >
            Amazon’s student assessment guide
          </a>{" "}
          and{" "}
          <a
            className="link"
            href="https://careers.microsoft.com/v2/global/en/hiring-tips/technical-interviewing.html"
          >
            Microsoft’s technical interview tips
          </a>{" "}
          for employer-specific guidance.
        </p>
      </section>
    </main>
  );
}
