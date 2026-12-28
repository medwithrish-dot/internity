import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronDown } from "lucide-react";
import { listings } from "../index/catalogue";
import { directory } from "../directory";
import { courses } from "../course";
import { courses as catalogue } from "../../courses/lessons";
import { Directory, Practice } from "../Activities";
import s from "../sectors.module.css";

type Props = { params: Promise<{ sector: string }> };
export async function generateMetadata({ params }: Props) {
  const { sector } = await params;
  if (sector !== "law" && sector !== "engineering") notFound();
  return {
    title:
      courses[sector].title + " employers and application practice | Internity",
    description: courses[sector].intro,
  };
}
export default async function SectorPage({ params }: Props) {
  const { sector } = await params;
  if (sector !== "law" && sector !== "engineering") notFound();
  const law = sector === "law";
  const data = courses[sector];
  const [title, brief, question, solution] = data.caseStudy;
  return (
    <main className={"page stack " + s.shell}>
      <div className="row spread">
        <Link href="/learn/sectors" className="link">
          Career guides
        </Link>
        <Link
          href={"/learn/sectors/" + (law ? "engineering" : "law")}
          className="link"
        >
          {law ? "Engineering" : "Law"} <ArrowRight size={15} />
        </Link>
      </div>
      <div className={s.hero}>
        <span className="eyebrow">UK early careers</span>
        <h1>{data.title} applications</h1>
        <Link
          className="link"
          href={
            "/learn/roles?career=" +
            (law
              ? "corporate-law&compare=competition-law"
              : "mechanical&compare=nuclear")
          }
        >
          Compare roles and try the work →
        </Link>
        <p>{data.intro}</p>
        {law && (
          <Link className="btn" href="/plan/law">
            Practise written answers and client cases
          </Link>
        )}
        <div className="row">
          <Link
            className="btn"
            href={"/learn/sectors/" + sector + "/employers"}
          >
            Browse {listings[sector].length} employer listings
          </Link>
          <a className="btn alt" href="#directory">
            {directory[sector].length} employers · guides
          </a>
          <a className="btn alt" href="#course">
            Crash course
          </a>
          <a className="btn alt" href="#practice">
            Practice
          </a>
          <a className="link" href="#experiences">
            Candidate stories
          </a>
        </div>
      </div>
      <section aria-label="Choose your route" className={s.routes}>
        {data.routes.map(([name, intro], i) => (
          <article className="panel" key={name}>
            <span className="eyebrow">0{i + 1}</span>
            <h3>{name}</h3>
            <p>{intro}</p>
          </article>
        ))}
      </section>
      <section id="directory" className="panel stack">
        <div>
          <span className="eyebrow">Employer directory</span>
          <h2>Where could you apply?</h2>
          <Link
            className="link"
            href={"/learn/sectors/" + sector + "/employers"}
          >
            Search the full programme index →
          </Link>
          <p>
            Open an employer for route details, a practice task and sources.
            These examples cover selected intakes reviewed in December 2026.
            Check the employer for current openings, eligibility and
            adjustments.
          </p>
        </div>
        {law && (
          <p>
            The Magic Circle groups five London firms. The US filter shows a
            selection of American firms with London routes.{" "}
            <a
              className="link"
              href="https://www.prospects.ac.uk/jobs-and-work-experience/job-sectors/law-sector/top-uk-law-firms/"
            >
              Read the Prospects guide to law firms
            </a>
            .
          </p>
        )}
        <Directory employers={directory[sector]} />
        <p>
          Looking for another employer?{" "}
          <a className="link" href={"https://app.the-trackr.com/uk-" + sector}>
            Browse Trackr UK {data.title}
          </a>{" "}
          or{" "}
          <Link className="link" href="/applications">
            track an application
          </Link>
          .
        </p>
      </section>
      <section className="panel stack" id="course">
        <div>
          <span className="eyebrow">Crash course</span>
          <h2>
            {law
              ? "Think like a trainee"
              : "Explain your engineering decisions"}
          </h2>
        </div>
        <div className={s.routes}>
          {catalogue
            .filter((c) => c.group === data.title)
            .map((c) => (
              <Link
                href={"/learn/courses?course=" + c.id}
                prefetch={false}
                className={s.task}
                key={c.id}
              >
                <b>{c.title} →</b>
                <p>{c.summary}</p>
              </Link>
            ))}
        </div>
        {law && (
          <div className={s.task}>
            <b>Qualifying as a solicitor in England and Wales</b>
            <p>
              The usual SQE route involves a degree or equivalent, the two
              Solicitors Qualifying Examination assessments, two years of
              qualifying work experience or its part-time equivalent, and
              meeting character and suitability requirements. Scotland and
              Northern Ireland have separate routes.
            </p>
            <a
              className="link"
              href="https://sqe.sra.org.uk/about/what-is-sqe/what-sqe-involves"
            >
              Check the SRA’s SQE guide
            </a>
          </div>
        )}
        <div>
          {data.lessons.map(([name, method, example], i) => (
            <details className={s.lesson} key={name} open={i === 0}>
              <summary>
                <strong>
                  {i + 1}. {name}
                </strong>
                <ChevronDown size={18} />
              </summary>
              <div className={s.body}>
                <p>{method}</p>
                <div className={s.task}>
                  <b>Worked example</b>
                  <p>{example}</p>
                </div>
              </div>
            </details>
          ))}
        </div>
      </section>
      <section id="experiences" className="panel stack">
        <div>
          <h2>What candidates reported</h2>
          <p>
            These public LinkedIn posts describe individual experiences. Treat
            the suggestions as practice ideas. The next intake may differ.
          </p>
        </div>
        {data.accounts.map(([name, summary, url]) => (
          <article key={name}>
            <h3>{name}</h3>
            <p>
              {summary}{" "}
              <a href={url} className="link">
                Read the LinkedIn post
              </a>
            </p>
          </article>
        ))}
      </section>
      <section id="practice" className="panel stack">
        <div>
          <span className="eyebrow">Independent practice</span>
          <h2>{law ? "Watson Glaser skills" : "Technical reasoning"}</h2>
          <p>
            {law ? (
              <>
                Practise inference, assumptions, deduction, interpretation and
                arguments. These original drills use simplified choices. See{" "}
                <a
                  className="link"
                  href="https://www.talentlens.com/content/dam/school/global/Global-Talentlens/uk/manuals/W-G-III-Technical-Manual.pdf#page=7"
                >
                  Pearson’s technical manual
                </a>{" "}
                for the assessment framework.
              </>
            ) : (
              "Keep a pen handy. Show units, make your assumptions explicit and check your result against a sensible limit."
            )}{" "}
            Your score covers this exercise only.
          </p>
        </div>
        <Practice questions={data.exercises} />
      </section>
      <section className="panel stack">
        <div>
          <span className="eyebrow">Assessment centre · 10 minutes</span>
          <h2>{title}</h2>
          <p>{brief}</p>
          <p>
            <strong>{question}</strong>
          </p>
        </div>
        <details className={s.lesson}>
          <summary>
            Compare your answer
            <ChevronDown size={18} />
          </summary>
          <p>{solution}</p>
        </details>
        <div className="row">
          <Link className="link" href={"/interviews/studio?pack=" + sector}>
            Open the {data.title.toLowerCase()} interview pack
          </Link>
          <Link className="btn" href={"/mocks?role=" + sector}>
            Try a timed mock <ArrowRight size={16} />
          </Link>
          <Link
            className="btn alt"
            href={"/mocks?role=" + sector + "&mode=video"}
          >
            Rehearse an interview
          </Link>
        </div>
      </section>
    </main>
  );
}
