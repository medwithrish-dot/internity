"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Gamepad2, ArrowUpRight } from "lucide-react";
import { games, stimulus, freeGames } from "@/lib/games";
import { post } from "@/lib/post";
import type { View, Trial } from "@/lib/types";
type Phase =
  "menu" | "tutorial" | "ready" | "playing" | "feedback" | "saving" | "failed";
export default function Arcade({
  premium,
  local,
  examples,
}: {
  premium: boolean;
  local: boolean;
  examples: number[][];
}) {
  const router = useRouter();
  const [k, pick] = useState(0),
    [phase, setPhase] = useState<Phase>("menu"),
    [events, record] = useState<Trial[]>([]),
    [session, set] = useState<View>(),
    [error, err] = useState(""),
    [busy, wait] = useState(false);
  const game = games[k],
    i = events.length;
  async function start() {
    wait(true);
    err("");
    try {
      const s = await post({ action: "play", game: game[0] });
      set(s);
      record([]);
      setPhase("playing");
    } catch (e) {
      err((e as Error).message);
    } finally {
      wait(false);
    }
  }
  async function save(rows: Trial[]) {
    setPhase("saving");
    try {
      await post({ action: "finish", id: session!.id, rev: 0, events: rows });
      router.push("/reports/" + session!.id);
    } catch (e) {
      err((e as Error).message);
      setPhase("failed");
    }
  }
  if (phase === "menu")
    return (
      <main className="page stack">
        <span className="eyebrow">Practice arcade</span>
        <h1>Cognitive games</h1>
        <p>
          Start with three warm-up rounds. Keyboard, mouse and touch supported.{" "}
          {local && "All games unlocked for local testing."}
        </p>
        <div className="cards">
          {games.map(([name, skill, desc, n], j) => {
            const locked = !premium && j >= freeGames;
            const content = (
              <>
                <div className="row spread">
                  <span className={"icon c" + (j % 4)}>
                    <Gamepad2 />
                  </span>
                  <small>
                    {locked ? "Premium · " : ""}
                    {skill} · {n} rounds
                  </small>
                  <ArrowUpRight />
                </div>
                <h3>{name}</h3>
                <p>{desc}</p>
              </>
            );
            return locked ? (
              <Link key={name} href="/pricing" className="panel tile">
                {content}
              </Link>
            ) : (
              <button
                key={name}
                className="panel tile"
                onClick={() => {
                  pick(j);
                  record([]);
                  set(undefined);
                  err("");
                  setPhase("tutorial");
                }}
              >
                {content}
              </button>
            );
          })}
        </div>
      </main>
    );
  return (
    <main className="page narrow stack">
      <div className="row spread">
        <h2>{game[0]}</h2>
        <button className="link" onClick={() => setPhase("menu")}>
          Leave game
        </button>
      </div>
      <section className="panel stack">
        <p>{game[2]}</p>
        {phase === "tutorial" && (
          <>
            <p>
              Press the numbered key shown on a button, or tap the button. You
              have {game[4] / 1000} seconds for each response. Changing tabs
              invalidates a round. Stop any time to leave without a score.
            </p>
            <button className="btn" onClick={() => setPhase("playing")}>
              Try 3 practice rounds
            </button>
          </>
        )}
        {phase === "playing" && (
          <>
            <b>
              {session ? "Scored" : "Warm-up"} · {i + 1} of{" "}
              {session ? game[3] : 3}
            </b>
            <Round
              key={i}
              game={game[0]}
              seed={session?.seed ?? 733}
              i={i}
              windowMs={game[4]}
              finish={(e) => {
                const rows = [...events, e];
                record(rows);
                if (!session) setPhase("feedback");
                else if (rows.length === game[3]) save(rows);
              }}
            />
          </>
        )}
        {phase === "feedback" && (
          <>
            <h3>
              {events[i - 1].blur
                ? "Interrupted"
                : events[i - 1].action === examples[k][i - 1] &&
                    events[i - 1].ms >= 100
                  ? "Correct"
                  : "Try again next round"}
            </h3>
            <p>
              Expected response ·{" "}
              {stimulus(game[0], 733, i - 1).options[examples[k][i - 1]] ??
                "Hold"}
            </p>
            <button
              className="btn"
              onClick={() => setPhase(i === 3 ? "ready" : "playing")}
            >
              Continue
            </button>
          </>
        )}
        {phase === "ready" && (
          <button disabled={busy} className="btn" onClick={start}>
            Start {game[3]} scored rounds
          </button>
        )}
        {phase === "saving" && "Saving report…"}
        {phase === "failed" && (
          <button className="btn" onClick={() => save(events)}>
            Retry save
          </button>
        )}
        {error && <p role="alert">{error}</p>}
      </section>
    </main>
  );
}
function Round({
  game,
  seed,
  i,
  windowMs,
  finish,
}: {
  game: string;
  seed: number;
  i: number;
  windowMs: number;
  finish: (e: Trial) => void;
}) {
  const [step, show] = useState(-1),
    [paused, pause] = useState(false);
  const stim = stimulus(game, seed, i),
    length = stim.preview?.length ?? 0;
  const ref = useRef<(a: number, d: string) => void>(() => {});
  useEffect(() => {
    const item = stimulus(game, seed, i);
    let frame = 0,
      timer = 0,
      onset = 0,
      done = false;
    function reply(action: number, device: string) {
      if (done) return;
      done = true;
      const elapsed = performance.now() - onset;
      const blur = action === -3;
      if (blur) {
        pause(true);
        return;
      }
      const timedOut = action === -1 || (onset > 0 && elapsed >= windowMs);
      finish({
        index: i,
        action: timedOut ? -1 : onset ? action : -2,
        device,
        ms: timedOut ? windowMs : onset ? Math.round(elapsed) : 0,
        blur: false,
      });
    }
    ref.current = reply;
    function display(j: number) {
      frame = requestAnimationFrame(() => {
        if (done) return;
        show(j);
        if (j < length) timer = window.setTimeout(() => display(j + 1), 650);
        else {
          onset = performance.now();
          timer = window.setTimeout(() => reply(-1, "none"), windowMs);
        }
      });
    }
    timer = window.setTimeout(() => display(0), item.delay);
    function key(e: KeyboardEvent) {
      if (
        !e.repeat &&
        /^[1-3]$/.test(e.key) &&
        Number(e.key) <= item.options.length
      )
        reply(Number(e.key) - 1, "keyboard");
    }
    function interrupt() {
      reply(-3, "none");
    }
    window.addEventListener("keydown", key);
    window.addEventListener("blur", interrupt);
    document.addEventListener("visibilitychange", interrupt);
    return () => {
      done = true;
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      window.removeEventListener("keydown", key);
      window.removeEventListener("blur", interrupt);
      document.removeEventListener("visibilitychange", interrupt);
    };
  }, [game, seed, i, finish, length, windowMs]);
  if (paused)
    return (
      <button
        className="btn"
        onClick={() =>
          finish({ index: i, action: -2, device: "none", ms: 0, blur: true })
        }
      >
        Interrupted · discard round and continue
      </button>
    );
  return (
    <>
      <div className="stimulus" aria-live="polite">
        {step < 0 ? (
          "·"
        ) : step === length ? (
          stim.label
        ) : stim.grid ? (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4,1fr)",
              fontSize: 24,
            }}
          >
            {Array.from({ length: 16 }, (_, j) => (
              <span
                key={j}
                className={
                  String(j + 1) === stim.preview![step] ? "selected" : ""
                }
              >
                {String(j + 1) === stim.preview![step] ? "◆ " : ""}
                {j + 1}
              </span>
            ))}
          </div>
        ) : (
          stim.preview![step]
        )}
      </div>
      <div className="row" style={{ justifyContent: "center" }}>
        {(step === length || !length) &&
          stim.options.map((o, j) => (
            <button
              key={o}
              className="btn"
              onClick={(e) =>
                ref.current(
                  j,
                  !e.detail
                    ? "keyboard"
                    : (e.nativeEvent as PointerEvent).pointerType === "touch"
                      ? "touch"
                      : "pointer",
                )
              }
            >
              {j + 1} · {o}
            </button>
          ))}
      </div>
    </>
  );
}
