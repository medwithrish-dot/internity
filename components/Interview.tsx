"use client";
import type { Concept } from "@/lib/concepts";
import { technical, probeFor } from "@/lib/study";
import { Study } from "./Study";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  BriefcaseBusiness,
  Shuffle,
  Focus,
  SlidersHorizontal,
  MessageSquareText,
  ClipboardCheck,
  Clock3,
  ChevronDown,
  LogOut,
  Lightbulb,
  AudioLines,
  RotateCcw,
  Sparkles,
  Volume2,
  ChevronLeft,
} from "lucide-react";
import {
  byId,
  bank,
  choose,
  coaching,
  packs,
  rolePool,
  topics,
  type InterviewPrompt,
} from "@/lib/studio";
import { type Coaching } from "@/lib/interview";
import { roles, format } from "@/lib/types";
import { post } from "@/lib/post";
import { goalOf, type Notebook } from "@/lib/notebook";
import { useNotebook } from "@/lib/useNotebook";
import InterviewRecorder from "./InterviewRecorder";
import { reasoningInterview } from "@/lib/reasoningInterview";
import InterviewReport, { DeliveryNotes } from "./InterviewReport";
type Entry = {
  motion?: number;
  take?: number;
  spoken?: boolean;
  q: InterviewPrompt;
  answer: string;
  checks: number[];
  feedback?: Coaching;
  probe: string;
  asked?: string;
  previous?: string;
};
type Params = { q?: string; pack?: string; quick?: string; topic?: string };
const entry = (q: InterviewPrompt): Entry => ({
  q,
  answer: "",
  checks: [],
  probe: "",
});
function readQuestion(text: string) {
  const reader = window.speechSynthesis;
  const voices = reader
    ?.getVoices()
    .filter((v) => v.localService && /^en\b/i.test(v.lang));
  const voice = voices?.find((v) => /^en-GB\b/i.test(v.lang)) ?? voices?.[0];
  if (!voice) return false;
  reader.cancel();
  const line = new SpeechSynthesisUtterance(text);
  line.lang = voice.lang;
  line.voice = voice;
  reader.speak(line);
  return true;
}
export default function Interview({
  cards,
  credits,
  initial,
  params,
}: {
  credits: number;
  cards: Concept[];
  initial: Notebook;
  params: Params;
}) {
  const goal = goalOf(initial);
  const direct =
    byId(params.q ?? "") ?? technical(cards).find((x) => x.id === params.q);
  const pack = packs.findIndex((p) => p[0] === params.pack);
  const launch = direct
    ? [direct]
    : params.quick === "1"
      ? ["motivation-0", "behavioural-0", "strengths-0"].map((id) => byId(id)!)
      : [];
  const [type, select] = useState(
      params.topic === "Reasoning"
        ? "Reasoning"
        : pack >= 0
          ? "Pack"
          : (topics.find((t) => t === params.topic) ?? "Mixed"),
    ),
    [path, sector] = useState(pack >= 0 ? pack : goal.role);
  const [focusTopic, setFocusTopic] = useState(
    topics.find((t) => t === params.topic) ?? "Behavioural",
  );
  const [employer, company] = useState(""),
    [brief, context] = useState(""),
    [n, count] = useState(3),
    [seconds, time] = useState(120),
    [prep, prepare] = useState(30);
  const [list, set] = useState<Entry[]>(() => launch.map(entry)),
    [i, go] = useState(0),
    [revealed, show] = useState(false),
    [left, tick] = useState(30),
    [answering, begin] = useState(false),
    [round, restart] = useState(0);
  const [cooldown, setCooldown] = useState(0);
  useEffect(() => {
    if (!cooldown) return;
    const timer = setTimeout(
      () => setCooldown((n) => Math.max(n - 1, 0)),
      1000,
    );
    return () => clearTimeout(timer);
  }, [cooldown]);
  const [remaining, setRemaining] = useState(credits),
    [consent, agree] = useState(false),
    [busy, wait] = useState(false),
    [error, err] = useState(""),
    [saved, mark] = useState(false),
    [elapsed, total] = useState(0);
  const { save, saving, error: saveError } = useNotebook(initial);
  const startTime = useRef(0),
    reviewId = useRef(""),
    sending = useRef(false);
  const current = list[i],
    role = employer.trim() || current?.q.field || roles[path],
    amount =
      type === "Pack"
        ? rolePool(path).length
        : type === "Mixed"
          ? 8
          : bank.filter((q) => q.topic === type).length;
  const title = direct
    ? direct.topic
    : params.quick === "1"
      ? "Mixed"
      : type === "Pack"
        ? roles[path]
        : type;
  const currentId = current?.q.id;
  useEffect(() => {
    if (!currentId) return;
    if (!startTime.current) startTime.current = Date.now();
    const duration = answering ? seconds : prep;
    if (!duration || !seconds) return;
    const end = Date.now() + duration * 1000;
    const interval = setInterval(() => {
      const l = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      tick(l);
      if (!l) clearInterval(interval);
    }, 200);
    return () => clearInterval(interval);
  }, [currentId, seconds, prep, answering, round]);
  useEffect(() => {
    window.speechSynthesis?.getVoices();
    return () => window.speechSynthesis?.cancel();
  }, [currentId]);
  function move(j: number) {
    if (j === list.length && j > 0) {
      total(
        Math.min(86400, Math.round((Date.now() - startTime.current) / 1000)),
      );
      reviewId.current = crypto.randomUUID();
    }
    go(j);
    show(false);
    agree(false);
    err("");
    begin(!prep);
    tick(prep || seconds);
    restart((x) => x + 1);
  }
  function edit(patch: Partial<Entry>) {
    set((old) => old.map((x, j) => (j === i ? { ...x, ...patch } : x)));
    mark(false);
  }
  function review() {
    show(true);
    requestAnimationFrame(() =>
      document.getElementById("answer-review")?.focus(),
    );
  }
  async function coach() {
    if (sending.current || !consent) return;
    sending.current = true;
    wait(true);
    err("");
    try {
      const feedback = await post(
        {
          prompt: current.q.prompt,
          role,
          brief,
          id: crypto.randomUUID(),
          consent,
          answer: current.answer,
        },
        "/api/interview",
        (r) => {
          if (r.headers.get("x-review-reserved") === "1") {
            setRemaining((n) => Math.max(n - 1, 0));
            setCooldown(15);
          }
        },
      );
      edit({ feedback, probe: "" });
      review();
    } catch (e) {
      err((e as Error).message);
    } finally {
      wait(false);
      agree(false);
      sending.current = false;
    }
  }
  const completed = list.filter((x) => x.answer.trim() || x.spoken);
  const words = (text: string) =>
    text.trim().split(/\s+/).filter(Boolean).length;
  const summary = {
    topic: title,
    answered: completed.map((x) => x.q.id),
    skipped: list.length - completed.length,
    seconds: elapsed,
    words: completed.reduce((a, x) => a + words(x.answer), 0),
    checks: completed.reduce((a, x) => a + x.checks.length, 0),
    reviewed: completed.filter((x) => x.feedback).length,
  };
  if (!list.length) {
    const single = type !== "Mixed" && type !== "Pack";
    const size = Math.min(amount, n);
    const lengths = [
      ...new Set([1, 3, 5, 8, size].map((x) => Math.min(x, amount))),
    ].sort((a, b) => a - b);
    const duration = seconds ? Math.ceil((size * (seconds + prep)) / 60) : 0;
    const sample =
      type === "Mixed"
        ? byId("motivation-0")
        : type === "Reasoning"
          ? choose("Reasoning", 1, 41, path)[0]
          : (bank.find((q) => q.topic === type && q.field === roles[path]) ??
            bank.find((q) => q.topic === type));
    return (
      <main className="wrap workspace stack mockSetup">
        <div className="interviewIntro">
          <h1>Set up a mock interview</h1>
          <p>Type or record your answers, then try a follow-up.</p>
          {type !== "Reasoning" ? (
            <button
              className="link"
              onClick={() => {
                select("Reasoning");
                setFocusTopic("Reasoning");
              }}
            >
              Practise reasoning aloud <ArrowRight size={15} />
            </button>
          ) : (
            <p>
              Talk through estimates, probability and puzzles. State your
              assumptions and check your conclusion.
            </p>
          )}
        </div>
        <div className="panel setupSheet">
          <section>
            <h2>Choose your focus</h2>
            <div className="mockModes">
              {(
                [
                  [
                    "Mixed",
                    "Mixed interview",
                    "A range of question types",
                    Shuffle,
                  ],
                  ["Topic", "One topic", "Work on a specific skill", Focus],
                  [
                    "Pack",
                    "Career pack",
                    "Questions for your sector",
                    BriefcaseBusiness,
                  ],
                ] as const
              ).map(([key, name, desc, Icon]) => {
                const active = key === "Topic" ? single : type === key;
                return (
                  <button
                    key={key}
                    aria-pressed={active}
                    onClick={() => select(key === "Topic" ? focusTopic : key)}
                  >
                    <Icon size={19} />
                    <span>
                      <b>
                        {key === "Mixed" ? (
                          <>
                            Mixed<span> interview</span>
                          </>
                        ) : (
                          name
                        )}
                      </b>
                      <small>{desc}</small>
                    </span>
                    {active && <Check className="modeCheck" size={16} />}
                  </button>
                );
              })}
            </div>
            <div className="mockSpecific" key={type}>
              {single && (
                <label>
                  Question type
                  <select
                    value={type}
                    onChange={(e) => {
                      select(e.target.value);
                      setFocusTopic(e.target.value as typeof focusTopic);
                    }}
                  >
                    {topics.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </label>
              )}
              {(!single || type === "Technical" || type === "Reasoning") && (
                <label>
                  Career path
                  <select
                    value={path}
                    onChange={(e) => sector(+e.target.value)}
                  >
                    {roles.map((r, j) => (
                      <option value={j} key={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </label>
              )}
              <div className="mockExample" aria-live="polite">
                <b>
                  <MessageSquareText size={15} />
                  {type === "Pack" ? roles[path] : "Example question"}
                </b>
                <p>{type === "Pack" ? packs[path][1] : sample?.prompt}</p>
              </div>
            </div>
          </section>
          <section className="mockLength">
            <div>
              <h2>How many questions?</h2>
              <p aria-live="polite">
                {seconds
                  ? "About " +
                    duration +
                    (duration === 1 ? " minute" : " minutes")
                  : "Untimed"}{" "}
                ·{" "}
                {remaining
                  ? remaining + " AI reviews available"
                  : "Self-review included"}
              </p>
            </div>
            <div
              className="mockCounts"
              role="group"
              aria-label="Number of questions"
            >
              {lengths.map((x) => (
                <button
                  aria-pressed={x === size}
                  key={x}
                  onClick={() => count(x)}
                >
                  {x}
                </button>
              ))}
            </div>
          </section>
          <details className="mockExtras">
            <summary>
              <SlidersHorizontal size={16} />
              Timing &amp; job details{" "}
              <small>
                {seconds
                  ? (prep ? prep + "s prep · " : "") + seconds + "s answer"
                  : "Untimed"}
              </small>
              <ChevronDown size={16} />
            </summary>
            <div className="stack">
              <div className="fields">
                <label>
                  Prep time
                  <select
                    value={seconds ? prep : 0}
                    disabled={!seconds}
                    onChange={(e) => prepare(+e.target.value)}
                  >
                    {[0, 30, 45, 60].map((x) => (
                      <option value={x} key={x}>
                        {x ? x + " sec" : "Skip"}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  Answer time
                  <select
                    value={seconds}
                    onChange={(e) => time(+e.target.value)}
                  >
                    {[0, 60, 90, 120, 180].map((x) => (
                      <option value={x} key={x}>
                        {x ? x + " sec" : "Untimed"}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label>
                Role or employer (optional)
                <input
                  value={employer}
                  maxLength={150}
                  onChange={(e) => company(e.target.value)}
                  placeholder="e.g. Summer analyst, London"
                />
              </label>
              {remaining > 0 && (
                <label>
                  Job requirements for AI feedback (optional)
                  <textarea
                    maxLength={1000}
                    value={brief}
                    onChange={(e) => context(e.target.value)}
                    placeholder="Add key responsibilities without names or contact details."
                  />
                </label>
              )}
            </div>
          </details>
          <div className="mockLaunch">
            <small>
              Timers are optional. Recordings stay on your device and clear when
              you change questions.
            </small>
            <button
              className="btn"
              onClick={() => {
                startTime.current = Date.now();
                set(choose(type, size, Date.now(), path).map(entry));
                move(0);
                window.scrollTo(0, 0);
              }}
            >
              Start interview <ArrowRight size={17} />
            </button>
          </div>
        </div>
        <Link href="/interviews/questions" className="link singleInterview">
          Prefer to pick a question? Browse the bank <ArrowRight size={15} />
        </Link>
      </main>
    );
  }
  if (!current) {
    const todo = completed.find((x) => x.checks.length < 4);
    const notes = list
      .map((x, j) =>
        [
          j + 1 + ". " + x.q.prompt,
          x.answer || (x.spoken ? "Spoken answer" : "Skipped"),
          x.feedback?.nextStep,
          x.feedback?.followUp ||
            (x.probe && (x.asked || coaching[x.q.topic].probe)),
          x.probe,
        ]
          .filter(Boolean)
          .join("\n"),
      )
      .join("\n\n");
    return (
      <main className="wrap workspace stack rehearsalDone">
        <span className="eyebrow">
          {title} · {format(elapsed)}
        </span>
        <h1>Rehearsal complete</h1>
        {completed.length > 0 && (
          <InterviewReport
            entries={completed}
            role={role}
            brief={brief}
            remaining={remaining}
            cooldown={cooldown}
            reserve={() => {
              setRemaining((n) => Math.max(0, n - 1));
              setCooldown(15);
            }}
          />
        )}
        <div className="panel stack">
          <h3>
            {completed.length} of {list.length} answered
          </h3>
          <div className="progress">
            <div
              style={{ width: (100 * completed.length) / list.length + "%" }}
            />
          </div>
          <p>
            {summary.words} words · {summary.checks} self-checks
            {summary.reviewed > 0 && " · " + summary.reviewed + " AI reviews"}
          </p>
          {completed.length > 0 && (
            <>
              <p>
                {todo
                  ? "Try a second take. " + coaching[todo.q.topic].tip
                  : "Practise a different question next, keeping the same time limit."}
              </p>
              <div className="row">
                <button
                  className="btn"
                  disabled={saving || saved}
                  onClick={async () => {
                    if (await save("interview", reviewId.current, summary))
                      mark(true);
                  }}
                >
                  {saved ? "Summary saved" : "Save summary"}
                </button>
                <a
                  className="link"
                  download="interview-notes.txt"
                  href={
                    "data:text/plain;charset=utf-8," + encodeURIComponent(notes)
                  }
                >
                  Download answers
                </a>
                {saved && (
                  <Link className="link" href="/interviews/reports">
                    View reports
                  </Link>
                )}
              </div>
              <small>
                Save counts, elapsed time and question IDs only. Your download
                includes your typed responses.
              </small>
              {saveError && <p role="alert">{saveError}</p>}
            </>
          )}
        </div>
        {list.map((x, j) => (
          <article className="panel stack" key={x.q.id}>
            <b>
              {j + 1}. {x.q.prompt}
            </b>
            <p className="answerCopy">
              {x.answer || (x.spoken ? "Spoken answer" : "Skipped")}
            </p>
            {x.probe && (
              <div className="notice">
                <b>
                  {x.feedback?.followUp || x.asked || coaching[x.q.topic].probe}
                </b>
                <p className="answerCopy">{x.probe}</p>
              </div>
            )}
            {x.feedback && <p>{x.feedback.nextStep}</p>}
            {x.q.reference && (
              <details>
                <summary>Reference approach</summary>
                <p>{x.q.reference}</p>
              </details>
            )}
            <button
              className="link"
              onClick={() => {
                move(j);
                window.scrollTo(0, 0);
              }}
            >
              Revisit answer <RotateCcw size={16} />
            </button>
          </article>
        ))}
        <button
          className="btn alt"
          onClick={() => location.assign("/interviews/studio")}
        >
          Clear and start again
        </button>
      </main>
    );
  }
  const { q, answer, feedback, checks } = current;
  const tips = q.card
    ? {
        tip: "State assumptions, work through the reasoning and explain the result.",
        points: [
          "I defined " + q.card.title + " in plain English.",
          "I made the assumptions explicit.",
          "I explained each step or gave a concrete example.",
          "I checked the result and identified a limitation.",
        ],
        probe: probeFor(q.card, checks.length),
      }
    : q.topic === "Reasoning"
      ? {
          ...coaching.Reasoning,
          probe: reasoningInterview[Number(q.id.split("-")[1])][2],
        }
      : coaching[q.topic];
  const checkable = Boolean(answer.trim() || current.spoken);
  return (
    <main className="mockScene">
      <div className="mockDesk workspace">
        <div className="mockHeading">
          <span>
            <AudioLines size={20} />
            Mock interview
          </span>
          <span className="mockRole">{role}</span>
          <button
            disabled={busy}
            className="link"
            onClick={() => {
              if (
                !completed.length ||
                confirm("Leave and discard this rehearsal?")
              )
                location.assign("/interviews");
            }}
          >
            <LogOut size={15} /> Leave mock
          </button>
        </div>
        <div className="activeMock">
          <section className="questionStage stack">
            <div className="row spread">
              <div className="mockPosition">
                <span>
                  Question {i + 1} of {list.length}
                  {list.length > 1 && (
                    <>
                      <ChevronDown size={15} />
                      <select
                        aria-label="Jump to question"
                        disabled={busy}
                        value={i}
                        onChange={(e) => move(Number(e.target.value))}
                      >
                        {list.map((item, j) => (
                          <option key={item.q.id} value={j}>
                            {j + 1}. {item.q.topic}
                            {item.answer.trim() || item.spoken ? " ✓" : ""}
                          </option>
                        ))}
                      </select>
                    </>
                  )}
                </span>
                <span>{q.topic}</span>
              </div>
              <button
                className="row"
                onClick={() => {
                  if (!readQuestion(q.prompt))
                    err(
                      "No local English voice found. Read the prompt on screen.",
                    );
                }}
              >
                <Volume2 size={18} />
                Read aloud
              </button>
            </div>
            <h1 key={q.id}>{q.prompt}</h1>
            <div className="row spread">
              <span className="timer">
                <Clock3 size={16} />
                {seconds
                  ? (answering ? "Answer " : "Prepare ") + format(left)
                  : "Untimed"}
              </span>
              {!!seconds && (
                <button
                  className="btn"
                  onClick={() => {
                    begin(true);
                    tick(seconds);
                    restart((x) => x + 1);
                  }}
                >
                  {answering ? "Reset timer" : "Start answer timer"}
                </button>
              )}
            </div>
          </section>
          <section className="mockResponse stack">
            <div className="mockTools">
              <label htmlFor="mock-answer">Your answer</label>
              <InterviewRecorder
                key={i + "-" + current.take}
                allowTranscript={!answer}
                onTake={(spoken, transcript, motion) => {
                  set((old) =>
                    old.map((x, j) =>
                      j !== i
                        ? x
                        : {
                            ...x,
                            spoken,
                            motion,
                            ...(transcript && !x.answer
                              ? {
                                  answer: transcript,
                                  feedback: undefined,
                                  checks: [],
                                  probe: "",
                                }
                              : {}),
                          },
                    ),
                  );
                  mark(false);
                  agree(false);
                }}
              />
            </div>
            {current.previous && (
              <details>
                <summary>
                  Compare with previous take · {words(current.previous)} words
                </summary>
                <p className="answerCopy">{current.previous}</p>
              </details>
            )}
            {current.spoken && (
              <>
                <small className="good">
                  Spoken answer counted. Review any transcript before sending
                  it.
                </small>
                <DeliveryNotes entries={[current]} />
              </>
            )}
            <div className="mockEditor">
              <textarea
                id="mock-answer"
                aria-label="Answer or transcript"
                rows={5}
                maxLength={4000}
                disabled={busy}
                value={answer}
                onChange={(e) => {
                  edit({
                    answer: e.target.value,
                    feedback: undefined,
                    checks: [],
                    probe: "",
                  });
                  show(false);
                  agree(false);
                }}
                placeholder={
                  current.spoken
                    ? "Add a transcript here…"
                    : "Type your answer here…"
                }
              />
              <div className="row spread mockStats">
                <small>
                  {words(answer)} {words(answer) === 1 ? "word" : "words"} ·{" "}
                  {answer.length}/4000
                </small>
                {answer.trim() && (
                  <button
                    className="link"
                    disabled={busy}
                    onClick={() => {
                      edit({
                        take: (current.take ?? 0) + 1,
                        spoken: false,
                        motion: undefined,
                        previous: answer,
                        answer: "",
                        checks: [],
                        feedback: undefined,
                        probe: "",
                      });
                      move(i);
                    }}
                  >
                    <RotateCcw size={15} />
                    Retry answer
                  </button>
                )}
              </div>
            </div>
            <details className="mockTip" key={q.id}>
              <summary>
                <Lightbulb size={16} /> Coach’s tip <ChevronDown size={15} />
              </summary>
              <p>{tips.tip}</p>
            </details>
            <div className="mockActions row">
              {i > 0 && (
                <button
                  disabled={busy}
                  className="link"
                  onClick={() => {
                    move(i - 1);
                    window.scrollTo(0, 0);
                  }}
                >
                  <ChevronLeft size={16} />
                  Previous
                </button>
              )}
              <button
                className="btn alt"
                disabled={!checkable || busy}
                onClick={review}
              >
                Self-review
              </button>
              <button
                className="btn"
                disabled={busy}
                onClick={() => {
                  move(i + 1);
                  window.scrollTo(0, 0);
                }}
              >
                {checkable
                  ? i === list.length - 1
                    ? "Finish mock"
                    : "Next"
                  : "Skip question"}
                <ArrowRight size={16} />
              </button>
            </div>
            {remaining > 0 && (
              <details className="mockTip" key={"coach-" + q.id}>
                <summary>
                  <Sparkles size={16} />
                  {remaining} AI reviews left this month{" "}
                  <ChevronDown size={15} />
                </summary>
                <div className="stack notice">
                  <label>
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => agree(e.target.checked)}
                    />
                    Send this question, role, job context and typed answer to
                    OpenAI. No recordings. One review is reserved even if
                    processing fails. Avoid confidential details.
                  </label>
                  <button
                    className="btn"
                    disabled={
                      busy ||
                      cooldown > 0 ||
                      !consent ||
                      answer.trim().length < 20
                    }
                    onClick={coach}
                  >
                    <Sparkles size={17} />
                    {busy
                      ? "Reviewing…"
                      : cooldown
                        ? "Try again in " + cooldown + "s"
                        : "Request AI feedback · " + remaining + " left"}
                  </button>
                  <small>
                    Minimum 20 characters. Wait 15 seconds between reviews.
                  </small>
                </div>
              </details>
            )}
            {error && (
              <p role="alert" className="error">
                {error}
              </p>
            )}
          </section>
          {revealed && (
            <section
              tabIndex={-1}
              id="answer-review"
              className="mockReview stack"
            >
              <h3 className="row">
                <ClipboardCheck size={21} />
                Review your evidence
              </h3>
              {feedback && (
                <div className="notice">
                  <b>
                    AI coaching · {feedback.competency} ·{" "}
                    {feedback.rating === null
                      ? "Insufficient evidence"
                      : feedback.rating + "/5"}
                  </b>
                  <blockquote>“{feedback.quote}”</blockquote>
                  <p>{feedback.rationale}</p>
                  <p>
                    <b>Next take</b> · {feedback.nextStep}
                  </p>
                </div>
              )}
              <p>{q.reference || tips.tip}</p>
              {q.card && (
                <>
                  <small>
                    Original practice · self-review. Your ticked evidence guides
                    the follow-up.
                  </small>
                  <Study id={q.card.id} cards={cards} />
                </>
              )}
              <small>
                Tick the evidence you included, then practise the follow-up.
              </small>
              {tips.points.map((p, j) => (
                <label key={p}>
                  <input
                    type="checkbox"
                    checked={checks.includes(j)}
                    onChange={(e) =>
                      edit({
                        checks: e.target.checked
                          ? [...checks, j]
                          : checks.filter((k) => k !== j),
                      })
                    }
                  />
                  {p}
                </label>
              ))}
              <label>
                Follow-up ·{" "}
                {feedback?.followUp ||
                  (current.probe && current.asked) ||
                  tips.probe}
                <textarea
                  rows={3}
                  maxLength={1500}
                  value={current.probe}
                  onChange={(e) =>
                    edit({
                      probe: e.target.value,
                      asked:
                        feedback?.followUp ||
                        (current.probe && current.asked) ||
                        tips.probe,
                    })
                  }
                />
              </label>
            </section>
          )}
        </div>
      </div>
    </main>
  );
}
