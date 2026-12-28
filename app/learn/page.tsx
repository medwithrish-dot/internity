import { careers } from "@/lib/careerPaths";
import { viewer, notebook, storageReady } from "@/lib/store";
import { rows } from "@/lib/notebook";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
const stages = [
  [
    "finding-opportunities",
    "Find opportunities",
    "Build a shortlist and track deadlines.",
  ],
  [
    "cv-ats",
    "Write your CV",
    "Turn coursework and part-time jobs into evidence.",
  ],
  [
    "online-assessments",
    "Online assessments",
    "Learn how to read data, evidence and patterns.",
  ],
  [
    "video-hirevue",
    "Recorded interviews",
    "Practise a clear answer on camera.",
  ],
  [
    "assessment-centres",
    "Assessment centres",
    "Work through a group case and present your ideas.",
  ],
  [
    "final-interviews",
    "Final interviews",
    "Explain your motivation and ask good questions.",
  ],
];
export const metadata = {
  title: "UK career guides and crash courses | Internity",
};
import { publicStudyCards as studyCards } from "@/lib/content";
import Glossary from "@/components/Study";
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ term?: string }>;
}) {
  const read = new Set(
    storageReady
      ? rows(await notebook((await viewer()).owner), "guide").map((x) => x.id)
      : [],
  );
  const count = stages.filter(([slug]) => read.has(slug)).length;
  return (
    <main className="page stack">
      <span className="eyebrow">Student guides</span>
      <h1>Prepare for your next application</h1>
      <div className="cards">
        <Link className="panel tile" href="/learn/roles">
          <span className="eyebrow">{careers.length} career paths</span>
          <h3>Compare two roles</h3>
          <p>
            Try a task from each job. Compare the maths, tools, trade-offs and
            first projects.
          </p>
        </Link>
        <Link className="panel tile" href="/learn/courses">
          <span className="eyebrow">Free crash courses</span>
          <h3>Learn the technical basics</h3>
          <p>
            Practise finance, Python, legal reasoning and engineering through
            worked examples.
          </p>
        </Link>
        <Link className="panel tile" href="/learn/sectors/law">
          <span className="eyebrow">Law</span>
          <h3>Vacation schemes and training contracts</h3>
          <p>Practise critical reasoning, compare firms and brief a client.</p>
        </Link>
        <Link className="panel tile" href="/learn/sectors/engineering">
          <span className="eyebrow">Engineering</span>
          <h3>Placements and graduate schemes</h3>
          <p>
            Compare employers and tackle project choices, tolerances and
            trade-offs.
          </p>
        </Link>
        <Link className="panel tile" href="/learn/finance">
          <span className="eyebrow">Spring weeks</span>
          <h3>Explore finance careers</h3>
          <p>
            Compare 18 roles, solve ten worked cases and plan your application.
          </p>
        </Link>
        <Link className="panel tile" href="/learn/cv">
          <span className="eyebrow">CV workshop</span>
          <h3>Build a CV for your role</h3>
          <p>
            Explore {careers.length} role examples, find a first project and
            download a one-page template.
          </p>
        </Link>
      </div>
      <Glossary
        cards={await studyCards()}
        term={(await searchParams).term ?? ""}
      />
      <p>
        Start with the type of opportunity that fits your year. Check
        eligibility for every vacancy. Completing an insight programme or
        internship doesn’t guarantee a later offer.
      </p>
      <section className="panel stack">
        <div>
          <h3>Spring weeks and insight days</h3>
          <p>
            Short introductions to an employer or industry, often aimed at
            students early in their degree. Try one to explore a role before
            committing to a longer placement.
          </p>
        </div>
        <div>
          <h3>Internships and placements</h3>
          <p>
            Longer practical work experience. Check whether you need to return
            to university afterwards, especially for summer internships.{" "}
            <a
              className="link"
              href="https://www.prospects.ac.uk/jobs-and-work-experience/work-experience-and-internships/internships/"
            >
              Explore internships on Prospects
            </a>
          </p>
        </div>
        <div>
          <h3>Graduate schemes</h3>
          <p>
            Structured entry-level programmes for graduates, sometimes with
            rotations across teams. Check the degree and start date
            requirements.{" "}
            <a
              className="link"
              href="https://www.prospects.ac.uk/careers-advice/getting-a-job/graduate-schemes/"
            >
              Read the Prospects guide
            </a>
          </p>
        </div>
      </section>
      <div className="row spread">
        <h2>From search to final round</h2>
        <b>
          {count} / {stages.length} guides read
        </b>
      </div>
      <div className="progress">
        <div style={{ width: (100 * count) / stages.length + "%" }} />
      </div>
      <p>
        Employers use these stages in different orders. Keep a broad shortlist
        and make time to tailor each application.
      </p>
      <div className="cards">
        {stages.map(([slug, name, copy], i) => (
          <Link key={slug} href={"/guides/" + slug} className="panel tile">
            <span className="row spread eyebrow">
              Stage 0{i + 1}
              {read.has(slug) ? " · Read" : ""}
              <ArrowRight />
            </span>
            <h3>{name}</h3>
            <p>{copy}</p>
          </Link>
        ))}
      </div>
      <div className="cards">
        <Link href="/interviews/stories" className="panel tile">
          <span className="eyebrow">Story workshop</span>
          <h3>Build a STAR answer</h3>
          <p>Turn a university experience into a timed interview answer.</p>
        </Link>
        <Link href="/coding/python" className="panel tile">
          <span className="eyebrow">Code lab</span>
          <h3>Learn Python</h3>
          <p>
            Start with your first function, then work up to interview
            challenges.
          </p>
        </Link>
      </div>
    </main>
  );
}
