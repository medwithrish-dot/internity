import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  BookOpen,
  Gamepad2,
  LockKeyhole,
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
import { games } from "@/lib/games";
import { availableCount as practiceCount } from "@/lib/drillCount";

const tools = [
  ["Try a free mock", "/mocks", Timer],
  ["Question bank", "/practice/library", Library],
  ["Video interviews", "/interviews/video", MessagesSquare],
  ["Cognitive games", "/games", Gamepad2],
  ["CV workshop", "/learn/cv", FileText],
  ["Compare roles", "/learn/roles", BookOpen],
  ["Technology · Work in progress", "/technology", LockKeyhole],
  ["Crash courses", "/learn/courses", GraduationCap],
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
        <div className={"wrap " + s.heroInner}>
          <Link className={s.tracker} href="/applications">
            <CalendarDays size={17} aria-hidden />
            Application tracker
            <ArrowUpRight size={15} aria-hidden />
          </Link>
          <div className={s.lead}>
            <div className={s.label}>
              <GraduationCap size={19} aria-hidden /> Finance, consulting, law
              &amp; engineering
            </div>
            <h1>
              Internships, spring weeks <br />
              and <em>graduate schemes.</em>
            </h1>
            <p>
              Choose from{" "}
              {careers.filter((c) => c.group !== "Technology").length} career
              paths. Get personalised feedback on online assessments,
              behavioural questions and video interviews.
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
            <h2 id="why-internity">Know what to work on next</h2>
            <p>
              Pick your role and target employer. Start with the free{" "}
              <Link href="/learn/cv">CV workshop</Link>, then try a mock. Your
              feedback report turns the answers you gave into a plan for your
              next attempt. For selected employers, it also shows how to apply
              their published guidance.
            </p>
            <ul className={s.benefits}>
              <li>
                <Timer size={21} aria-hidden />
                <p>
                  <strong>See where you lost marks.</strong> Get a breakdown of
                  your online assessment, including the workplace decisions you
                  made. Compare your choices with worked answers and practise
                  the skills you missed.
                </p>
              </li>
              <li>
                <MessagesSquare size={21} aria-hidden />
                <p>
                  <strong>Make your interview answers stronger.</strong> Get
                  feedback on your behavioural and technical transcripts. Spot a
                  missing result or an assumption you left unexplained, then see
                  how your score changes on a second attempt.
                </p>
              </li>
              <li>
                <Gamepad2 size={21} aria-hidden />
                <p>
                  <strong>Try {games.length} cognitive games.</strong> Test your
                  reactions in{" "}
                  <Link href="/games?game=Signal%20Dock">Signal Dock</Link> or
                  beat your longest memory sequence in{" "}
                  <Link href="/games?game=Beacon%20Trail">Beacon Trail</Link>.
                </p>
              </li>
            </ul>
            <Link href="/mocks" className="btn">
              Start a free mock <ArrowRight size={16} aria-hidden />
            </Link>
          </div>
          <aside className={s.premium} aria-labelledby="why-premium">
            <span className="eyebrow">Internity Premium</span>
            <h3 id="why-premium">Build a mock around your mistakes</h3>
            <p>
              Keep missing probability questions? Target them with a fresh mock.
              Premium gives you unlimited practice,{" "}
              {practiceCount.toLocaleString("en-GB")} technical and logic
              questions including number variations, and 100 mock sets per
              track.
            </p>
            <p>
              Work through five-question video interviews and assessment centre
              cases. Use your scores to track improvement as you practise.
            </p>
            <Link href="/pricing#premium" className="link">
              Compare Free and Premium <ArrowRight size={16} aria-hidden />
            </Link>
          </aside>
          <p className={s.competition}>
            <strong>How competitive are internships?</strong> In a survey of 296
            UK financial services applicants, there were 101 applications per
            offer for summer 2026.{" "}
            <a href="https://the-trackr.com/wp-content/uploads/2026/04/Trackr-Summer-Internships-Season-Report-2026.pdf#page=8">
              Trackr’s 2026 report (PDF)
            </a>
          </p>
        </section>
      </div>
    </main>
  );
}
