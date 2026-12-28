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
        <section className={s.reason}>
          <div>
            <h2>Why practise with Internity?</h2>
            <p>
              Find out where you lose marks in a mock, work through the
              solution, then explain it on camera in your own words. Start free.
              Premium adds targeted practice based on your results.
            </p>
          </div>
          <Link href="/pricing" className="link">
            Compare plans <ArrowRight size={16} />
          </Link>
        </section>
      </div>
    </main>
  );
}
