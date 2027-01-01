"use client";
import { useCallback, useEffect, useRef, useState } from "react";

type SpeechResult = { isFinal: boolean; 0: { transcript: string } };
type Recogniser = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  start(): void;
  abort(): void;
  onresult:
    | ((event: {
        resultIndex: number;
        results: ArrayLike<SpeechResult>;
      }) => void)
    | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
};
type SpeechAPI = new () => Recogniser;
export function speechAPI() {
  const browser = window as Window & {
    SpeechRecognition?: SpeechAPI;
    webkitSpeechRecognition?: SpeechAPI;
  };
  return browser.SpeechRecognition || browser.webkitSpeechRecognition;
}
type State = "idle" | "asking" | "live" | "saving" | "ready";
function release(stream: MediaStream | null) {
  stream?.getTracks().forEach((track) => {
    track.onended = null;
    track.stop();
  });
}
export function useVideoTake(append: (text: string) => void) {
  const camera = useRef<HTMLVideoElement>(null);
  const recorder = useRef<MediaRecorder | null>(null);
  const source = useRef<MediaStream | null>(null);
  const request = useRef(0);
  const urls = useRef(new Set<string>());
  const speech = useRef<Recogniser | null>(null);
  const pending = useRef("");
  const [interim, caption] = useState("");
  const [state, update] = useState<State>("idle");
  const [warning, warn] = useState("");
  const [clip, show] = useState("");
  const [dictating, display] = useState(false);
  const invalidate = useCallback(() => {
    request.current++;
  }, []);

  const detachSpeech = useCallback(() => {
    const api = speech.current;
    if (api) {
      speech.current = null;
      api.onresult = api.onerror = api.onend = null;
      try {
        api.abort();
      } catch {
        /* May already have disconnected. */
      }
    }
  }, []);
  const stopSpeech = useCallback(() => {
    detachSpeech();
    if (pending.current) append(pending.current);
    pending.current = "";
    caption("");
    display(false);
  }, [append, detachSpeech]);
  const unplug = useCallback(() => {
    release(source.current);
    source.current = null;
    if (camera.current) camera.current.srcObject = null;
  }, []);
  const stop = useCallback(() => {
    stopSpeech();
    const active = recorder.current;
    if (active?.state === "recording") {
      update("saving");
      active.stop();
    } else if (!active) {
      // Permission requests can resolve after an answer was cancelled.
      request.current++;
      update((previous) => (previous === "asking" ? "idle" : previous));
    }
    unplug();
  }, [stopSpeech, unplug]);
  useEffect(() => {
    const clips = urls.current;
    const hide = () => {
      if (document.hidden) stop();
    };
    document.addEventListener("visibilitychange", hide);
    window.addEventListener("pagehide", stop);
    return () => {
      window.removeEventListener("pagehide", stop);
      document.removeEventListener("visibilitychange", hide);
      invalidate();
      detachSpeech();
      const active = recorder.current;
      if (active?.state === "recording") active.stop();
      unplug();
      for (const url of clips) URL.revokeObjectURL(url);
      clips.clear();
    };
  }, [detachSpeech, stop, unplug, invalidate]);

  function startSpeech() {
    const Service = speechAPI();
    if (!Service) {
      warn(
        "Live transcription is unavailable here. Your video can continue. Type or paste your transcript below.",
      );
      return;
    }
    try {
      const api = new Service();
      speech.current = api;
      api.lang = "en-GB";
      api.continuous = true;
      api.interimResults = true;
      api.onresult = (event) => {
        if (speech.current !== api) return;
        const next = [];
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const part = event.results[i];
          if (part.isFinal) append(part[0].transcript);
          else next.push(part[0].transcript);
        }
        pending.current = next.join(" ").trim();
        caption(pending.current);
      };
      api.onerror = api.onend = () => {
        if (speech.current !== api) return;
        stopSpeech();
        warn(
          "Live transcription stopped. Check the text and fill any gaps from replay.",
        );
      };
      api.start();
      display(true);
    } catch {
      stopSpeech();
      warn(
        "Transcription could not start. You can still enter or correct the transcript.",
      );
    }
  }
  async function record(audio: boolean, dictate: boolean) {
    if (state !== "idle" || document.hidden) return;
    if (
      !navigator.mediaDevices?.getUserMedia ||
      typeof MediaRecorder === "undefined"
    ) {
      warn(
        "Recording is unavailable. You can still type an answer or practise aloud.",
      );
      return;
    }
    const id = ++request.current;
    update("asking");
    warn("");
    function failed() {
      if (id !== request.current) return;
      request.current++;
      stopSpeech();
      unplug();
      recorder.current = null;
      update("idle");
      warn(
        "Recording failed. Check browser permissions or continue by typing.",
      );
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 1280 },
          height: { ideal: 720 },
          facingMode: "user",
        },
        audio,
      });
      if (id !== request.current || document.hidden) {
        release(stream);
        if (id === request.current) update("idle");
        return;
      }
      source.current = stream;
      const active = new MediaRecorder(stream);
      recorder.current = active;
      const chunks: Blob[] = [];
      active.ondataavailable = (e) => {
        if (e.data.size) chunks.push(e.data);
      };
      active.onerror = failed;
      active.onstop = () => {
        if (id !== request.current) return;
        stopSpeech();
        unplug();
        recorder.current = null;
        if (!chunks.length) {
          failed();
          return;
        }
        const url = URL.createObjectURL(
          new Blob(chunks, { type: active.mimeType || chunks[0].type }),
        );
        urls.current.add(url);
        show(url);
        update("ready");
      };
      for (const track of stream.getTracks()) track.onended = stop;
      active.start();
      if (camera.current) camera.current.srcObject = stream;
      update("live");
      if (audio && dictate) startSpeech();
    } catch {
      failed();
    }
  }
  function reset(keep = false) {
    request.current++;
    if (!keep && clip) {
      URL.revokeObjectURL(clip);
      urls.current.delete(clip);
    }
    show("");
    warn("");
    update("idle");
  }
  return {
    record,
    stop,
    stopSpeech,
    reset,
    camera,
    state,
    warning,
    clip,
    interim,
    dictating,
  };
}
