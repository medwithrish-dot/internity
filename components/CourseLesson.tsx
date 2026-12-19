"use client";
import { useCallback, useEffect, useState, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ClipboardCheck,
  Code2,
  Lightbulb,
  LockKeyhole,
  Play,
  RotateCcw,
  Timer,
} from "lucide-react";
import type { Lesson } from "@/lib/course";
import type { CourseResult } from "@/lib/courseProgress";
import type { CourseProgress } from "@/lib/notebook";
import type { TestOutput } from "@/lib/runCode";
import { post } from "@/lib/post";
import { format } from "@/lib/types";
import { useCodeRunner } from "@/lib/useCodeRunner";

const Editor = dynamic(() => import("./CodeEditor"), {
  ssr: false,
  loading: () => <div className="codeMirror">Loading editor…</div>,
});
const stages = ["Notes", "Practice", "Mock test"];
type Report = NonNullable<CourseResult["report"]>;
type Props = {
  lesson: Lesson;
  initial: CourseProgress;
  number: number;
  total: number;
  next: { slug: string; title: string; locked: boolean } | null;
};

function Stopwatch({ started }: { started: number }) {
  const [origin] = useState(() => started || Date.now());
  const [elapsed, setElapsed] = useState(0);
  useEffect(() => {
    const update = () => setElapsed(Math.floor((Date.now() - origin) / 1000));
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [origin]);
  return (
    <small className="row">
      <Timer size={16} /> {format(elapsed)} elapsed · No time limit
    </small>
  );
}

function Example({ task }: { task: Lesson["mock"] }) {
  const example = task.tests[0];
  return (
    <pre className="courseCode">
      {"solve(" +
        example.args.map((x) => JSON.stringify(x)).join(", ") +
        ")\n// Returns " +
        JSON.stringify(example.expected)}
    </pre>
  );
}

function Results({
  task,
  tests,
}: {
  task: Lesson["mock"];
  tests: TestOutput[];
}) {
  const passed = tests.filter((t) => t.passed).length;
  return (
    <div className="courseTests">
      <b role="status">
        {passed} / {tests.length} tests passed
      </b>
      {tests.map((t, i) => (
        <details
          key={i}
          open={!t.passed && tests.findIndex((r) => !r.passed) === i}
        >
          <summary>
            Test {i + 1} · {t.passed ? "Passed" : "Check your answer"}
          </summary>
          <pre>
            {"solve(" +
              task.tests[i].args.map((x) => JSON.stringify(x)).join(", ") +
              ")\nExpected " +
              JSON.stringify(task.tests[i].expected) +
              "\n" +
              (t.error || "Received " + t.actual) +
              (t.logs.length ? "\n" + t.logs.join("\n") : "")}
          </pre>
        </details>
      ))}
    </div>
  );
}

export default function CourseLesson({
  lesson,
  initial,
  number,
  total,
  next,
}: Props) {
  const router = useRouter();
  const [progress, setProgress] = useState(initial);
  const [stage, setStage] = useState(initial.step === 3 ? 0 : initial.step);
  const [answers, choose] = useState<number[]>(() =>
    lesson.questions.map(() => -1),
  );
  const [tests, show] = useState<TestOutput[]>([]);
  const [report, setReport] = useState<
    (Report & { tests: TestOutput[] }) | null
  >(null);
  const [start, setStart] = useState(0);
  const [saving, setSaving] = useState(false);
  const [message, notice] = useState("");
  const [version, reset] = useState(0);
  const [practice, writePractice] = useState(lesson.practice.starter);
  const [mock, writeMock] = useState(lesson.mock.starter);
  const { runCode, running, cancel } = useCodeRunner();
  const busy = running || saving;
  const practiceMode = stage === 1;
  const task = practiceMode ? lesson.practice : lesson.mock;
  const code = practiceMode ? practice : mock;
  const top = useRef<HTMLHeadingElement>(null);
  const passed =
    tests.length === task.tests.length && tests.every((x) => x.passed);
  const unanswered = answers.filter((a) => a < 0).length;
  const change = useCallback(
    (s: string) => {
      cancel();
      if (stage === 1) writePractice(s);
      else writeMock(s);
      show([]);
      notice("");
    },
    [cancel, stage],
  );
  function go(to: number) {
    cancel();
    show([]);
    notice("");
    setStage(to);
    if (to === 2 && !start) setStart(Date.now());
    top.current?.focus({ preventScroll: true });
    top.current?.scrollIntoView({ block: "start" });
  }
  async function save(
    action: "notes" | "practice" | "submit",
    codePassed?: boolean,
    results: TestOutput[] = [],
  ) {
    setSaving(true);
    notice("");
    try {
      const result: CourseResult = await post(
        {
          slug: lesson.slug,
          action,
          answers: action === "submit" ? answers : undefined,
          codePassed,
        },
        "/api/course",
      );
      setProgress(result.progress);
      if (result.report) {
        setReport({ ...result.report, tests: results });
        top.current?.focus({ preventScroll: true });
        top.current?.scrollIntoView({ block: "start" });
      } else if (action === "notes") go(1);
      router.refresh();
    } catch (error) {
      notice((error as Error).message);
    } finally {
      setSaving(false);
    }
  }
  function run() {
    notice("");
    show([]);
    runCode(
      code,
      task.tests,
      (results) => {
        show(results);
        const ok =
          results.length === task.tests.length &&
          results.every((x) => x.passed);
        if (practiceMode) {
          if (ok && progress.step < 2) void save("practice", true);
        } else void save("submit", ok, results);
      },
      notice,
    );
  }
  function retry() {
    setReport(null);
    choose(lesson.questions.map(() => -1));
    setStart(Date.now());
    go(2);
  }
  const moveToPractice = () =>
    progress.step >= 1 ? go(1) : void save("notes");
  return (
    <main className="wrap workspace coursePage stack">
      <div className="row spread">
        <Link href="/coding/course" className="link">
          <ArrowLeft size={16} /> All sections
        </Link>
        <small>
          Section {number} of {total} · {lesson.minutes} min
          {progress.best !== null ? " · Best " + progress.best + "/4" : ""}
          {progress.step === 3 ? " · Passed" : ""}
        </small>
      </div>
      <h1 ref={top} tabIndex={-1}>
        {lesson.title}
      </h1>
      <div className="courseTabs panel" role="group" aria-label="Section steps">
        {stages.map((label, i) => {
          const Icon =
            progress.step > i
              ? Check
              : i === 0
                ? BookOpen
                : i === 1
                  ? Code2
                  : i > progress.step
                    ? LockKeyhole
                    : ClipboardCheck;
          return (
            <button
              key={label}
              disabled={busy || (i === 2 && progress.step < 2)}
              aria-current={stage === i ? "step" : undefined}
              onClick={() => (i === 1 ? moveToPractice() : go(i))}
            >
              <Icon size={17} />
              {label}
            </button>
          );
        })}
      </div>
      {message && (
        <p className="error" role="alert">
          {message}
        </p>
      )}
      <div className="courseBody" key={stage + "-" + !!report}>
        {stage === 0 ? (
          <div className="courseColumns">
            <article className="panel stack courseNotes">
              <span className="eyebrow">
                Notes · {lesson.notes.length} key ideas
              </span>
              {lesson.notes.map(([title, text], i) => (
                <div key={title}>
                  <h2>
                    {i + 1}. {title}
                  </h2>
                  <p>{text}</p>
                </div>
              ))}
            </article>
            <aside className="panel stack courseNotes">
              <span className="eyebrow">Worked example</span>
              <pre className="courseCode">{lesson.example}</pre>
              <p>{lesson.trace}</p>
              <div className="courseTip">
                <b className="row">
                  <Lightbulb size={18} /> Watch out
                </b>
                <p>{lesson.pitfall}</p>
              </div>
            </aside>
            <div className="courseContinue">
              <button className="btn" disabled={busy} onClick={moveToPractice}>
                Continue to practice <ArrowRight size={17} />
              </button>
            </div>
          </div>
        ) : stage === 2 && report ? (
          <div className="courseColumns">
            <section className="panel stack courseReview">
              <span className="eyebrow">Mock test · Review</span>
              <h2>
                {report.score} / 4 ·{" "}
                {report.passed ? "Section passed" : "Try again"}
              </h2>
              <p>
                {report.passed
                  ? next
                    ? next.locked
                      ? "You’ve finished the free taster. Premium opens the remaining sections."
                      : "Next up · " + next.title
                    : "You’ve passed every section. Try a team project next."
                  : "You need three marks, including a working solution. Review the explanations and try again."}
              </p>
              <div className="row">
                {report.passed && (
                  <Link
                    className="btn"
                    href={
                      !next
                        ? "/coding/hackathons"
                        : next.locked
                          ? "/pricing#premium"
                          : "/coding/course/" + next.slug
                    }
                  >
                    {!next
                      ? "Browse projects"
                      : next.locked
                        ? "See Premium"
                        : "Next section"}{" "}
                    <ArrowRight size={16} />
                  </Link>
                )}
                <button
                  className={report.passed ? "btn alt" : "btn"}
                  onClick={retry}
                >
                  <RotateCcw size={16} /> Retake mock
                </button>
              </div>
              {report.feedback.map((r, i) => (
                <div key={i}>
                  <b>
                    {i + 1}. {lesson.questions[i].prompt}
                  </b>
                  <p>
                    {r.correct
                      ? "Correct"
                      : "Your answer was " +
                        lesson.questions[i].options[answers[i]]}{" "}
                    · <strong>{lesson.questions[i].options[r.answer]}</strong>
                  </p>
                  <p>{r.why}</p>
                </div>
              ))}
            </section>
            <aside className="panel stack">
              <h2>4. {task.title}</h2>
              <p>{report.hint}</p>
              <Results tests={report.tests} task={task} />
              <details>
                <summary>Your code</summary>
                <pre className="courseCode">{mock}</pre>
              </details>
              <details>
                <summary>Worked solution</summary>
                <pre className="courseCode">{report.solution}</pre>
              </details>
            </aside>
          </div>
        ) : (
          <div className="courseColumns exercises">
            {practiceMode ? (
              <article className="panel stack courseNotes">
                <span className="eyebrow">Practice</span>
                <h2>{task.title}</h2>
                <p>{task.brief}</p>
                <Example task={task} />
                <p>
                  Write your answer inside the function. Pass all{" "}
                  {task.tests.length} tests to open the mock.
                </p>
                <details>
                  <summary>Show a hint</summary>
                  <p>{lesson.practice.hint}</p>
                </details>
                <details>
                  <summary>Worked solution</summary>
                  <pre className="courseCode">{lesson.practice.solution}</pre>
                </details>
              </article>
            ) : (
              <article className="panel stack">
                <div className="row spread">
                  <span className="eyebrow">Mock test</span>
                  <Stopwatch started={start} />
                </div>
                <p>
                  Each question is worth one mark. Score 3 out of 4, including
                  the coding task, to pass.
                </p>
                {lesson.questions.map((q, i) => (
                  <fieldset
                    key={q.prompt}
                    disabled={busy}
                    className="courseQuestion"
                  >
                    <legend>
                      {i + 1}. {q.prompt}
                    </legend>
                    {q.options.map((answer, j) => (
                      <label key={j}>
                        <input
                          type="radio"
                          name={"q" + i}
                          checked={answers[i] === j}
                          onChange={() =>
                            choose((a) => a.map((x, k) => (k === i ? j : x)))
                          }
                        />
                        {answer}
                      </label>
                    ))}
                  </fieldset>
                ))}
              </article>
            )}
            <section className="panel stack courseEditor">
              {practiceMode ? (
                <div className="row spread">
                  <b>practice.js</b>
                  <button
                    className="link"
                    disabled={busy}
                    onClick={() => {
                      change(task.starter);
                      reset((v) => v + 1);
                    }}
                  >
                    <RotateCcw size={15} /> Reset code
                  </button>
                </div>
              ) : (
                <>
                  <h2>4. {task.title}</h2>
                  <p>{task.brief}</p>
                  <Example task={task} />
                </>
              )}
              <div inert={saving}>
                <AnswerEditor key={version} initial={code} change={change} />
              </div>
              <div className="row spread">
                <small>
                  {!practiceMode && unanswered
                    ? unanswered + " more to answer"
                    : "Your code runs in this browser."}
                </small>
                <button
                  className="btn"
                  data-run
                  disabled={busy || (!practiceMode && unanswered > 0)}
                  onClick={run}
                >
                  <Play size={15} />
                  {running
                    ? "Running…"
                    : saving
                      ? "Saving…"
                      : practiceMode
                        ? "Run tests"
                        : "Submit mock"}
                </button>
              </div>
              {practiceMode && tests.length > 0 && (
                <Results task={task} tests={tests} />
              )}
              {practiceMode && progress.step >= 2 && (
                <div className="courseTip row spread">
                  <b>
                    {passed ? "Practice passed" : "Practice previously passed"}
                  </b>
                  <button className="btn" disabled={busy} onClick={() => go(2)}>
                    Start mock test <ArrowRight size={16} />
                  </button>
                </div>
              )}
            </section>
          </div>
        )}
      </div>
    </main>
  );
}

// CodeMirror owns edits while mounted. Restore the in-tab draft when switching steps.
function AnswerEditor({
  initial,
  change,
}: {
  initial: string;
  change: (s: string) => void;
}) {
  const [seed] = useState(initial);
  return <Editor initial={seed} change={change} />;
}
