import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChartNoAxesColumn,
  Check,
  Gamepad2,
  MessagesSquare,
  Timer,
  GraduationCap,
} from "lucide-react";
import London from "@/components/London";
const tools = [
  [
    "Question bank",
    "Practise individual skills with hints and worked answers.",
    "practice",
    ChartNoAxesColumn,
  ],
  [
    "Mock assessments",
    "Try a timed test tailored to your target role.",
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
              Built for UK university students
            </span>
            <h1>
              Land your first
              <br />
              <em>internship.</em>
            </h1>
            <p>
              Practise online assessments, sharpen your skills and prepare for
              interviews, all in one place.
            </p>
            <div className="row">
              <Link className="btn" href="/practice">
                Start practising <ArrowRight size={19} />
              </Link>
              <Link className="btn alt" href="/learn">
                <BookOpen size={19} />
                Explore guides
              </Link>
            </div>
            <div className="row checks">
              <span>
                <Check />
                Free to try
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
        <div className="row spread">
          <h2>Your prep toolkit</h2>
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
        <div className="panel row spread banner">
          <div>
            <h3>New to applications?</h3>
            <p>Start with spring weeks, CVs and where to find opportunities.</p>
          </div>
          <Link href="/learn" className="btn alt">
            Plan your first steps <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
