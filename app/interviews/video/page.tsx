"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Library, PenLine, Shuffle, X } from "lucide-react";
import { bank, coaching, topics, type Topic } from "@/lib/studio";
import VideoAnswer from "@/components/VideoAnswer";
import s from "@/components/videoAnswer.module.css";

const modes = [
  ["Choose a question", Library],
  ["Random question", Shuffle],
  ["Write your own", PenLine],
] as const;

export default function VideoPractice() {
  const [mode, select] = useState(0);
  const [topic, choose] = useState<Topic>("Behavioural");
  const [seconds, duration] = useState(120);
  const [question, pick] = useState(0);
  const [custom, edit] = useState("");
  const [subject, label] = useState("");
  const [running, play] = useState(false);
  const pool = bank.filter((q) => q.topic === topic);
  const manual = mode === 2;
  const item = pool[question] ?? pool[0];
  const prompt = {
    kind: topic,
    topic: manual ? subject.trim() : item.field,
    prompt: manual ? custom.trim() : item.prompt,
    followUp: manual ? "" : coaching[topic].probe,
    criteria: coaching[topic].points,
  };
  const finish = () => {
    play(false);
    window.scrollTo({ top: 0 });
  };
  function start() {
    if (mode === 1) pick(Math.floor(Math.random() * pool.length));
    play(true);
  }
  return (
    <main className={s.page}>
      <section className={s.panel}>
        {running ? (
          <>
            <div className={s.line}>
              <b>Video interview</b>
              <button type="button" className="link" onClick={finish}>
                Exit <X size={16} />
              </button>
            </div>
            <VideoAnswer
              prompt={prompt}
              reference={manual ? undefined : item.reference}
              seconds={seconds}
              complete={finish}
            />
          </>
        ) : (
          <>
            <header>
              <div className={s.subject}>Interview practice · Two takes</div>
              <h1>Video interview</h1>
              <p>
                Prepare for 30 seconds, answer once, then replay and try the
                same question again. Compare your transcripts and see what
                improved.
              </p>
            </header>
            <div className={s.modes}>
              {modes.map(([name, Icon], i) => (
                <button
                  type="button"
                  key={name}
                  aria-pressed={mode === i}
                  onClick={() => select(i)}
                >
                  <Icon size={17} aria-hidden />
                  {name}
                </button>
              ))}
            </div>
            <div className={s.setup}>
              <label>
                Question type
                <select
                  value={topic}
                  onChange={(e) => {
                    choose(e.target.value as Topic);
                    pick(0);
                  }}
                >
                  {topics.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </label>
              <label>
                Answer time
                <select
                  value={seconds}
                  onChange={(e) => duration(Number(e.target.value))}
                >
                  {[60, 90, 120, 180].map((n) => (
                    <option key={n} value={n}>
                      {n} seconds
                    </option>
                  ))}
                </select>
              </label>
              {manual ? (
                <>
                  <label>
                    Subject (optional)
                    <input
                      placeholder="e.g. Leading a team"
                      maxLength={80}
                      value={subject}
                      onChange={(e) => label(e.target.value)}
                    />
                  </label>
                  <label>
                    Your question
                    <textarea
                      rows={3}
                      placeholder="Enter your interview question"
                      maxLength={600}
                      value={custom}
                      onChange={(e) => edit(e.target.value)}
                    />
                  </label>
                </>
              ) : mode === 0 ? (
                <label>
                  Question
                  <select
                    aria-label="Question"
                    value={question}
                    onChange={(e) => pick(Number(e.target.value))}
                  >
                    {pool.map((q, i) => (
                      <option key={q.id} value={i}>
                        {q.prompt}
                      </option>
                    ))}
                  </select>
                </label>
              ) : null}
            </div>
            {!manual && (
              <div className={s.callout}>
                <b>
                  {mode === 1
                    ? "One of " +
                      pool.length +
                      " questions will appear when you start"
                    : item.prompt}
                </b>
                <p>{coaching[topic].tip}</p>
              </div>
            )}
            <p>
              Your camera and microphone start only when you choose to record.
              Video, text and notes clear when you leave the question. Optional
              live transcription can send audio to your browser’s speech
              provider. You can also type without granting device access.
            </p>
            <div className={s.line}>
              <Link href="/mocks?mode=video" className="link">
                Try a five-question mock
              </Link>
              <button
                type="button"
                className="btn"
                disabled={!prompt.prompt}
                onClick={start}
              >
                Start practice <ArrowRight size={16} aria-hidden />
              </button>
            </div>
          </>
        )}
      </section>
    </main>
  );
}
