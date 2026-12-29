import { writingProfile } from "@/lib/firmWriting";
import Link from "next/link";
import { findCareer, cleanCompany, planQuery } from "@/lib/careerPaths";
import { viewer } from "@/lib/store";
import { lawBriefs } from "@/lib/lawBriefs";
import { guideFor } from "@/app/learn/sectors/index/catalogue";
import Workshop from "./Workshop";
import s from "./law.module.css";

export const metadata = {
  title: "Law application workshop | Internity",
  robots: { index: false },
};
export default async function LawPage({
  searchParams,
}: {
  searchParams: Promise<{ career?: string; company?: string; task?: string }>;
}) {
  const p = await searchParams,
    selected = findCareer(p.career);
  const career = selected.role === "law" ? selected : findCareer("law");
  const company = cleanCompany(p.company),
    query = planQuery(career.id, company);
  const firm = company ? guideFor("law", company) : undefined;
  const { premium, user } = await viewer();
  const profile = writingProfile(company);
  const briefs = lawBriefs(career, company, premium);
  const start = briefs.find((b) => b.id === p.task)?.id ?? briefs[0].id;
  return (
    <main className={"page stack " + s.shell}>
      <div className="row spread">
        <Link className="link" href={"/plan" + query}>
          ← Back to your plan
        </Link>
        <Link className="link" href={"/" + query + "#career"}>
          Change firm or area
        </Link>
      </div>
      <div>
        <span className="eyebrow">
          {career.name}
          {company && " · " + company}
        </span>
        <h1>Law application workshop</h1>
        <p>
          Practise for vacation schemes and training contracts. Draft a short
          answer, check it against the brief, then defend it in a follow-up
          question.
        </p>
      </div>
      {profile && (
        <section className="panel stack">
          <h2>Preparing for {profile.name}</h2>
          <p>
            {profile.guide}{" "}
            <a
              className="link"
              href={profile.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              Read the recruitment guidance ↗
            </a>
          </p>
          <p>
            Original Premium practice covers “{profile.title}”, a change of
            facts and a two-client handover in {career.name.toLowerCase()}. The
            cases and time limits are Internity’s own.
          </p>
          {premium && (
            <Link
              className="link"
              href={"/plan/law" + query + "&task=firm-case"}
            >
              Open the case →
            </Link>
          )}
        </section>
      )}
      <details className={s.help}>
        <summary>What should I research before writing?</summary>
        <p>
          Check the office, programme and current application form. Note the
          actual questions, word limits, dates and rules for using AI. Pick a
          recent matter, find the client’s objective and identify a trade-off
          the team faced. Our prompts and timings are independent practice
          examples.
        </p>
        {firm && (
          <>
            <p>
              <b>{firm.name}</b> · {firm.process}
            </p>
            <p>{firm.task}</p>
            {firm.sources.map((url, i) => (
              <a
                key={url}
                className="link"
                href={url}
                target="_blank"
                rel="noopener noreferrer"
              >
                Check {firm.name}’s published guidance {i + 1} ↗
              </a>
            ))}
          </>
        )}
        <Link className="link" href="/learn/sectors/law#directory">
          Research firms and routes
        </Link>
      </details>
      <Workshop
        key={query + ":" + start + ":" + !!premium}
        briefs={briefs}
        start={start}
        storageKey={"internity.written.v1." + (user?.id ?? "guest") + query}
      />
      {!premium && (
        <section className="panel stack">
          <h2>More writing practice with Premium</h2>
          <p>
            Practise seat choices, feedback, inbox decisions and changes to
            client instructions. Tackle a 60-minute board memo and a 20-minute
            group brief with partner challenges.
          </p>
          <Link className="link" href="/pricing#premium">
            Compare plans →
          </Link>
        </section>
      )}
      <section className="panel stack">
        <h2>From written answers to interviews</h2>
        <p>
          Follow the invitation for your firm. If it names Watson Glaser,
          practise separating evidence, assumptions and conclusions. For a
          workplace simulation, such as an Amberjack exercise, check the task
          format and practise prioritising a client request against a deadline.
        </p>
        <div className="row">
          <Link className="link" href="/learn/sectors/law#practice">
            Critical thinking drills
          </Link>
          <Link className="link" href={"/plan/assessment" + query}>
            Mixed assessment
          </Link>
          <Link className="link" href={"/plan/interview" + query}>
            Video interview
          </Link>
        </div>
        <details>
          <summary>Rehearse a final assessment day</summary>
          <p>
            <b>Partner discussion.</b> Read a business article and summarise its
            argument in 60 seconds. Challenge its strongest assumption. Explain
            how your view affects a client in {career.name.toLowerCase()}.
          </p>
          <p>
            <b>Group exercise.</b> Give each person a different priority such as
            cost, service or timing. Compare two options, invite disagreement
            and agree a recommendation. Present it in two minutes and name the
            risk you accepted.
          </p>
          <p>
            <b>Trainee conversation.</b> Ask how a trainee contributed to a
            recent matter and how they received feedback. Have a second question
            ready that builds on their answer.
          </p>
          <p>
            <b>HR interview.</b> Pick one claim from your application. Explain
            the action you took, what went wrong and what you would do
            differently. Be ready to explain your choice of firm and office.
          </p>
        </details>
      </section>
    </main>
  );
}
