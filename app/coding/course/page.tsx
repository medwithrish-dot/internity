import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
  Check,
  BookOpen,
  Code2,
  ClipboardCheck,
  Trophy,
} from "lucide-react";
import { course, canStudy, taster } from "@/lib/course";
import { nextSection, progressOf } from "@/lib/courseProgress";
import { notebook, storageReady, viewer } from "@/lib/store";

export default async function Page() {
  const user = storageReady
    ? await viewer()
    : { owner: "", premium: false, user: null };
  const book = storageReady
    ? await notebook(user.owner)
    : { rev: 0, items: [] };
  const next = nextSection(book);
  const finished = course.filter(
    (s) => progressOf(book, s.slug).step === 3,
  ).length;
  const upgrade = next && !canStudy(next, user.premium);
  const steps = ["Notes", "Practice", "Mock test", "Passed"];
  return (
    <main className="wrap workspace coursePage stack">
      <div className="courseIntro">
        <div>
          <div className="eyebrow">Code lab · Guided course</div>
          <h1>Python for interviews</h1>
          <p>
            Go from writing your first function to ranking internship matches.
            Read all eight lessons and worked examples for free. The first
            practice task and mock test are free too.
          </p>
        </div>
        <div className="courseKey">
          <span>
            <BookOpen />
            Notes
          </span>
          <ChevronRight />
          <span>
            <Code2 />
            Practice
          </span>
          <ChevronRight />
          <span>
            <ClipboardCheck />
            Mock test
          </span>
        </div>
      </div>
      <div className="courseGrid">
        <aside className="courseSide">
          <div className="courseBanner">
            <div className="row spread">
              <b>Your progress</b>
              <Trophy size={19} />
            </div>
            <div className="courseSegments">
              {course.map((s) => (
                <i
                  key={s.slug}
                  className={progressOf(book, s.slug).step === 3 ? "lit" : ""}
                />
              ))}
            </div>
            <p>
              {finished} of {course.length} sections passed
            </p>
            <h2>
              {next
                ? upgrade
                  ? "Free mock passed"
                  : next.title
                : "Course complete"}
            </h2>
            <p>
              {upgrade
                ? "Read " +
                  next.title +
                  " next. Premium adds the remaining seven practice tasks and mock tests."
                : next
                  ? progressOf(book, next.slug).step
                    ? "Pick up at " +
                      steps[progressOf(book, next.slug).step].toLowerCase() +
                      "."
                    : user.premium
                      ? "All sections are available."
                      : "Your first section is free, including the mock test."
                  : "Put your new skills to work in a hackathon project."}
            </p>
            <Link
              className="btn"
              href={
                !next ? "/coding/hackathons" : "/coding/course/" + next.slug
              }
            >
              {!next
                ? "Browse projects"
                : upgrade
                  ? "Read next lesson"
                  : progressOf(book, next.slug).step
                    ? "Resume section"
                    : user.premium
                      ? "Start section"
                      : "Start free taster"}{" "}
              <ArrowRight size={16} />
            </Link>
          </div>
          <div className="courseAsideText">
            <h3>How to pass</h3>
            <p>
              Complete the practice exercise, then score at least 3 out of 4 in
              the mock, including the coding task. Retake it as often as you
              like.
            </p>
            {!storageReady ? (
              <p>
                You can complete the free mock now. Progress lasts until you
                leave or refresh the lesson.
              </p>
            ) : (
              !user.user && (
                <p>
                  Guest progress stays in this browser for 30 days.{" "}
                  <Link className="link" href="/signup">
                    Create an account
                  </Link>{" "}
                  to start a separate synced record.
                </p>
              )
            )}
          </div>
        </aside>
        <section className="courseList panel" aria-label="Course sections">
          {course.map((s, i) => {
            const locked = !canStudy(s, user.premium),
              { step, best } = progressOf(book, s.slug);
            return (
              <Link
                key={s.slug}
                className={"courseLine" + (step === 3 ? " passed" : "")}
                href={"/coding/course/" + s.slug}
              >
                <span className="courseNumber">
                  {step === 3 ? (
                    <Check size={18} />
                  ) : (
                    String(i + 1).padStart(2, "0")
                  )}
                </span>
                <div>
                  <h2>{s.title}</h2>
                  <p>{s.goal}</p>
                  <small>
                    {s.minutes} min
                    {best !== null ? " · Best " + best + "/4" : ""}
                    {!locked && step > 0 ? " · " + steps[step] : ""}
                  </small>
                </div>
                <span className="courseTag">
                  {locked ? (
                    <>
                      <BookOpen size={13} /> Free notes
                    </>
                  ) : step === 3 ? (
                    "Review"
                  ) : step ? (
                    "Resume"
                  ) : s === taster ? (
                    "Free taster"
                  ) : (
                    "Start"
                  )}
                </span>
                <ChevronRight size={17} />
              </Link>
            );
          })}
        </section>
      </div>
    </main>
  );
}
