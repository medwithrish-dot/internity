"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  Clock3,
  Keyboard,
  LockKeyhole,
  Video,
  X,
} from "lucide-react";
import {
  interviewPoints,
  interviewSet,
  type MockPrompt,
} from "../../lib/mockInterviews";
import { fields, isField } from "./paths";
import s from "./interview.module.css";

type Props = {
  role: string;
  set: number;
  company: string;
  onExit: () => void;
  onFinish: (score: number, checks: boolean[][]) => void;
};
type Phase = "prep" | "answer" | "review";
type MediaState = "idle" | "requesting" | "recording" | "saving" | "ready";
const prepSeconds = 30;
const answerSeconds = 120;
const displayTime = (t: number) =>
  Math.floor(t / 60) + ":" + String(t % 60).padStart(2, "0");

function release(stream: MediaStream | null) {
  stream?.getTracks().forEach((track) => track.stop());
}

// Each answer owns its devices and object URL. A late permission grant after
// cancellation or navigation must release the stream without recording it.
function useLocalClip() {
  const session = useRef(0);
  const source = useRef<MediaStream | null>(null);
  const recorder = useRef<MediaRecorder | null>(null);
  const url = useRef("");
  const preview = useRef<HTMLVideoElement>(null);
  const [media, setMedia] = useState<MediaState>("idle");
  const [warning, setWarning] = useState("");
  const [clip, setClip] = useState("");

  const dispose = useCallback(() => {
    session.current++;
    const active = recorder.current;
    recorder.current = null;
    if (active?.state === "recording") active.stop();
    release(source.current);
    source.current = null;
    if (preview.current) preview.current.srcObject = null;
    if (url.current) URL.revokeObjectURL(url.current);
    url.current = "";
  }, []);

  const stop = useCallback(() => {
    const active = recorder.current;
    if (active && active.state === "recording") {
      setMedia("saving");
      active.stop();
      release(source.current);
      source.current = null;
      if (preview.current) preview.current.srcObject = null;
    } else if (!active && !url.current) {
      session.current++;
      setMedia("idle");
    }
  }, []);

  useEffect(() => {
    const hide = () => {
      if (document.hidden) stop();
    };
    document.addEventListener("visibilitychange", hide);
    window.addEventListener("pagehide", stop);
    return () => {
      document.removeEventListener("visibilitychange", hide);
      window.removeEventListener("pagehide", stop);
      dispose();
    };
  }, [dispose, stop]);

  async function record(withSound: boolean) {
    if (media !== "idle" || document.hidden) return;
    if (
      !navigator.mediaDevices?.getUserMedia ||
      typeof MediaRecorder === "undefined"
    ) {
      setWarning(
        "Recording is unavailable in this browser. You can still type or practise aloud.",
      );
      return;
    }
    const id = ++session.current;
    setWarning("");
    setMedia("requesting");
    function failed() {
      if (session.current !== id) return;
      dispose();
      setWarning(
        "Recording could not start or was interrupted. Check your device permissions or practise without video.",
      );
      setMedia("idle");
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 640 },
          height: { ideal: 360 },
          facingMode: "user",
        },
        audio: withSound,
      });
      if (session.current !== id) {
        release(stream);
        return;
      }
      source.current = stream;
      if (document.hidden) {
        dispose();
        setMedia("idle");
        return;
      }
      const active = new MediaRecorder(stream);
      recorder.current = active;
      const chunks: Blob[] = [];
      active.ondataavailable = (event) => {
        if (event.data.size) chunks.push(event.data);
      };
      active.onerror = failed;
      active.onstop = () => {
        if (session.current !== id) return;
        release(source.current);
        source.current = null;
        recorder.current = null;
        if (!chunks.length) {
          failed();
          return;
        }
        const blob = new Blob(chunks, {
          type: active.mimeType || chunks[0].type,
        });
        url.current = URL.createObjectURL(blob);
        setClip(url.current);
        setMedia("ready");
      };
      stream.getTracks().forEach((track) => {
        track.onended = stop;
      });
      active.start();
      if (preview.current) preview.current.srcObject = stream;
      setMedia("recording");
    } catch {
      failed();
    }
  }

  function discard() {
    dispose();
    setMedia("idle");
    setClip("");
  }
  return { media, clip, warning, preview, record, stop, discard };
}

type RoundProps = {
  prompt: MockPrompt;
  index: number;
  complete: (row: boolean[]) => void;
};

function Round({ prompt, index, complete }: RoundProps) {
  const [phase, change] = useState<Phase>("prep");
  const [remaining, tick] = useState(prepSeconds);
  const [text, write] = useState("");
  const [withSound, allowSound] = useState(false);
  const [spoken, confirmSpoken] = useState(false);
  const [checks, updateChecks] = useState(() =>
    prompt.criteria.map(() => false),
  );
  const { media, clip, warning, preview, record, stop, discard } =
    useLocalClip();
  const inReview = phase === "review";
  const busy =
    media === "requesting" || media === "recording" || media === "saving";
  const evidence = !!(text.trim() || spoken || clip);
  const heading = useRef<HTMLHeadingElement>(null);

  const startAnswer = useCallback(() => {
    tick(answerSeconds);
    change("answer");
  }, []);
  const review = useCallback(() => {
    stop();
    change("review");
  }, [stop]);

  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({ block: "nearest" });
    if (phase === "review") return;
    const end =
      Date.now() + (phase === "prep" ? prepSeconds : answerSeconds) * 1000;
    const id = window.setInterval(() => {
      const left = Math.ceil((end - Date.now()) / 1000);
      if (left <= 0) {
        window.clearInterval(id);
        if (phase === "prep") startAnswer();
        else review();
      } else tick(left);
    }, 200);
    return () => window.clearInterval(id);
  }, [phase, review, startAnswer]);

  function setCheck(i: number) {
    updateChecks((old) => old.map((v, n) => (n === i ? !v : v)));
  }
  const phaseText =
    phase === "prep" ? "Preparation" : inReview ? "Self-review" : "Answer";
  return (
    <>
      <div className={s.row}>
        <b>
          Question {index + 1} of 5 · {prompt.kind}
        </b>
        {inReview ? (
          <span className={s.count}>
            Self-review · {interviewPoints([checks])}/20
          </span>
        ) : (
          <span className={s.count} data-low={remaining <= 10}>
            <Clock3 size={16} aria-hidden />
            {phaseText} <span role="timer">{displayTime(remaining)}</span>
          </span>
        )}
      </div>
      <progress
        className={s.progress}
        max={5}
        value={index + Number(inReview)}
        aria-label="Questions answered"
      />
      <div className={s.question}>
        <h3 ref={heading} tabIndex={-1}>
          <span className={s.sr}>{phaseText}. </span>
          {prompt.prompt}
        </h3>
        <p>
          <b>Follow-up</b> {prompt.followUp}
        </p>
      </div>
      {phase === "prep" && (
        <div className={s.action}>
          <p>
            Plan your answer. Your two minutes start when the countdown ends.
          </p>
          <button type="button" className="btn" onClick={startAnswer}>
            Start answer <ArrowRight size={17} aria-hidden />
          </button>
        </div>
      )}
      {phase === "answer" && (
        <>
          <label className={s.answer}>
            Your answer
            <textarea
              autoComplete="off"
              spellCheck={false}
              maxLength={5000}
              rows={5}
              value={text}
              onChange={(e) => write(e.target.value)}
              placeholder="Type your answer here, or practise aloud. Address the follow-up too."
            />
          </label>
          {media === "idle" && (
            <div className={s.device}>
              <label className={s.check}>
                <input
                  type="checkbox"
                  checked={withSound}
                  onChange={(e) => allowSound(e.target.checked)}
                />{" "}
                Include microphone audio
              </label>
              <button
                type="button"
                className="btn alt"
                onClick={() => record(withSound)}
              >
                <Video size={17} aria-hidden />
                {withSound ? "Record video with sound" : "Record silent video"}
              </button>
              <small>
                Optional. Recording stays in this tab and stops if you switch
                tabs. Only start when you are ready.
              </small>
            </div>
          )}
          {media === "requesting" && (
            <div className={s.action}>
              <p role="status">
                Waiting for device permission. The answer timer continues.
              </p>
              <button type="button" className="btn alt" onClick={stop}>
                Cancel request
              </button>
            </div>
          )}
          <video
            ref={preview}
            className={s.preview}
            aria-label="Muted camera preview"
            hidden={media !== "recording"}
            muted
            autoPlay
            playsInline
          />
          {media === "recording" && (
            <div className={s.action}>
              <strong role="status" className={s.rec}>
                Recording {withSound ? "with sound" : "without sound"}
              </strong>
              <button type="button" className="btn alt" onClick={stop}>
                Stop recording
              </button>
            </div>
          )}
        </>
      )}
      {warning && (
        <p className={s.rec} role="alert">
          {warning}
        </p>
      )}
      {media === "saving" && <p role="status">Preparing playback…</p>}
      {clip && (
        <div className={s.recorded}>
          <video
            className={s.preview}
            src={clip}
            playsInline
            controls
            aria-label="Your recorded answer"
          />
          {!inReview && (
            <button
              type="button"
              className="btn alt"
              onClick={() => {
                discard();
                allowSound(false);
              }}
            >
              Discard clip
            </button>
          )}
        </div>
      )}
      {phase === "answer" && (
        <div className={s.action}>
          <small>Nothing is uploaded or transcribed.</small>
          <button type="button" className="btn" onClick={review}>
            Review answer <ArrowRight size={17} aria-hidden />
          </button>
        </div>
      )}
      {inReview && (
        <>
          {text.trim() && <div className={s.response}>{text}</div>}
          {!text.trim() && !clip && !busy && (
            <label className={s.check}>
              <input
                type="checkbox"
                checked={spoken}
                onChange={(e) => {
                  confirmSpoken(e.target.checked);
                  updateChecks(checks.map(() => false));
                }}
              />
              I practised aloud without saving an answer
            </label>
          )}
          <fieldset disabled={!evidence}>
            <legend>What did your answer cover?</legend>
            <p>
              Tick each point you covered for 5 marks. Leave any missing points
              unticked.
            </p>
            {prompt.criteria.map((criterion, i) => (
              <label className={s.check} key={i}>
                <input
                  type="checkbox"
                  checked={checks[i]}
                  onChange={() => setCheck(i)}
                />
                {criterion}
              </label>
            ))}
          </fieldset>
          <div className={s.action}>
            <small>Continuing clears this answer and its recording.</small>
            <button
              type="button"
              className="btn"
              disabled={busy}
              onClick={() => complete(checks)}
            >
              {index === 4 ? "Finish interview" : "Next question"}{" "}
              <ArrowRight size={17} aria-hidden />
            </button>
          </div>
        </>
      )}
    </>
  );
}

function InterviewSession({ role, set, company, onExit, onFinish }: Props) {
  const list = useMemo(
    () => interviewSet(role, set, company),
    [role, set, company],
  );
  const [begun, begin] = useState(false);
  const [rows, save] = useState<boolean[][]>([]);
  const index = rows.length;
  function complete(row: boolean[]) {
    const next = [...rows, row];
    if (next.length === list.length) onFinish(interviewPoints(next), next);
    else save(next);
  }
  return (
    <section className={s.box} aria-label="Mock interview">
      <div className={s.top}>
        <div>
          <span>
            {company.trim() || "Interview practice"} · Set {set}
          </span>
          <h2>{isField(role) ? fields[role] : role}</h2>
        </div>
        <button type="button" onClick={onExit}>
          Exit <X aria-hidden size={17} />
        </button>
      </div>
      <div className={s.body}>
        {!begun ? (
          <>
            <h3>Five interview questions</h3>
            <p>
              Take 30 seconds to prepare and two minutes to answer each question
              and its follow-up. Mark your own response against four checkpoints
              worth five points each.
            </p>
            <ul className={s.features}>
              <li>
                <Keyboard aria-hidden /> Type your answers or practise aloud
                without a device.
              </li>
              <li>
                <Video aria-hidden /> Video is optional. Start it separately for
                each answer. Sound is off by default.
              </li>
              <li>
                <LockKeyhole aria-hidden /> Review each answer before moving on.
                Text and recordings stay in this tab and clear as you progress.
              </li>
            </ul>
            <div className={s.action}>
              <small>
                Original practice scenarios. Your self-score is out of 100.
              </small>
              <button type="button" className="btn" onClick={() => begin(true)}>
                Start interview <ArrowRight size={17} aria-hidden />
              </button>
            </div>
          </>
        ) : (
          <Round
            key={index}
            index={index}
            prompt={list[index]}
            complete={complete}
          />
        )}
      </div>
    </section>
  );
}

export default function Interview(props: Props) {
  return (
    <InterviewSession
      key={JSON.stringify([props.role, props.set, props.company])}
      {...props}
    />
  );
}
