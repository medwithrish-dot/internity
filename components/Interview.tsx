"use client";
import { useEffect, useRef, useState } from "react";
import {
  caseNotes,
  questions,
  references,
  type Coaching,
} from "@/lib/interview";
import { shuffle, roles, format } from "@/lib/types";
import { post } from "@/lib/post";
function Recorder() {
  const ref = useRef<MediaRecorder | null>(null),
    url = useRef(""),
    mounted = useRef(false);
  const [source, setSource] = useState("");
  const [mode, state] = useState("idle"),
    [error, err] = useState("");
  function discard() {
    if (ref.current?.state === "recording") {
      ref.current.onstop = null;
      ref.current.stop();
    }
    ref.current?.stream.getTracks().forEach((t) => t.stop());
    if (url.current) URL.revokeObjectURL(url.current);
    url.current = "";
  }
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      discard();
    };
  }, []);
  async function start(video: boolean) {
    state("asking");
    err("");
    let stream: MediaStream | undefined;
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        video,
        audio: true,
      });
      if (!mounted.current) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }
      const r = new MediaRecorder(stream),
        chunks: Blob[] = [];
      ref.current = r;
      r.ondataavailable = (e) => chunks.push(e.data);
      r.onstop = () => {
        r.stream.getTracks().forEach((t) => t.stop());
        if (!mounted.current) return;
        url.current = URL.createObjectURL(
          new Blob(chunks, { type: r.mimeType }),
        );
        setSource(url.current);
        state("review");
      };
      r.start();
      state("recording");
      setTimeout(() => {
        if (r.state === "recording") r.stop();
      }, 180000);
    } catch {
      stream?.getTracks().forEach((t) => t.stop());
      err("Recording unavailable. Type your answer below.");
      state("idle");
    }
  }
  return (
    <div className="stack">
      <small>
        Optional recording stays on this device. It stops after three minutes
        and is discarded when you change questions or leave. Type your own
        transcript below.
      </small>
      <div className="row">
        {mode === "idle" ? (
          <>
            <button className="btn alt" onClick={() => start(false)}>
              Record audio
            </button>
            <button className="btn alt" onClick={() => start(true)}>
              Record video
            </button>
          </>
        ) : mode === "recording" ? (
          <button className="btn" onClick={() => ref.current?.stop()}>
            Stop recording
          </button>
        ) : mode === "review" ? (
          <>
            <video
              playsInline
              controls
              src={source}
              style={{ maxHeight: 260, width: "100%" }}
            />
            <button
              className="link"
              onClick={() => {
                discard();
                state("idle");
              }}
            >
              Delete recording
            </button>
          </>
        ) : (
          "Waiting for permission…"
        )}
        {error}
      </div>
    </div>
  );
}
type Entry = { prompt: string; answer: string; feedback?: Coaching };
export default function Interview({ credits }: { credits: number }) {
  const [type, select] = useState("Mixed"),
    [role, setRole] = useState(roles[0]),
    [n, count] = useState(3),
    [list, set] = useState<Entry[]>([]),
    [i, go] = useState(0),
    [seconds, time] = useState(120),
    [deadline, until] = useState(0),
    [left, tick] = useState(0),
    [remaining, setRemaining] = useState(credits),
    [consent, agree] = useState(false),
    [busy, wait] = useState(false),
    [error, err] = useState(""),
    [review, show] = useState(false);
  const pool =
    type === "Mixed"
      ? Object.values(questions).flat()
      : questions[type as keyof typeof questions];
  function pack() {
    const seed = Date.now();
    if (type !== "Mixed") return shuffle(pool, seed).slice(0, n);
    const mixed = Object.values(questions).map(
      (group) => shuffle(group, seed)[0],
    );
    return Array.from(
      new Set([...shuffle(mixed, seed), ...shuffle(pool, seed)]),
    ).slice(0, n);
  }
  const current = list[i];
  useEffect(() => {
    if (!deadline) return;
    const id = setInterval(
      () => tick(Math.max(0, Math.ceil((deadline - Date.now()) / 1000))),
      250,
    );
    return () => clearInterval(id);
  }, [deadline]);
  function startTimer(s: number) {
    tick(s);
    until(s ? Date.now() + 1000 * s : 0);
  }
  function move(j: number) {
    go(j);
    agree(false);
    err("");
    show(false);
    startTimer(seconds && 30);
  }
  function update(e: Entry) {
    set(list.map((x, j) => (i === j ? e : x)));
  }
  async function coach() {
    wait(true);
    err("");
    setRemaining(remaining - 1);
    try {
      const feedback = await post(
        {
          prompt: current.prompt,
          answer: current.answer,
          role,
          id: crypto.randomUUID(),
          consent,
        },
        "/api/interview",
      );
      update({ ...current, feedback });
    } catch (e) {
      err((e as Error).message);
    } finally {
      wait(false);
      agree(false);
    }
  }
  const tech = references[questions.Technical.indexOf(current?.prompt)],
    note = caseNotes[questions.Case.indexOf(current?.prompt)];
  return (
    <main className="page narrow stack">
      <span className="eyebrow">Interview studio</span>
      {!list.length ? (
        <>
          <h1>Mock interviews</h1>
          <p>
            Rehearse out loud or type your answer. Use an example from uni,
            volunteering or paid work. Your responses stay in this tab unless
            you request AI coaching.
          </p>
          <section className="panel stack">
            <label>
              Target role or employer
              <input
                maxLength={150}
                value={role}
                onChange={(e) => setRole(e.target.value)}
              />
            </label>
            <label>
              Interview type
              <select value={type} onChange={(e) => select(e.target.value)}>
                {["Mixed", ...Object.keys(questions)].map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </label>
            <div className="fields">
              <label>
                Questions
                <select
                  value={Math.min(n, pool.length)}
                  onChange={(e) => count(+e.target.value)}
                >
                  {[3, 5, 8]
                    .filter((x) => x <= pool.length)
                    .map((x) => (
                      <option key={x}>{x}</option>
                    ))}
                </select>
              </label>
              <label>
                Answer timer
                <select value={seconds} onChange={(e) => time(+e.target.value)}>
                  {[0, 90, 120, 180].map((s) => (
                    <option value={s} key={s}>
                      {s ? s + " seconds" : "Untimed"}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <p>
              {seconds
                ? "30 seconds to prepare. Start the answer timer when ready. Timers are advisory. "
                : ""}
              {remaining
                ? remaining + " AI reviews left this month."
                : "Self-review mode. AI coaching is unavailable for this session."}
            </p>
            <button
              className="btn"
              onClick={() => {
                set(pack().map((prompt) => ({ prompt, answer: "" })));
                move(0);
              }}
            >
              Start interview
            </button>
          </section>
        </>
      ) : current ? (
        <>
          <div className="row spread">
            <b>
              {role} · {i + 1} / {list.length}
            </b>
            {!!seconds && <span className="timer">{format(left)}</span>}
          </div>
          <section className="panel stack">
            <h2>{current.prompt}</h2>
            {!!seconds && (
              <button className="link" onClick={() => startTimer(seconds)}>
                Start {seconds}s answer timer
              </button>
            )}
            <Recorder key={i} />
            <label>
              Your answer
              <textarea
                rows={6}
                maxLength={4000}
                disabled={busy}
                value={current.answer}
                onChange={(e) => {
                  update({ prompt: current.prompt, answer: e.target.value });
                  show(false);
                  agree(false);
                }}
                placeholder="Leave out personal or confidential information."
              />
            </label>
            <div className="row spread">
              <button
                className="btn alt"
                disabled={!current.answer.trim()}
                onClick={() => show(true)}
              >
                Self-review
              </button>
              <button
                className="btn"
                disabled={busy}
                onClick={() => move(i + 1)}
              >
                {current.answer.trim() ? "Next" : "Skip question"}
              </button>
            </div>
            {review && (
              <div className="notice">
                <b>
                  {tech || note ? "Reference approach" : "Review your evidence"}
                </b>
                <p>
                  {tech ||
                    note ||
                    "Can a listener tell what you personally did and why? Add an outcome you can support and one thing you would change. For motivation, connect one specific feature of the role to something you enjoyed doing."}
                </p>
              </div>
            )}
            {remaining > 0 && (
              <>
                <label>
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => agree(e.target.checked)}
                  />
                  Send my role, question and typed answer to OpenAI for
                  coaching. Uses one monthly request, even if processing fails.
                  No recordings sent.
                </label>
                <button
                  className="btn alt"
                  disabled={
                    !consent || busy || current.answer.trim().length < 20
                  }
                  onClick={coach}
                >
                  Request AI feedback · {remaining} left
                </button>
              </>
            )}
            {busy && "Reviewing…"}
            {error && <p role="alert">{error}</p>}
            {current.feedback && (
              <div className="notice">
                <b>
                  AI coaching · {current.feedback.competency} ·{" "}
                  {current.feedback.rating ?? "Insufficient evidence"}
                </b>
                <blockquote>“{current.feedback.quote}”</blockquote>
                <p>{current.feedback.rationale}</p>
                <p>{current.feedback.nextStep}</p>
                <p>{current.feedback.followUp}</p>
              </div>
            )}
          </section>
          <button className="link" onClick={() => set([])} disabled={busy}>
            End and clear rehearsal
          </button>
        </>
      ) : (
        <>
          <h1>Rehearsal complete</h1>
          <p>
            {list.filter((x) => x.answer.trim()).length} of {list.length}{" "}
            answered. Select an answer to try it again.
          </p>
          {list.map((q, j) => (
            <button key={j} className="panel tile" onClick={() => move(j)}>
              <b>{q.prompt}</b>
              <p>{q.answer || "Skipped"}</p>
              {q.feedback?.nextStep}
            </button>
          ))}
          <button className="btn" onClick={() => set([])}>
            Clear and start again
          </button>
        </>
      )}
    </main>
  );
}
