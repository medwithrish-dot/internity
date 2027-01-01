"use client";
import { useEffect, useRef, useState } from "react";
import { Mic, Video, Square, Trash2 } from "lucide-react";
import { speechAPI } from "./useVideoTake";
import { lateralMotion } from "@/lib/interviewReport";
import { format } from "@/lib/types";
export default function InterviewRecorder({
  onTake,
  allowTranscript,
}: {
  allowTranscript: boolean;
  onTake: (ready: boolean, transcript?: string, motion?: number) => void;
}) {
  const ref = useRef<MediaRecorder | null>(null),
    mounted = useRef(false),
    live = useRef<HTMLVideoElement>(null),
    url = useRef("");
  const [mode, state] = useState<
      "idle" | "asking" | "video" | "audio" | "review"
    >("idle"),
    [source, load] = useState(""),
    [audio, voice] = useState(false),
    [elapsed, tick] = useState(0),
    [error, err] = useState("");
  const [dictate, setDictate] = useState(false),
    [measure, setMeasure] = useState(false);
  const stopExtras = useRef<() => void>(() => {});
  function discard() {
    stopExtras.current();
    const recorder = ref.current;
    if (recorder) {
      recorder.onstop = null;
      recorder.onerror = null;
      if (recorder.state === "recording") recorder.stop();
      recorder.stream.getTracks().forEach((t) => t.stop());
      ref.current = null;
    }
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
  useEffect(() => {
    if (mode !== "video" && mode !== "audio") return;
    if (live.current && ref.current)
      live.current.srcObject = ref.current.stream;
    const started = performance.now();
    const id = setInterval(() => {
      const t = Math.floor((performance.now() - started) / 1000);
      tick(t);
      if (t >= 180 && ref.current?.state === "recording") ref.current.stop();
    }, 250);
    return () => clearInterval(id);
  }, [mode]);
  async function record(video: boolean) {
    state("asking");
    err("");
    tick(0);
    voice(!video);
    let stream: MediaStream | undefined;
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        video: video
          ? { width: { ideal: 640 }, height: { ideal: 360 } }
          : false,
        audio: true,
      });
      if (!mounted.current) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }
      const recorder = new MediaRecorder(stream),
        parts: Blob[] = [];
      ref.current = recorder;
      const tracker = lateralMotion();
      let transcript = "";
      let stopSpeech = () => {};
      let timer: number | undefined;
      stopExtras.current = () => {
        window.clearInterval(timer);
        stopSpeech();
      };
      if (video && measure) {
        const canvas = document.createElement("canvas");
        canvas.width = 64;
        canvas.height = 48;
        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        if (ctx)
          timer = window.setInterval(() => {
            if (!live.current || live.current.readyState < 2) return;
            ctx.drawImage(live.current, 0, 0, 64, 48);
            tracker.sample(ctx.getImageData(0, 0, 64, 48).data);
          }, 200);
      }
      if (dictate && allowTranscript) {
        try {
          const Speech = speechAPI();
          if (!Speech) throw Error();
          const recognition = new Speech();
          recognition.continuous = true;
          recognition.interimResults = true;
          recognition.lang = "en-GB";
          recognition.onresult = (e) => {
            transcript = Array.from(e.results, (r) => r[0].transcript.trim())
              .join(" ")
              .trim()
              .slice(0, 4000);
          };
          recognition.onerror = () =>
            err("Dictation stopped. Check the text after recording.");
          stopSpeech = () => {
            recognition.onerror = null;
            recognition.onresult = null;
            try {
              recognition.abort();
            } catch {}
          };
          recognition.start();
        } catch {
          err(
            "Browser dictation unavailable. Type your transcript after recording.",
          );
        }
      }
      recorder.ondataavailable = (e) => {
        if (e.data.size) parts.push(e.data);
      };
      recorder.onerror = () => {
        discard();
        err("Recording stopped unexpectedly. Try again or type your response.");
        state("idle");
      };
      recorder.onstop = () => {
        stopExtras.current();
        recorder.stream.getTracks().forEach((t) => t.stop());
        if (!mounted.current) return;
        url.current = URL.createObjectURL(
          new Blob(parts, { type: recorder.mimeType }),
        );
        load(url.current);
        state("review");
        onTake(true, transcript, tracker.result());
        if (dictate && allowTranscript && !transcript)
          err("No transcript captured. You can type your answer below.");
      };
      recorder.start();
      state(video ? "video" : "audio");
    } catch {
      discard();
      stream?.getTracks().forEach((t) => t.stop());
      err(
        "Recording unavailable. Check browser permissions or type your answer.",
      );
      state("idle");
    }
  }
  return (
    <section className="recorder" aria-label="Record an answer">
      {mode === "idle" ? (
        <>
          <div className="recordOptions">
            <button
              className="btn alt"
              title="Up to 3 minutes. Playback stays on this device until you leave the question."
              aria-label="Record audio"
              onClick={() => record(false)}
            >
              <Mic size={17} />
              Record audio
            </button>
            <button
              className="btn alt"
              title="Up to 3 minutes. Playback stays on this device until you leave the question."
              aria-label="Record video"
              onClick={() => record(true)}
            >
              <Video size={18} />
              Record video
            </button>
          </div>
          <details style={{ flexBasis: "100%" }}>
            <summary>Optional delivery checks</summary>
            <div className="stack">
              {allowTranscript ? (
                <label>
                  <input
                    type="checkbox"
                    checked={dictate}
                    onChange={(e) => setDictate(e.target.checked)}
                  />{" "}
                  Transcribe with my browser. It may send audio to its speech
                  service. Check the text for omissions before review.
                </label>
              ) : (
                <small>Dictation is available with an empty answer.</small>
              )}
              <label>
                <input
                  type="checkbox"
                  checked={measure}
                  onChange={(e) => setMeasure(e.target.checked)}
                />{" "}
                Check side-to-side movement locally on video takes of at least 6
                seconds. Keep the camera still.
              </label>
            </div>
          </details>
        </>
      ) : mode === "asking" ? (
        <p>Waiting for browser permission…</p>
      ) : mode === "review" ? (
        <>
          {audio ? (
            <audio controls src={source} />
          ) : (
            <video controls playsInline src={source} />
          )}
          <button
            className="link error"
            onClick={() => {
              discard();
              onTake(false);
              state("idle");
            }}
          >
            <Trash2 size={16} />
            Discard take
          </button>
        </>
      ) : (
        <>
          {mode === "video" && (
            <video
              ref={live}
              muted
              autoPlay
              playsInline
              style={{ transform: "scaleX(-1)" }}
            />
          )}
          <b className="bad">Recording · {format(elapsed)}</b>
          <button
            className="btn"
            onClick={() => {
              if (ref.current?.state === "recording") ref.current.stop();
            }}
          >
            <Square size={14} fill="currentColor" />
            Stop recording
          </button>
        </>
      )}
      {error && <p role="alert">{error}</p>}
      {mode !== "idle" && (
        <small>
          Up to 3 minutes. Playback stays on this device and is cleared when you
          leave the question.
        </small>
      )}
    </section>
  );
}
