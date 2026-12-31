import Link from "next/link";
import Routine from "./Routine";
import s from "./quant.module.css";

export const metadata = {
  title: "Daily quant interview practice | Internity",
  description:
    "Practise mental maths, probability and market making with worked interview problems and Python checks.",
};

export default function QuantPractice() {
  return (
    <main className={s.shell}>
      <Link className="link" href="/learn/courses?course=quant">
        ← Probability for trading
      </Link>
      <p className="eyebrow">Quantitative trading · Free practice</p>
      <h1>Daily quant interview practice</h1>
      <p>
        Give your estimate aloud, explain the assumption behind it, then see
        what changes when the interviewer adds a twist.
      </p>
      <Routine />
      <aside>
        <h2>Take it further</h2>
        <p>
          Review the method in{" "}
          <a className="link" href="https://stat110.hsites.harvard.edu/">
            Harvard’s Statistics 110
          </a>{" "}
          or try an unfamiliar problem from{" "}
          <a className="link" href="https://www.janestreet.com/puzzles/">
            Jane Street’s puzzles
          </a>
          .
        </p>
        <Link className="link" href="/games/markets/trader">
          All quant drills →
        </Link>
      </aside>
    </main>
  );
}
