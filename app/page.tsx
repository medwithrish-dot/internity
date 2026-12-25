import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ChartNoAxesColumn,
  Check,
  Gamepad2,
  MessagesSquare,
  Timer,
  Code2,
  CalendarDays,
  GraduationCap,
} from "lucide-react";
import London from "@/components/London";
import Sampler from "@/components/Sampler";
const tools = [
  [
    "Question bank",
    "Choose exercises across eight subjects, with hints and worked answers.",
    "practice/library",
    ChartNoAxesColumn,
  ],
  [
    "Mock assessments",
    "Try original Internity questions with worked solutions. Employers’ tests may differ.",
    "assessments",
    Timer,
  ],
  [
    "Cognitive games",
    "Train your focus, memory and decision-making.",
    "games",
    Gamepad2,
  ],
  [
    "Mock interviews",
    "Rehearse your answers and review your delivery.",
    "interviews",
    MessagesSquare,
  ],
] as const;
export default function Home() {
  return (
    <main>
      <section className="hero">
        <London />
        <div className="wrap">
          <div className="heroText">
            <span className="flag">
              <GraduationCap size={19} />
              Finance and tech · UK internships
            </span>
            <h1>
              Practise the tests<br />
              and <em>interviews.</em>
            </h1>
            <p>
              Prepare for 16 roles including investment banking and software
              development. Take a timed mock, check the working and rehearse
              your answers.
            </p>
            <div className="row">
              <Link className="btn" href="/mocks">
                Try a free mock <ArrowRight size={19} />
              </Link>
              <a className="link" href="#sample">Try one question</a>
            </div>
            <div className="row checks">
              <span>
                <Check />
                No sign-up needed
              </span>
              <span>
                <Check />
                No card required
              </span>
            </div>
          </div>
        </div>
      </section>
      <section className="wrap toolkit" id="my-internship-journey">
        <Sampler />
        <div className="row spread">
          <h2>Choose what to practise</h2>
          <Link className="link" href="/dashboard">
            View dashboard <ArrowRight size={17} />
          </Link>
        </div>
        <div className="cards four">
          {tools.map(([name, copy, path, Icon], i) => (
            <Link key={name} className="panel tile" href={"/" + path}>
              <div className="row spread">
                <span className={"icon c" + i}>
                  <Icon size={26} strokeWidth={2} />
                </span>
                <ArrowUpRight className="arrow" size={20} />
              </div>
              <h3>{name}</h3>
              <p>{copy}</p>
            </Link>
          ))}
        </div>
        <div className="cards homeFeatures">
          <Link className="feature codeHero" href="/coding">
            <div>
              <span className="kicker">Code lab</span>
              <h2>Run your first function</h2>
              <p>
                Work through JavaScript challenges, test your code and try a
                hackathon brief.
              </p>
              <b className="row">
                Start coding <ArrowRight size={18} />
              </b>
            </div>
            <Code2 size={74} />
          </Link>
          <Link className="feature voiceHero" href="/applications">
            <div>
              <span className="kicker">Application tracker</span>
              <h2>Stay ahead of deadlines</h2>
              <p>
                Save roles, track each stage and jump straight into practice for
                your next interview.
              </p>
              <b className="row">
                Build a shortlist <ArrowRight size={18} />
              </b>
            </div>
            <CalendarDays size={64} />
          </Link>
        </div>
        <div className="panel row spread banner">
          <div>
            <h3>New to applications?</h3>
            <p>Set a career goal and get a personalised practice plan.</p>
          </div>
          <Link href="/onboarding" className="btn alt">
            Plan your first steps <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
