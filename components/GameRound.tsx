"use client";
import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Pause, Play, RotateCcw } from "lucide-react";
import { memoryStepMs, stimulus, type Stim, type GameName } from "@/lib/games";
import type { Trial } from "@/lib/types";

type Props = {
  game: GameName;
  seed: number;
  index: number;
  version: number;
  wins: number;
  timed: boolean;
  scored: boolean;
  windowMs: number;
  finish: (event: Trial) => void;
};
function Arrow({ symbol }: { symbol: string }) {
  const Icon = symbol === "←" ? ArrowLeft : ArrowRight;
  return (
    <Icon
      aria-label={symbol === "←" ? "Left" : "Right"}
      role="img"
      strokeWidth={3}
    />
  );
}
function Board({
  game,
  item,
  step,
}: {
  game: GameName;
  item: Stim;
  step: number;
}) {
  const { label, preview, grid } = item;
  if (step === -1)
    return (
      <div className="waitCue">
        {game === "Signal Dock"
          ? "Wait for the arrow"
          : preview
            ? "Get ready to memorise"
            : "Get ready"}
      </div>
    );
  if (preview && step < preview.length) {
    if (grid)
      return (
        <div
          className="flashGrid"
          aria-label={"Square " + preview[step]}
          role="img"
        >
          {Array.from({ length: 16 }, (_, j) => (
            <span
              key={j}
              className={String(j + 1) === preview[step] ? "flash" : ""}
            >
              {j + 1}
            </span>
          ))}
        </div>
      );
    return (
      <div className="digitCue" key={step}>
        {preview[step]}
      </div>
    );
  }
  const [first, second] = label.split("\n");
  switch (game) {
    case "Signal Dock":
      return (
        <span className="arrowSignal">
          <Arrow symbol={label} />
        </span>
      );
    case "Dispatch Filter": {
      const triangle = label.startsWith("△");
      return (
        <div
          role="img"
          aria-label={
            (label.includes("Plain") ? "Plain " : "Striped ") +
            (triangle ? "triangle" : "circle")
          }
          className="parcel"
        >
          <i
            className={
              (triangle ? "triangle" : "circle") +
              (label.includes("Plain") ? "" : " stripes")
            }
          />
        </div>
      );
    }
    case "Harbour Dispatcher":
      return (
        <div className="boardStack">
          <strong className="ruleChip">
            {first} · {first === "Inspection" ? "Shape" : "Number"}
          </strong>
          <div className="sortParcel">
            <i
              role="img"
              aria-label={second.includes("▲") ? "Triangle" : "Circle"}
              className={second.includes("▲") ? "triangle" : "circle"}
            />
            {second.match(/\d+/)?.[0]}
          </div>
        </div>
      );
    case "Route Composer":
      return (
        <div className="boardStack">
          <div className="routeTiles">
            {first.split(/\s+/).map((letter, j) => (
              <span key={j}>
                <small>{j + 1}</small>
                {letter}
              </span>
            ))}
          </div>
          <b className="routeOrder">{second}</b>
        </div>
      );
    case "Cargo Equilibrium":
      return (
        <div className="balanceCue" aria-label={label}>
          {label.split("\n").map((line, j) => (
            <span key={j}>{line}</span>
          ))}
        </div>
      );
    case "Priority Grid":
      return (
        <table className="jobsCue">
          <thead>
            <tr>
              <th>Job</th>
              <th>Duration</th>
              <th>Deadline</th>
            </tr>
          </thead>
          <tbody>
            {label.split("\n").map((row, j) => {
              const [hours, due] = row.match(/\d+/g)!;
              return (
                <tr key={j}>
                  <th>{row[0]}</th>
                  <td>{hours}h</td>
                  <td>Hour {due}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      );
    case "Detail Scanner":
      return (
        <div className="codeCue">
          {[first, second].map((code, j) => (
            <div key={j}>
              {[...code].map((digit, k) => (
                <span key={k}>{digit}</span>
              ))}
            </div>
          ))}
        </div>
      );
    case "Orbit Control":
      return (
        <div className="arrowGroup">
          {label.split(" ").map((arrow, j) => (
            <Arrow key={j} symbol={arrow} />
          ))}
        </div>
      );
    case "Phase Relay":
      return (
        <div className="boardStack">
          <strong
            className={"ruleChip " + (first === "Reverse" ? "reverse" : "")}
          >
            {first}
          </strong>
          <span className="arrowSignal">
            <Arrow symbol={second} />
          </span>
        </div>
      );
    case "Effort Sprint":
      return <strong className="equationCue">{label}</strong>;
    default:
      return <strong className="recallCue">{label}</strong>;
  }
}

export default function GameRound({
  game,
  seed,
  index,
  version,
  wins,
  timed,
  scored,
  windowMs,
  finish,
}: Props) {
  const item = useMemo(
    () => stimulus(game, seed, index, version, wins),
    [game, seed, index, version, wins],
  );
  const length = item.preview?.length ?? 0;
  const [step, show] = useState(-1);
  const [paused, pause] = useState(false);
  const ready = step === length;
  const canStartEarly = game === "Signal Dock" && timed;
  const allowPass = game === "Dispatch Filter" && !timed;
  const options = allowPass ? ["Accept", "Pass"] : item.options;
  const size = options.length;
  const finished = useRef(false);
  const send = useRef(finish);
  const respond = useRef<(action: number, device: string) => void>(() => {});
  useLayoutEffect(() => {
    send.current = finish;
  }, [finish]);

  // Start the response clock only once React commits the answerable board.
  // A preview is never answerable. Only the timed reaction game tests early presses.
  useLayoutEffect(() => {
    if (paused) return;
    const onset = performance.now();
    let timer: number | undefined;
    function reply(action: number, device: string) {
      if (finished.current || (!ready && !canStartEarly)) return;
      finished.current = true;
      const elapsed = performance.now() - onset;
      const expired = ready && timed && (action === -1 || elapsed >= windowMs);
      const pass = allowPass && action === 1;
      send.current({
        index,
        action: !ready ? -2 : expired || pass ? -1 : action,
        device: expired ? "none" : device,
        ms: !ready ? 0 : expired ? windowMs : Math.floor(elapsed),
        blur: false,
      });
    }
    respond.current = reply;
    function interrupt() {
      if (!finished.current) {
        clearTimeout(timer);
        pause(true);
      }
    }
    function visibility() {
      if (document.hidden) interrupt();
    }
    function onKey(e: KeyboardEvent) {
      if (e.repeat || e.ctrlKey || e.altKey || e.metaKey || e.isComposing)
        return;
      let choice = -1;
      if (size === 2) {
        if (e.key === "1" || e.key === "ArrowLeft") choice = 0;
        if (e.key === "0" || e.key === "ArrowRight") choice = 1;
      } else if (/^[1-4]$/.test(e.key)) choice = Number(e.key) - 1;
      if (
        game === "Dispatch Filter" &&
        e.code === "Space" &&
        !(e.target instanceof HTMLButtonElement)
      )
        choice = 0;
      if (choice < 0 || choice >= size) return;
      e.preventDefault();
      reply(choice, "keyboard");
    }
    if (document.hidden) interrupt();
    else if (!ready)
      timer = window.setTimeout(
        () => show(step + 1),
        step < 0 ? item.delay : timed ? memoryStepMs : 1050,
      );
    else if (timed)
      timer = window.setTimeout(() => reply(-1, "none"), windowMs);
    window.addEventListener("keydown", onKey);
    window.addEventListener("blur", interrupt);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("blur", interrupt);
      document.removeEventListener("visibilitychange", visibility);
      respond.current = () => {};
    };
  }, [
    paused,
    step,
    ready,
    timed,
    game,
    index,
    item,
    windowMs,
    canStartEarly,
    allowPass,
    size,
  ]);
  if (paused)
    return (
      <div className="gamePause stack" role="status">
        <h2>{scored ? "Round interrupted" : "Practice paused"}</h2>
        <p>
          {scored
            ? "This round will be excluded from your report."
            : "Resume to restart this round without losing a mark."}
        </p>
        <button
          className="btn"
          onClick={() => {
            if (scored) {
              if (!finished.current) {
                finished.current = true;
                finish({
                  index,
                  action: -2,
                  device: "none",
                  ms: 0,
                  blur: true,
                });
              }
            } else {
              show(-1);
              pause(false);
            }
          }}
        >
          <Play size={16} />
          {scored ? "Discard round and continue" : "Resume practice"}
        </button>
      </div>
    );

  const viewing = step >= 0 && !ready;
  return (
    <>
      <div className="boardFrame">
        <div className="boardStatus">
          <span>
            {viewing
              ? "Memorise · " + (step + 1) + " of " + length
              : !ready
                ? "Stand by"
                : length
                  ? "Recall"
                  : game === "Dispatch Filter" && timed
                    ? "Accept or wait"
                    : "Your turn"}
          </span>
          {timed && ready && (
            <div className="clockTrack">
              <i style={{ animationDuration: windowMs + "ms" }} />
            </div>
          )}
        </div>
        <div
          className="playBoard"
          data-stage={ready ? "answer" : viewing ? "memory" : "wait"}
          aria-live="polite"
          aria-atomic="true"
        >
          <Board game={game} item={item} step={step} />
        </div>
      </div>
      <div
        className={
          "responsePad pad" + size + (length && !allowPass ? " memoryPad" : "")
        }
      >
        {!ready && !canStartEarly ? (
          <span>
            {length
              ? "Answers appear after the sequence."
              : "Wait for the prompt."}
          </span>
        ) : (
          options.map((o, j) => (
            <button
              className="responseKey"
              key={j}
              onClick={(e) => {
                respond.current(
                  j,
                  !e.detail
                    ? "keyboard"
                    : (e.nativeEvent as PointerEvent).pointerType === "touch"
                      ? "touch"
                      : "pointer",
                );
              }}
            >
              <kbd>{size === 2 && j === 1 ? 0 : j + 1}</kbd>
              {o === "←" || o === "→" ? <Arrow symbol={o} /> : <b>{o}</b>}
            </button>
          ))
        )}
      </div>
      <div className="row spread gameTools">
        <small>
          {game === "Dispatch Filter" && timed
            ? "Press 1 or tap Accept. Wait for other parcels."
            : size === 2
              ? "Tap a choice, press 1 or 0, or use ← and →."
              : "Tap a choice or use keys 1 to " + size + "."}
        </small>
        {!scored && (
          <div className="row">
            {!!length && ready && (
              <button className="link" onClick={() => show(-1)}>
                <RotateCcw size={14} />
                Replay sequence
              </button>
            )}
            <button className="link" onClick={() => pause(true)}>
              <Pause size={14} /> Pause
            </button>
          </div>
        )}
      </div>
    </>
  );
}
