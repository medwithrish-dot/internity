import Link from "next/link";
import { Compare, Checklist } from "./Workbook";
import { lessons } from "./lessons";
import { desks } from "./desks";
import s from "./finance.module.css";

export const metadata = {
  title: "Finance careers and spring weeks | Internity",
  description:
    "Compare 18 roles, work through ten finance lessons and plan a UK spring week application.",
};
export default function FinanceGuide() {
  return (
    <main className={"wrap " + s.book}>
      <Link href="/learn" className="link">
        ← Student guides
      </Link>
      <header className={s.cover}>
        <div>
          <span>Internity · Finance handbook</span>
          <h1>From your first valuation to your first spring week</h1>
          <p>
            Start with a decision. Would you rather help a company buy a
            competitor, lend it the money or decide whether its shares are worth
            owning?
          </p>
        </div>
        <div className={s.index}>
          <a href="#compare">
            <b>01</b> Compare {desks.length} roles ↘
          </a>
          <a href="#lessons">
            <b>02</b> Work through ten lessons ↘
          </a>
          <a href="#application">
            <b>03</b> Plan your application ↘
          </a>
          <Link href="/learn/cv">
            <b>04</b> Improve your CV →
          </Link>
        </div>
      </header>
      <section id="compare">
        <span className="eyebrow">01 / Careers</span>
        <h2>Who makes which decision?</h2>
        <p>
          Imagine a company needs a new factory. A banker helps it raise money.
          A credit analyst checks whether it can repay. An investor weighs the
          expected return against other opportunities. A finance team inside the
          company checks the budget as construction proceeds.
        </p>
        <p>
          Choose two roles below. Compare the tasks you’d do on an ordinary day.
          Job titles, working hours and responsibilities vary by firm and team.
        </p>
        <Link className="link" href="/learn/roles">
          Compare with law, engineering or technology →
        </Link>
        <Compare />
      </section>
      <section className={s.chapter} id="lessons">
        <span className="eyebrow">02 / Finance foundations</span>
        <h2>Practise explaining the numbers</h2>
        <p>
          Use a pen and paper for these fictional cases. State the units, work
          through the calculation and explain what the answer changes. Open the
          solution only after making a prediction.
        </p>
        {lessons.map(([title, body, example, q, a], i) => (
          <details key={title} className={s.entry}>
            <summary>
              <span>{String(i + 1).padStart(2, "0")}</span>
              {title}
            </summary>
            <div>
              <p>{body}</p>
              <div className={s.example}>
                <b>Worked example</b>
                <p>{example}</p>
              </div>
              <p>
                <strong>{q}</strong>
              </p>
              <details className={s.solution}>
                <summary>Check your reasoning</summary>
                <p>{a}</p>
              </details>
            </div>
          </details>
        ))}
      </section>
      <section id="application" className={s.chapter}>
        <span className="eyebrow">03 / Spring week</span>
        <h2>Build your application in ten steps</h2>
        <p>
          Use the checklist in any order. Before relying on a deadline,
          assessment format or route to a summer internship, check the current
          programme page.
        </p>
        <div className={s.example}>
          <b>Where does AI fit?</b>
          <p>
            Check the employer’s policy before each stage. For example,{" "}
            <a
              className="link"
              href="https://www.hsbc.com/careers/application-guide"
            >
              HSBC’s candidate guidance
            </a>{" "}
            allows interview practice with AI but prohibits generating answers
            during recorded or live interviews. Try closing your notes and
            explaining your own decision in two ways. If you can’t explain a
            technical term on your CV, practise it before you submit.
          </p>
        </div>
        <Checklist />
      </section>
      <section className={s.twins}>
        <div className={s.desk}>
          <span className="eyebrow">04 / CV workshop</span>
          <h2>Show your contribution</h2>
          <p>
            Turn an ordinary project into a bullet you could defend in an
            interview.
          </p>
          <Link className="link" href="/learn/cv">
            Work on my CV →
          </Link>
        </div>
        <div className={s.desk}>
          <span className="eyebrow">Interview practice</span>
          <h2>Explain a decision</h2>
          <p>
            Pick a worked example. Record how you reached a conclusion, then try
            explaining it with fewer words.
          </p>
          <Link className="link" href="/interviews/video">
            Practise on camera →
          </Link>
        </div>
      </section>
      <section className={s.credit}>
        <b>Reading and sources</b>
        <p>
          Internity’s examples and exercises are original. The LSESU Business
          &amp; Investment Group’s Spring Week Guide informed the application
          topics. This is an independent student resource.
        </p>
        <p>
          For more detail, read{" "}
          <a href="https://info.lse.ac.uk/current-students/careers/information-and-resources/application-process/cover-letters">
            LSE Careers on cover letters
          </a>{" "}
          and CFA Institute’s profiles of{" "}
          <a href="https://www.cfainstitute.org/programs/cfa-program/careers/research-analyst">
            research analysts
          </a>
          ,{" "}
          <a href="https://www.cfainstitute.org/programs/cfa-program/careers/portfolio-manager">
            portfolio managers
          </a>{" "}
          and{" "}
          <a href="https://www.cfainstitute.org/programs/cfa-program/careers/risk-analyst-risk-manager">
            risk managers
          </a>
          .
        </p>
      </section>
    </main>
  );
}
