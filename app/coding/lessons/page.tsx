import Link from "next/link";
import Walkthrough from "../python/Walkthrough";
import { ArrowRight } from "lucide-react";
const lessons = [
  [
    "A function is a small contract",
    "The names inside the brackets are inputs. A function runs when you call it. A return ends the call and sends a value to the caller. Logging a value only prints it, so our tests need a return.",
    "function double(x) {\n  return x * 2;\n}\nconsole.log(double(6)); // 12",
    "ticket-budget",
  ],
  [
    "Decide what should happen",
    "Use const for a name that keeps its value and let for one that changes. === asks whether values are equal. && needs both sides to be true. Think about whether the boundary itself should pass.",
    "const age = 18;\nconst adult = age >= 18; // true\nif (adult) console.log('Welcome');",
    "doors",
  ],
  [
    "Read every item",
    "Array positions start at zero. Use for...of if you only need values. Put totals before the loop and return after it. Try tracing the values on paper for an empty list.",
    "const sizes = [2, 4, 1];\nlet total = 0;\nfor (const n of sizes) {\n  total += n; // 2, 6, 7\n}",
    "sum",
  ],
  [
    "Transform data",
    "Objects group fields. A callback is a function you pass to another function. With map, each element goes into that callback and the returned value becomes a new element.",
    "const people = [{name:'Jo'}, {name:'Ali'}];\npeople.map(p => p.name); // ['Jo', 'Ali']",
    "filter",
  ],
  [
    "Remember what you’ve seen",
    "Use a Set for existence and a Map for an associated value, like a count. Think about whether case matters, which entry wins a tie and how duplicates should behave.",
    "const counts = new Map();\nfor (const c of 'tea') {\n  counts.set(c, (counts.get(c) ?? 0) + 1);\n}",
    "first",
  ],
  [
    "Explain complexity",
    "Big O describes growth with input size. A single scan of n items takes O(n). Comparing every pair takes O(n²). Repeatedly halving a sorted search range takes O(log n). Discuss extra memory separately from time.",
    "// For 16 items, four halvings reach one item.\n// For 32, it takes only one more halving.",
    "search",
  ],
  [
    "Test your assumptions",
    "Start with an ordinary case and say the intended result before running it. Try a boundary, empty input where allowed, and a counterexample. Reduce a failure to the smallest input that explains it.",
    "// If best starts at zero, this returns 0.\n// But the largest reading is actually -2.\nconst readings = [-2, -8];",
    "peak",
  ],
  [
    "Explain a design",
    "Work from a user action. Describe the data you need, how it changes, what happens if two people act at once and how to test the decision. A sketch with clear boundaries can be enough for a first discussion.",
    "Student → request a seat → check capacity\n        → reserve atomically → confirm",
    "network",
  ],
];
export const metadata = {
  title: "JavaScript handbook for beginners | Internity",
};
export default function Page() {
  return (
    <main className="page narrow stack">
      <span className="eyebrow">JavaScript essentials</span>
      <h1>Coding handbook</h1>
      <Walkthrough javascript />
      <Link className="link" href="/coding/course">
        Try the guided JavaScript course <ArrowRight size={17} />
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
          <Link className="link" href={"/coding/challenges/" + id}>
            Practise this <ArrowRight size={17} />
          </Link>
        </details>
      ))}
      <section className="panel">
        <h3>Before a technical assessment</h3>
        <p>
          Check the employer’s allowed languages, editor and rules. These
          examples use JavaScript. You can also{" "}
          <Link href="/coding/python" className="link">
            practise in Python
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
