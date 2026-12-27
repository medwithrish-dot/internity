import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  ChevronRight,
  Code2,
  Mic,
  NotebookPen,
  Target,
} from "lucide-react";
import { timeline, due, londonDate } from "@/lib/planner";
import { rows, goalOf, type Notebook } from "@/lib/notebook";
import { roles, type Session } from "@/lib/types";
import { challenges, isFreeChallenge } from "@/lib/challenges";
import { rolePool, packs } from "@/lib/studio";
export default function Plan({
  premium,
  book,
  sessions,
  weak,
}: {
  premium: boolean;
  book: Notebook;
  sessions: Session[];
  weak?: { skill: string; href: string };
}) {
  const goal = goalOf(book),
    ready = rows(book, "goal").length > 0,
    apps = timeline(book).filter((a) => a.value.phase !== "Closed");
  const answers = rows(book, "interview").flatMap((a) => a.value.answered),
    solved = new Set(rows(book, "code").map((x) => x.id)),
    question = rolePool(goal.role).find((q) => !answers.includes(q.id));
  const task = challenges.find(
      (t) => (premium || isFreeChallenge(t.id)) && !solved.has(t.id),
    ),
    resume = sessions.find((s) => !s.end && !s.game);
  const today = londonDate(),
    days = new Set([
      ...sessions.filter((s) => s.end).map((s) => londonDate(new Date(s.end!))),
      ...book.items
        .filter((i) =>
          ["code", "interview", "guide", "project"].includes(i.kind),
        )
        .map((i) => londonDate(new Date(i.updated))),
    ]);
  const week = Array.from(
    { length: 7 },
    (_, i) => new Date(Date.parse(today) - (6 - i) * 86400000),
  );
  const first = apps[0]?.value;
  const interview = {
    title: question ? "Rehearse one answer" : "Try a full role pack",
    href: question
      ? "/interviews/studio?q=" + question.id
      : "/interviews/studio?pack=" + packs[goal.role][0],
    desc: question?.prompt ?? packs[goal.role][1],
    icon: Mic,
    colour: 1,
  };
  const practice = {
    title: resume
      ? "Resume " + resume.title
      : weak
        ? "Revisit " + weak.skill
        : "Practise your target skills",
    href: resume ? "/session/" + resume.id : weak?.href || "/practice",
    desc: resume
      ? "Continue from your last saved answer."
      : "Choose a short practice set and review each explanation.",
    icon: Target,
    colour: 0,
  };
  const code = {
    title: task ? task.title : "Start a team project",
    href: task ? "/coding/python/" + task.id : "/coding/hackathons",
    desc: task
      ? task.concept + " · " + task.minutes + " min"
      : "Choose a hackathon brief and rehearse your pitch.",
    icon: Code2,
    colour: 2,
  };
  const assessment = {
    title: "Mock assessment",
    href: "/assessments",
    desc: "Set a timer and practise without hints.",
    icon: NotebookPen,
    colour: 3,
  };
  const order =
    first?.phase === "Interview"
      ? [interview, practice, code, assessment]
      : first?.phase === "Assessment"
        ? [assessment, practice, interview, code]
        : goal.role === 6
          ? [code, interview, practice, assessment]
          : [practice, interview, assessment, code];
  return (
    <>
      <section className="feature planHero">
        <div>
          <span className="kicker">
            {ready ? goal.stage + " · " + roles[goal.role] : "My dashboard"}
          </span>
          <h1>
            {ready
              ? goal.name
                ? "Welcome, " + goal.name
                : "Your next session"
              : "Make a practice plan"}
          </h1>
          <p>
            {ready
              ? "Got " + goal.minutes + " minutes? " + order[0].desc
              : "Choose your target sector and how much time you have between lectures."}
          </p>
          <div className="row">
            <Link className="btn" href={ready ? order[0].href : "/onboarding"}>
              {ready ? order[0].title : "Set my goals"}
              <ArrowRight size={17} />
            </Link>
            <Link
              href={ready ? "/onboarding" : "/applications"}
              className="ghost"
            >
              {ready ? "Edit goals" : "Track applications"}
            </Link>
          </div>
        </div>
        <div className="weekPanel">
          <b>Last seven days</b>
          <div className="weekChart">
            {week.map((day) => {
              const date = day.toISOString().slice(0, 10),
                active = days.has(date);
              return (
                <div
                  key={date}
                  aria-label={date + (active ? ", active" : ", no activity")}
                >
                  <span>
                    {day.toLocaleDateString("en-GB", {
                      weekday: "short",
                      timeZone: "UTC",
                    })}
                  </span>
                  <b data-active={active}>{day.getUTCDate()}</b>
                </div>
              );
            })}
          </div>
          <small>Completed sessions and saved practice</small>
        </div>
      </section>
      <div className="studioGrid">
        <section className="panel">
          <div className="row spread">
            <h2>
              {ready ? goal.minutes + " minute plan" : "Suggested practice"}
            </h2>
            <Link href="/onboarding" className="link">
              Customise
            </Link>
          </div>
          {order
            .slice(
              0,
              goal.minutes === 10
                ? 1
                : goal.minutes === 15
                  ? 2
                  : goal.minutes === 30
                    ? 3
                    : 4,
            )
            .map(({ title, href, desc, icon: Icon, colour }) => (
              <Link key={href} href={href} className="hubRow drillRow">
                <i className={"icon c" + colour}>
                  <Icon size={21} />
                </i>
                <span>
                  <b>{title}</b>
                  <small>{desc}</small>
                </span>
                <ChevronRight size={18} />
              </Link>
            ))}
        </section>
        <section className="panel">
          <div className="row spread">
            <h2>Applications</h2>
            <Link className="link" href="/applications">
              Open tracker
            </Link>
          </div>
          {apps.length ? (
            apps.slice(0, 3).map(({ value: a, id }) => (
              <Link className="hubRow drillRow" key={id} href="/applications">
                <CalendarDays size={18} />
                <span>
                  <b>
                    {a.company} · {a.phase}
                  </b>
                  <small>
                    {due(a.date, today)} · {a.next || a.position}
                  </small>
                </span>
                <ChevronRight size={17} />
              </Link>
            ))
          ) : (
            <div className="stack emptyTrack">
              <p>
                Save roles and keep upcoming interviews and deadlines in view.
              </p>
              <Link className="btn alt" href="/applications">
                Add your first application
              </Link>
            </div>
          )}
        </section>
      </div>
      <div className="cards">
        <Link href="/interviews/reports" className="panel tile row spread">
          <span>
            <b>Interview reports</b>
            <small>{answers.length} answers in saved sessions</small>
          </span>
          <Mic />
        </Link>
        <Link href="/coding" className="panel tile row spread">
          <span>
            <b>Code lab</b>
            <small>
              {solved.size} of {challenges.length} challenges complete
            </small>
          </span>
          <Code2 />
        </Link>
      </div>
    </>
  );
}
