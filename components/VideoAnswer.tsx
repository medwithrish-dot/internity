"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, Clock3, Video, RotateCcw, MicOff } from "lucide-react";
import type { MockPrompt } from "@/lib/mockInterviews";
import { changedFigures, reviewTranscript } from "./interviewFeedback";
import { useVideoTake } from "./useVideoTake";
import s from "./videoAnswer.module.css";

type Take = { text: string; clip: string; note: string };
type Phase = "prep" | "answer" | "review";
type Props = {
  prompt: MockPrompt;
  index?: number;
  single?: boolean;
  finishing?: boolean;
  complete: (checks: boolean[]) => void;
  seconds?: number;
  reference?: string;
  employerFeedback?: React.ReactNode;
};
const clock = (seconds: number) =>
  Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0");

function Feedback({
  take,
  kind,
  number,
}: {
  take: Take;
  kind: string;
  number: number;
}) {
  const { score, found, missing, anchor, words } = reviewTranscript(
    take.text,
    kind,
  );
  return (
    <article className={s.feedback}>
      <div className={s.line}>
        <b>
          Take {number} · {words} words
        </b>
        <strong>
          {score === null ? "Awaiting transcript" : score + "/10"}
        </strong>
      </div>
      {score === null ? (
        <p>
          Enter at least eight words for a transcript score. If you recorded a
          clip, replay it and add the words you used.
        </p>
      ) : (
        <>
          <h4>What came through</h4>
          {found.length ? (
            <ul>
              {found.map((c) => (
                <li key={c.label}>
                  <b>{c.label}</b> · “{c.quote}”
                </li>
              ))}
            </ul>
          ) : (
            <p>
              No clear cues came through yet. Check the transcript before
              revising.
            </p>
          )}
          <h4>What to improve</h4>
          {missing.length ? (
            <ul>
              {missing.map((c) => (
                <li key={c.label}>
                  <b>{c.label}.</b> {c.suggestion}
                </li>
              ))}
            </ul>
          ) : (
            <p>
              All five cues appeared. Check whether your opening gets to the
              point and whether each claim is supported.
            </p>
          )}
          <h4>Emphasise the facts</h4>
          {anchor ? (
            <>
              <blockquote>“{anchor}”</blockquote>
              <p>
                Try moving this detail nearer the start. Pause after the key
                fact and explain why it mattered. Preserve the numbers and who
                did what.
              </p>
            </>
          ) : (
            <p>
              Choose one fact already in the answer. Put it first, then explain
              its relevance without adding a claim.
            </p>
          )}
        </>
      )}
      {take.note && (
        <p>
          <b>Your reflection</b> · {take.note}
        </p>
      )}
    </article>
  );
}

export default function VideoAnswer({
  prompt,
  index,
  single = false,
  finishing = false,
  complete,
  seconds = 120,
  reference,
  employerFeedback,
}: Props) {
  const [phase, setPhase] = useState<Phase>("prep");
  const [remaining, setTime] = useState(30);
  const [text, edit] = useState("");
  const [note, reflect] = useState("");
  const [original, saveOriginal] = useState<Take | null>(null);
  const [audio, allow] = useState(false);
  const [live, transcribe] = useState(false);
  const [spoken, confirm] = useState(false);
  const [checks, check] = useState(() => prompt.criteria.map(() => false));
  const heading = useRef<HTMLHeadingElement>(null);
  const append = useCallback(
    (part: string) =>
      edit((old) =>
        [old.trim(), part.trim()].filter(Boolean).join(" ").slice(0, 12000),
      ),
    [],
  );
  const {
    camera,
    state,
    clip,
    record,
    stop,
    stopSpeech,
    reset,
    interim,
    warning,
    dictating,
  } = useVideoTake(append);
  const reviewing = phase === "review",
    prep = phase === "prep",
    answering = phase === "answer";
  const active = state === "live",
    saving = state === "saving",
    asking = state === "asking";
  const answered = !!(clip || text.trim() || spoken);
  const current = { text, note, clip };
  const diff = original ? changedFigures(original.text, text) : [];
  const start = useCallback(() => {
    setTime(seconds);
    setPhase("answer");
  }, [seconds]);
  const review = useCallback(() => {
    stop();
    setPhase("review");
  }, [stop]);
  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({ block: "nearest" });
    if (reviewing) return;
    const end = Date.now() + (prep ? 30 : seconds) * 1000;
    const id = window.setInterval(() => {
      const left = Math.ceil((end - Date.now()) / 1000);
      if (left <= 0) {
        window.clearInterval(id);
        if (prep) start();
        else review();
      } else setTime(left);
    }, 200);
    return () => window.clearInterval(id);
  }, [reviewing, prep, seconds, review, start]);
  function retry() {
    saveOriginal(current);
    reset(true);
    edit("");
    reflect("");
    allow(false);
    transcribe(false);
    confirm(false);
    check(prompt.criteria.map(() => false));
    setTime(30);
    setPhase("prep");
  }
  return (
    <div className={s.round}>
      <header className={s.center}>
        <div className={s.subject}>
          {index !== undefined && <>Question {index + 1} of 5 · </>}
          {prompt.kind}
          {prompt.topic && " · " + prompt.topic} · Take {original ? 2 : 1}
        </div>
        <h3 ref={heading} tabIndex={-1}>
          {prompt.prompt}
        </h3>
        {prompt.followUp && (
          <p>
            <b>Follow-up</b> · {prompt.followUp}
          </p>
        )}
      </header>
      {reviewing && (
        <div className={s.callout}>
          <b>Replay and reflect</b>
          <p>
            Listen for repeated “like” or “um”. If you recorded a video, watch
            once with the sound off. Are you swaying? Do you look confident and
            approachable? Pick one change, then repeat the same story. Correct
            any transcription errors before comparing takes.
          </p>
        </div>
      )}
      <div
        className={s.studio}
        data-side={(answering || reviewing) && !!(active || clip)}
      >
        {(!reviewing || clip) && (
          <div className={s.camera} data-playing={!!clip}>
            <video
              ref={camera}
              hidden={!active}
              muted
              playsInline
              autoPlay
              aria-label="Muted camera preview"
            />
            {clip ? (
              <video
                controls
                src={clip}
                playsInline
                aria-label="Your recorded answer"
              />
            ) : (
              !active && (
                <div className={s.off}>
                  <Video size={30} aria-hidden />
                  <b>
                    {prep
                      ? "Plan your answer"
                      : asking
                        ? "Waiting for permission"
                        : saving
                          ? "Preparing playback"
                          : "Camera off"}
                  </b>
                  <span>
                    {prep
                      ? "Think of one example and the point it proves."
                      : asking
                        ? "Your timer is running."
                        : saving
                          ? "Your devices are off."
                          : "Type, practise aloud or start a recording."}
                  </span>
                </div>
              )
            )}
            {!reviewing && (
              <div className={s.timer} data-low={remaining <= 10}>
                <Clock3 size={16} aria-hidden />
                {prep ? "Prepare" : "Answer"}{" "}
                <span role="timer">{clock(remaining)}</span>
              </div>
            )}
            {active && (
              <div className={s.recording} role="status">
                ● {audio ? "Recording with sound" : "Silent video"}
              </div>
            )}
          </div>
        )}
        {!prep && (
          <div className={s.transcript}>
            <label>
              {reviewing
                ? "Edit transcript"
                : dictating
                  ? "Live transcript"
                  : "Your answer or transcript"}
              <textarea
                rows={reviewing ? 6 : 4}
                maxLength={12000}
                autoComplete="off"
                spellCheck={false}
                value={text}
                onChange={(e) => edit(e.target.value)}
                placeholder={
                  reviewing
                    ? "Type or correct what you actually said."
                    : "Type here or use optional live transcription."
                }
              />
            </label>
            {dictating && (
              <div className={s.interim} role="status">
                {interim || "Listening for speech…"}
              </div>
            )}
            {dictating && (
              <button type="button" className="link" onClick={stopSpeech}>
                Stop transcription
              </button>
            )}
          </div>
        )}
      </div>
      {prep && (
        <div className={s.line}>
          <small>
            Answer time · {clock(seconds)}. Devices stay off until you choose to
            record.
          </small>
          <button className="btn" type="button" onClick={start}>
            Start answer <ArrowRight size={16} aria-hidden />
          </button>
        </div>
      )}
      {warning && (
        <p role="alert" className={s.warning}>
          {warning}
        </p>
      )}
      {saving && <p role="status">Preparing playback…</p>}
      {answering && (
        <>
          {state === "idle" && (
            <div className={s.devices}>
              <div className={s.options}>
                <label>
                  <input
                    type="checkbox"
                    checked={audio}
                    onChange={(e) => {
                      allow(e.target.checked);
                      if (!e.target.checked) transcribe(false);
                    }}
                  />{" "}
                  Include microphone audio
                </label>
                <label>
                  <input
                    type="checkbox"
                    checked={live}
                    disabled={!audio}
                    onChange={(e) => transcribe(e.target.checked)}
                  />{" "}
                  Live transcription
                </label>
              </div>
              <small>
                Recordings stay in this tab. For live transcription, enable
                microphone audio first. Your browser may send speech to its
                recognition provider. Leave transcription off to avoid that
                transfer.
              </small>
            </div>
          )}
          <div className={s.line}>
            {state === "idle" && (
              <button
                className="btn alt"
                type="button"
                onClick={() => record(audio, live)}
              >
                <Video size={17} aria-hidden />
                {audio
                  ? live
                    ? "Record and transcribe"
                    : "Record video with sound"
                  : "Record silent video"}
              </button>
            )}
            {(active || asking) && (
              <button type="button" className="btn alt" onClick={stop}>
                <MicOff size={17} aria-hidden />
                {asking ? "Cancel request" : "Stop recording"}
              </button>
            )}
            {clip && (
              <button
                type="button"
                className="btn alt"
                onClick={() => {
                  reset();
                  allow(false);
                  transcribe(false);
                }}
              >
                Discard clip
              </button>
            )}
            <button className="btn" type="button" onClick={review}>
              Review answer <ArrowRight size={16} aria-hidden />
            </button>
          </div>
          <small>
            Recording stops when time runs out, you switch tabs or you review
            your answer.
          </small>
        </>
      )}
      {reviewing && (
        <>
          <label className={s.reflect}>
            Your reflection (optional)
            <textarea
              rows={2}
              autoComplete="off"
              maxLength={800}
              value={note}
              onChange={(e) => reflect(e.target.value)}
              placeholder="What should stay? What would you change?"
            />
          </label>
          <div className={s.callout}>
            <b>
              {original
                ? "Compare both takes"
                : "Your transcript feedback report"}
            </b>
            <p>
              Five writing cues earn two points each. These simple wording
              checks run in this tab and can miss paraphrases. They cannot
              verify facts, judge delivery or predict a hiring decision.
            </p>
          </div>
          <div className={s.compare} data-double={!!original}>
            {original && (
              <div>
                {original.clip && (
                  <video
                    controls
                    playsInline
                    src={original.clip}
                    aria-label="Replay first take"
                  />
                )}
                <details>
                  <summary>First transcript</summary>
                  <p>{original.text || "No transcript entered."}</p>
                </details>
                <Feedback take={original} kind={prompt.kind} number={1} />
              </div>
            )}
            <Feedback
              take={current}
              kind={prompt.kind}
              number={original ? 2 : 1}
            />
          </div>
          {original && diff.length > 0 && (
            <p className={s.warning}>
              Check the figures that differ between transcripts ·{" "}
              {diff.join(", ")}. Keep only details you can substantiate.
            </p>
          )}
          {employerFeedback}{" "}
          {reference && (
            <details>
              <summary>Review the reasoning</summary>
              <p>{reference}</p>
            </details>
          )}
          {!original && (
            <button
              type="button"
              className="btn alt"
              disabled={saving}
              onClick={retry}
            >
              <RotateCcw size={17} aria-hidden />
              Try the same question again
            </button>
          )}
          {(single || index !== undefined) && (
            <>
              {!clip && !text.trim() && !saving && (
                <label className={s.check}>
                  <input
                    type="checkbox"
                    checked={spoken}
                    onChange={(e) => {
                      confirm(e.target.checked);
                      check(checks.map(() => false));
                    }}
                  />
                  I practised aloud without saving an answer
                </label>
              )}
              <fieldset disabled={!answered}>
                <legend>
                  Self-review ·{" "}
                  {single
                    ? `${answered ? checks.filter(Boolean).length : 0} of ${checks.length} covered`
                    : `${answered ? checks.filter(Boolean).length * 5 : 0}/20`}
                </legend>
                <p>
                  {single
                    ? "Tick the points you covered in your latest answer. These are separate from your transcript score."
                    : "Tick each point you covered in your latest take for five marks toward the interview total. Transcript scores are separate."}
                </p>
                {prompt.criteria.map((point, i) => (
                  <label key={i} className={s.check}>
                    <input
                      type="checkbox"
                      checked={checks[i]}
                      onChange={() =>
                        check(checks.map((v, n) => (i === n ? !v : v)))
                      }
                    />
                    {point}
                  </label>
                ))}
              </fieldset>
            </>
          )}
          <div className={s.line}>
            <small>Continuing clears both answers, clips and notes.</small>
            <button
              type="button"
              className="btn"
              disabled={finishing || saving || (single && !answered)}
              onClick={() =>
                complete(answered ? checks : checks.map(() => false))
              }
            >
              {single &&
              (prompt.kind === "Behavioural" || prompt.kind === "Motivation")
                ? "Finish question"
                : single || index === 4
                  ? "Finish interview"
                  : index === undefined
                    ? "Choose another question"
                    : "Next question"}{" "}
              <ArrowRight size={17} aria-hidden />
            </button>
          </div>
        </>
      )}
    </div>
  );
}
