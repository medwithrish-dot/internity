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
    "Pick a role and try one of 100 original mocks. Check the working after each test.",
    "mocks",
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
    "Record two takes, compare your transcripts and decide what to keep.",
    "interviews/video",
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
              Practise the tests
              <br />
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
              <a className="link" href="#sample">
                Try one question
              </a>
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
        <section className="homeReason">
          <div>
            <span className="eyebrow">Why Internity?</span>
            <h2>Can you explain the answer when someone asks why?</h2>
          </div>
          <div>
            <p>
              Try a banking mock. If you miss a valuation question, work through
              the numbers in the finance guide. Then explain the deal on camera,
              watch it back and try a clearer answer using the same facts.
            </p>
            <p>
              That practice matters when the rules require you to work
              independently. An AI-written answer can cost you the opportunity
              if it breaks the employer’s rules. Check the instructions before
              each test or interview.
            </p>
            <div className="row">
              <Link className="link" href="/learn/finance">
                Explore finance →
              </Link>
              <Link className="link" href="/learn/cv">
                Improve my CV →
              </Link>
            </div>
          </div>
        </section>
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
            <h3>Still missing the same type of question?</h3>
            <p>
              Start with a free role mock. With Premium, use your custom test
              history to target weak skills in mocks of up to 40 questions.
            </p>
          </div>
          <Link href="/pricing" className="btn alt">
            Compare plans <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
