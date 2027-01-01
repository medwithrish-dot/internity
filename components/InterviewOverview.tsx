import Link from "next/link";
import {
  ArrowRight,
  Bookmark,
  ChevronRight,
  Library,
  PenLine,
  Play,
  History,
  CalendarDays,
  BriefcaseBusiness,
  Video,
} from "lucide-react";
import { bank, byId, packs, topics } from "@/lib/studio";
import { goalOf, rows, type Notebook } from "@/lib/notebook";
import { roles } from "@/lib/types";
import MicArt from "./MicArt";
export default function InterviewOverview({
  book,
  available = true,
}: {
  book: Notebook;
  available?: boolean;
}) {
  const goal = goalOf(book),
    history = rows(book, "interview"),
    stars = rows(book, "favourite");
  const answered = history.flatMap((r) => r.value.answered),
    covered = new Set(answered.map((id) => byId(id)?.topic).filter(Boolean));
  const stage = rows(book, "application")
    .filter((x) => x.value.phase === "Interview")
    .sort((a, b) =>
      (a.value.date || "z").localeCompare(b.value.date || "z"),
    )[0];
  const first =
    bank.find((q) => !answered.includes(q.id) && q.topic === "Motivation") ??
    bank[0];
  const options = [
    [
      Library,
      "Practise a question",
      "Browse " + bank.length + " prompts with coaching notes.",
      "questions",
    ],
    [
      BriefcaseBusiness,
      "Prepare for a role",
      "Choose from " +
        packs.length +
        " career packs, including law, tech and finance.",
      "paths",
    ],
    [
      PenLine,
      "Build a STAR answer",
      "Turn a project or part-time job into an interview story.",
      "stories",
    ],
  ] as const;
  const minutes = Math.round(
    history.reduce((total, r) => total + r.value.seconds, 0) / 60,
  );
  return (
    <main className="wrap workspace stack interviewHome">
      <section className="feature voiceHero">
        <div>
          <span className="kicker">Interview practice</span>
          <h1>Practise your interview</h1>
          <p>
            Practise a recorded answer or work through a mock interview with
            follow-up questions.
          </p>
          <div className="row">
            <Link href="/interviews/video" className="btn">
              <Video size={17} /> Video interview
            </Link>
            <Link href="/interviews/studio?quick=1" className="ghost">
              <Play size={15} fill="currentColor" />
              Start interview
            </Link>
            <Link className="ghost" href="/interviews/studio">
              Build your own <ArrowRight size={16} />
            </Link>
            <Link
              className="link"
              href={
                "/interviews/studio?topic=Reasoning&pack=" + packs[goal.role][0]
              }
            >
              Estimates and brain teasers <ArrowRight size={16} />
            </Link>
            <Link className="link" href="/mocks?mode=video">
              Browse 100 interviews per role <ArrowRight size={16} />
            </Link>
          </div>
        </div>
        <MicArt />
      </section>
      {!available && (
        <p role="status">
          Saved history is unavailable. Video practice works without saved
          history.
        </p>
      )}
      <div className="row spread">
        <h2>Practise one thing</h2>
        <Link className="link" href="/interviews/questions?saved=1">
          <Bookmark size={15} />
          Saved questions ({stars.length})
        </Link>
      </div>
      <div className="interviewOptions">
        {options.map(([Icon, name, description, slug], i) => (
          <Link
            key={slug}
            href={"/interviews/" + slug}
            className="panel prepOption"
          >
            <div className="row spread">
              <span className={"icon c" + i}>
                <Icon size={20} />
              </span>
              <ChevronRight size={17} />
            </div>
            <h3>{name}</h3>
            <p>{description}</p>
          </Link>
        ))}
      </div>
      <div className="panel interviewNext">
        <Link className="hubRow" href={"/interviews/studio?q=" + first.id}>
          <span>
            <small>One question to try</small>
            <b>{first.prompt}</b>
          </span>
          <ArrowRight size={17} />
        </Link>
        <Link
          className="hubRow"
          href={"/interviews/studio?pack=" + packs[goal.role][0]}
        >
          <span>
            <small>Your career pack</small>
            <b>{roles[goal.role]}</b>
          </span>
          <ArrowRight size={17} />
        </Link>
      </div>
      <div className="row spread interviewFoot">
        <Link className="link" href="/interviews/reports">
          <History size={16} />
          {history.length
            ? history.length +
              " saved · " +
              minutes +
              " min · " +
              covered.size +
              "/" +
              topics.length +
              " topics"
            : "View practice history"}
        </Link>
        <Link className="link" href="/applications">
          <CalendarDays size={16} />
          {stage
            ? stage.value.company + " · " + stage.value.position
            : "Track an interview date"}
        </Link>
      </div>
    </main>
  );
}
