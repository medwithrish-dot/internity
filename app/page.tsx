import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  BookOpen,
  Gamepad2,
  Code2,
  CalendarDays,
  FileText,
  MessagesSquare,
  Timer,
  Library,
  GraduationCap,
} from "lucide-react";
import London from "@/components/London";
import Sampler from "@/components/Sampler";
import CareerPicker from "@/components/CareerPicker";
import { careers, cleanCompany, findCareer } from "@/lib/careerPaths";
import s from "./home.module.css";

const tools = [
  ["Try a free mock", "/mocks", Timer],
  ["Question bank", "/practice/library", Library],
  ["Video interviews", "/interviews/video", MessagesSquare],
  ["Cognitive games", "/games", Gamepad2],
  ["CV workshop", "/learn/cv", FileText],
  ["Compare roles", "/learn/roles", BookOpen],
  ["Coding practice", "/coding", Code2],
  ["Application tracker", "/applications", CalendarDays],
] as const;

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ career?: string; company?: string }>;
}) {
  const p = await searchParams;
  const career = findCareer(p.career).id,
    company = cleanCompany(p.company);
  return (
    <main className={s.home}>
      <section className={s.hero}>
        <London />
        <div className="wrap">
          <div className={s.lead}>
            <div className={s.label}>
              <GraduationCap size={19} aria-hidden /> Finance, consulting, tech,
              law &amp; engineering
            </div>
            <h1>
              Internships, spring weeks <br />
              and <em>graduate schemes.</em>
            </h1>
            <p>
              Choose a career to get a plan for your CV, tests and interviews.
              Explore {careers.length} paths, including law vacation schemes and
              engineering placements.
            </p>
            <CareerPicker
              key={career + ":" + company}
              initialCareer={career}
              initialCompany={company}
            />
          </div>
        </div>
      </section>
      <div className="wrap" id="my-internship-journey">
        <section className={s.shortcuts} aria-label="Practice library">
          {tools.map(([name, href, Icon]) => (
            <Link href={href} key={name}>
              <Icon size={19} aria-hidden />
              <span>{name}</span>
              <ArrowUpRight size={16} aria-hidden />
            </Link>
          ))}
        </section>
        <Sampler />
        <section className={s.timeline} id="uk-recruitment">
          <h2>When should I apply?</h2>
          <div className={s.stages}>
            <article>
              <span>First year of a three-year degree</span>
              <h3>Spring week</h3>
              <p>
                Spend a few days exploring a team. Some firms fast-track you to
                a summer internship interview. On a four-year course, check
                second-year eligibility.
              </p>
            </article>
            <article>
              <span>Penultimate year</span>
              <h3>Summer internship</h3>
              <p>
                Apply in the year before your final year. You’ll work on real
                projects, and a strong placement can lead to a graduate offer.
              </p>
            </article>
            <article>
              <span>Final year</span>
              <h3>Graduate scheme</h3>
              <p>
                Apply for a full-time role with training after graduation. You
                can apply directly even if you missed the earlier programmes.
              </p>
            </article>
          </div>
          <p>
            Law firms also offer{" "}
            <Link href="/learn/sectors/law">
              vacation schemes and training contracts
            </Link>
            . For a year in industry, explore{" "}
            <Link href="/learn/sectors/engineering">
              engineering placements
            </Link>
            . Eligibility and deadlines vary by employer. Check the graduation
            dates in each listing.{" "}
            <a href="https://careers.db.com/students-graduates/your-application/">
              See Deutsche Bank’s criteria as an example
            </a>
            .
          </p>
        </section>
        <section className={s.reason} aria-labelledby="why-internity">
          <div className={s.pitch}>
            <span className="eyebrow">Why Internity?</span>
            <h2 id="why-internity">Be ready for “How did you get there?”</h2>
            <p>
              Choose from {careers.length} career paths. Try a timed mock for
              your role, work through the steps you missed, then test yourself
              with fresh questions. On camera, record two takes and compare how
              clearly you explain your decisions.
            </p>
            <p>
              AI can help you prepare. Some employers rule it out during online
              assessments and video interviews. Practising on your own helps you
              handle a new problem under pressure and answer the follow-up in
              your own words.
            </p>
            <div className={s.actions}>
              <Link href="/mocks" className="btn">
                Try a free mock <ArrowRight size={16} aria-hidden />
              </Link>
              <Link href="/pricing" className="link">
                Compare plans
              </Link>
            </div>
          </div>
          <aside className={s.competition} aria-label="Internship competition">
            <strong>101</strong>
            <h3>applications per offer</h3>
            <p>
              That was the average across 296 applicants surveyed about UK
              financial services internships for summer 2026.
            </p>
            <a href="https://the-trackr.com/wp-content/uploads/2026/04/Trackr-Summer-Internships-Season-Report-2026.pdf#page=8">
              Trackr’s 2026 report (PDF) <ArrowUpRight size={15} aria-hidden />
            </a>
          </aside>
        </section>
      </div>
    </main>
  );
}
