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
export default function Page() {
  return (
    <main className="page stack">
      <span className="eyebrow">Student guides</span>
      <h1>Your first application</h1>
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
      <h2>From search to final round</h2>
      <p>
        Employers use these stages in different orders. Keep a broad shortlist
        and make time to tailor each application.
      </p>
      <div className="cards">
        {stages.map(([slug, name, copy], i) => (
          <Link key={slug} href={"/guides/" + slug} className="panel tile">
            <span className="row spread eyebrow">
              Stage 0{i + 1}
              <ArrowRight />
            </span>
            <h3>{name}</h3>
            <p>{copy}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
