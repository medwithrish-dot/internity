"use client";
import { useEffect, useRef, useState } from "react";
import { Mic, Video, Square, Trash2 } from "lucide-react";
import { format } from "@/lib/types";
export default function InterviewRecorder({
  onTake,
}: {
  onTake: (ready: boolean) => void;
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
  function discard() {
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
      recorder.ondataavailable = (e) => {
        if (e.data.size) parts.push(e.data);
      };
      recorder.onerror = () => {
        discard();
        err("Recording stopped unexpectedly. Try again or type your response.");
        state("idle");
      };
      recorder.onstop = () => {
        recorder.stream.getTracks().forEach((t) => t.stop());
        if (!mounted.current) return;
        url.current = URL.createObjectURL(
          new Blob(parts, { type: recorder.mimeType }),
        );
        load(url.current);
        state("review");
        onTake(true);
      };
      recorder.start();
      state(video ? "video" : "audio");
    } catch {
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
