"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock3,
  Lightbulb,
  LockKeyhole,
  Play,
  RotateCcw,
  Trophy,
  X,
} from "lucide-react";
import GameShelf, { GamePreview } from "./GameShelf";
import GameRound from "./GameRound";
import Studio from "./arcade/Studio";
import { catalog } from "./arcade/catalog";
import { games, freeGames, gameUrl, type GameName } from "@/lib/games";
import { reviewRun } from "@/lib/gameEngine";
import { post } from "@/lib/post";
import type { View, Trial } from "@/lib/types";

type Phase = "setup" | "playing" | "feedback" | "summary" | "saving" | "failed";
type Retry = {
  game: string;
  seed: number;
  rounds: number[];
  version: number;
  levels: number[];
};
const help: Record<GameName, string> = {
  "Signal Dock":
    "If you see →, choose right. Wait until the tile lights up. In timed games an early press counts as a false start.",
  "Dispatch Filter":
    "A plain triangle and a striped circle both fail the rule. In timed rounds, do nothing for either of them. In relaxed practice, choose Pass.",
  "Harbour Dispatcher":
    "A circle with a 6 means Circle during inspection but Even during loading. Check the rule on every round.",
  "Route Composer":
    "For B D A C and the route 1 → 2 → 4 → 3, take the first, second, fourth and third letters. That gives BDCA.",
  "Beacon Trail":
    "Follow the highlighted squares. If 13 lights up first, rule out any answer that starts with a different number.",
  "Cargo Equilibrium":
    "If two circles weigh 12, a single circle weighs 6. If a circle and a diamond total 13, the diamond weighs 7.",
  "Priority Grid":
    "A takes 3 hours and is due by hour 5. B takes 4 hours and is due by hour 8. A then B works. In reverse, A finishes at hour 7 and misses its deadline.",
  "Detail Scanner":
    "Compare three digits at a time. In 695733 and 698733 the third digits differ, so choose Different.",
  "Orbit Control":
    "For → ← → choose left. Keep your gaze in the middle, even when the outer arrows agree.",
  "Phase Relay":
    "With ← on screen, choose left for Direct and right for Reverse. Check the rule before looking at the arrow.",
  "Code Echo":
    "For 4, 5, 3 choose 3, 5, 4. Try saying each new digit before the ones you already remember.",
  "Update Queue":
    "Keep the last two digits in mind. If the stream ends in 2, 8, choose 2.",
  "Effort Sprint":
    "12 × 24 = 288. For roots, √230 ≈ 15.2. Fast, correct decisions earn up to 100 points each. Harder sums allow more thinking time. Errors and timeouts earn zero. Your score is the mean.",
};
function freshSeed(previous: number) {
  const seed = crypto.getRandomValues(new Uint32Array(1))[0];
  return seed === previous ? (seed + 1) >>> 0 : seed;
}
function navigate(name: string) {
  if (name) window.history.pushState(null, "", gameUrl(name));
  else window.history.replaceState(null, "", "/games");
  window.scrollTo(0, 0);
}

export default function Arcade({
  canRank,
  premium,
  local,
  retry,
}: {
  canRank: boolean;
  premium: boolean;
  local: boolean;
  retry?: Retry;
}) {
  const query = useSearchParams();
  const [group, filter] = useState("All games");
  const name = query.get("game");
  const game = games.find(([title]) => title === name);
  // Saved retries always use the original engine, seed and round indices.
  const classic = game && (query.get("classic") === "1" || query.has("retry"));
  const id =
    name === "Profile" ? "profile" : catalog.find((g) => g.name === name)?.id;
  if (id && !classic)
    return <Studio canRank={canRank} key={id} id={id} onNavigate={navigate} />;
  if (!game)
    return (
      <GameShelf
        premium={premium}
        local={local}
        group={group}
        filter={filter}
        onSelect={navigate}
      />
    );
  return (
    <Game
      key={game[0]}
      game={game}
      retry={query.has("retry") && retry?.game === game[0] ? retry : undefined}
      locked={!premium && games.indexOf(game) >= freeGames}
    />
  );
}

function Game({
  game,
  locked,
  retry,
}: {
  game: (typeof games)[number];
  locked: boolean;
  retry?: Retry;
}) {
  const router = useRouter();
  const [name, skill, description, total, windowMs] = game;
  const [phase, setPhase] = useState<Phase>(retry ? "playing" : "setup");
  const [count, setCount] = useState(3);
  const [pace, setTimed] = useState(false);
  const timed = name === "Effort Sprint" || pace;
  const [events, record] = useState<Trial[]>([]);
  const [session, setSession] = useState<View>();
  const [seed, setSeed] = useState(retry?.seed ?? 0);
  const [rounds, selectRounds] = useState<number[]>(retry?.rounds ?? []);
  const [error, err] = useState("");
  const [busy, wait] = useState(false);
  const lock = useRef(false);
  const active = !!session || timed;
  const n = session ? total : rounds.length;
  const i = events.length;
  const last = events.at(-1);
  const version =
    session?.version ?? (retry && retry.seed === seed ? retry.version : 3);
  const [levels, setLevels] = useState<number[] | undefined>(retry?.levels);
  const results = reviewRun(
    name,
    session?.seed ?? seed,
    events,
    version,
    active,
    levels,
  );
  const result = last && !session ? results.at(-1) : null;
  const missed = events
    .filter((_, j) => !results[j].correct)
    .map((e) => e.index);

  function practise(redo?: number[]) {
    err("");
    setLevels(
      redo ? results.filter((q) => !q.correct).map((q) => q.wins) : undefined,
    );
    setSession(undefined);
    if (!redo) setSeed(freshSeed(seed));
    selectRounds(redo ?? Array.from({ length: count }, (_, j) => j));
    record([]);
    setPhase("playing");
    window.scrollTo(0, 0);
  }
  async function start() {
    if (lock.current || locked) return;
    lock.current = true;
    wait(true);
    err("");
    try {
      const s: View = await post({ action: "play", game: name });
      setLevels(undefined);
      setSession(s);
      record([]);
      setPhase("playing");
      window.scrollTo(0, 0);
    } catch (e) {
      err((e as Error).message);
    } finally {
      wait(false);
      lock.current = false;
    }
  }
  async function save(rows: Trial[]) {
    if (!session || lock.current) return;
    lock.current = true;
    setPhase("saving");
    err("");
    try {
      await post({
        action: "finish",
        id: session.id,
        rev: session.rev,
        events: rows,
      });
      router.push("/reports/" + session.id);
    } catch (e) {
      err((e as Error).message);
      setPhase("failed");
    } finally {
      lock.current = false;
    }
  }
  function finish(e: Trial) {
    const rows = [...events, e];
    record(rows);
    if (!session) setPhase("feedback");
    else if (rows.length === total) void save(rows);
  }
  const scoredAction = locked ? (
    <Link className="btn alt" href="/pricing#premium">
      <LockKeyhole size={16} /> Premium scores
    </Link>
  ) : (
    <button disabled={busy} className="btn alt" onClick={start}>
      <Trophy size={16} />
      {busy ? "Starting…" : "Start " + total + " scored rounds"}
    </button>
  );
  return (
    <main className="wrap arcadeRoom stack">
      <div className="row spread">
        <div>
          <span className="eyebrow">{skill}</span>
          <h1>{name}</h1>
        </div>
        <button
          className="link"
          disabled={phase === "saving" || busy}
          onClick={() => navigate("")}
        >
          <ArrowLeft size={16} />
          Leave game
        </button>
      </div>
      {phase === "setup" && (
        <div className="arcadeSetup">
          <div className="panel gameGuide">
            <GamePreview name={name} />
            <div className="stack">
              <h2>How to play</h2>
              <p>{description}</p>
              <div className="gameHint">
                <b className="row">
                  <Lightbulb size={16} />
                  Example
                </b>
                <p>{help[name]}</p>
              </div>
            </div>
          </div>
          <div className="panel stack gameSettings">
            <h2>Practice</h2>
            <fieldset disabled={busy}>
              <legend>Number of rounds</legend>
              <div className="paceOptions">
                {[3, 6, 12].map((v) => (
                  <button
                    key={v}
                    aria-pressed={v === count}
                    onClick={() => setCount(v)}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset disabled={busy} hidden={name === "Effort Sprint"}>
              <legend>Pace</legend>
              <div className="paceOptions">
                {["Relaxed", "Timed"].map((label, j) => (
                  <button
                    key={label}
                    aria-pressed={timed === !!j}
                    onClick={() => setTimed(!!j)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </fieldset>
            <p>
              {timed
                ? "You have " + windowMs / 1000 + " seconds to respond."
                : "Take as long as you need."}{" "}
              Get an explanation after every round.
            </p>
            <button className="btn" disabled={busy} onClick={() => practise()}>
              <Play size={15} />
              Try {count} practice rounds
            </button>
            <div className="scoredOption stack">
              <b>Scored game</b>
              <p>
                {total} rounds · {windowMs / 1000}s per answer ·{" "}
                {locked ? "Premium report" : "Personal report"}
              </p>
              {scoredAction}
            </div>
          </div>
        </div>
      )}
      {phase === "playing" && (
        <section className="panel gamePlay stack">
          <div className="row spread gameProgress">
            <b>
              {session ? "Scored" : "Practice"} · {i + 1} of {n}
            </b>
            <small className="row">
              <Clock3 size={15} />
              {active ? windowMs / 1000 + "s per answer" : "Relaxed · No timer"}
            </small>
          </div>
          <div className="progress">
            <div style={{ width: (100 * i) / n + "%" }} />
          </div>
          <p>
            {name === "Dispatch Filter" && !active
              ? "Accept striped triangles only. Choose Pass for everything else."
              : description}
          </p>
          <GameRound
            key={(session?.id ?? seed) + "-" + i}
            game={name}
            seed={session?.seed ?? seed}
            index={session ? i : rounds[i]}
            version={version}
            wins={levels?.[i] ?? results.filter((q) => q.correct).length}
            timed={active}
            scored={!!session}
            windowMs={windowMs}
            finish={finish}
          />
        </section>
      )}
      {phase === "feedback" && result && last && (
        <section className="panel stack gameReview">
          <div className="row spread">
            <h2
              role="status"
              className={"row " + (result.correct ? "hit" : "miss")}
            >
              {result.correct ? <Check /> : <X />}
              {result.title}
              {result.points !== null && " · " + result.points + "/100"}
            </h2>
            <small>
              Practice · {i} of {n}
              {last.action >= 0 && timed ? " · " + last.ms + " ms" : ""}
            </small>
          </div>
          <div className="roundRecap">
            {result.item.preview?.join(" → ") ?? result.item.label}
          </div>
          <div className="gamePair">
            <div>
              <small>Your response</small>
              <strong>{result.given}</strong>
            </div>
            <div>
              <small>Correct response</small>
              <strong>{result.expected}</strong>
            </div>
          </div>
          <p>
            {result.early
              ? "Wait until the signal appears. Responses under 100 ms in timed rounds count as false starts. "
              : result.missed
                ? "The timer ran out. "
                : ""}
            {result.why}
          </p>
          <button
            className="btn"
            onClick={() => setPhase(i === n ? "summary" : "playing")}
          >
            Continue
            <ArrowRight size={16} />
          </button>
        </section>
      )}
      {phase === "summary" && (
        <div className="panel stack gameReview">
          <span className="eyebrow">Practice complete</span>
          <h2>
            {n - missed.length} of {n} correct
            {results[0]?.points != null &&
              " · " +
                Math.round(
                  results.reduce((sum, q) => sum + (q.points ?? 0), 0) / n,
                ) +
                "/100"}
          </h2>
          <p>
            {missed.length
              ? "Try the rounds you missed again, or start a fresh set."
              : "You got every round right. Try a fresh set or change the pace."}{" "}
            Practice stays out of your scored history.
          </p>
          <div className="row">
            {!!missed.length && (
              <button
                className="btn"
                disabled={busy}
                onClick={() => practise(missed)}
              >
                <RotateCcw size={16} />
                Retry mistakes
              </button>
            )}
            <button
              className={missed.length ? "btn alt" : "btn"}
              disabled={busy}
              onClick={() => practise()}
            >
              New practice set
            </button>
            <button
              className="link"
              disabled={busy}
              onClick={() => setPhase("setup")}
            >
              Change settings
            </button>
          </div>
          {scoredAction}
        </div>
      )}
      {phase === "saving" && <p role="status">Saving report…</p>}
      {phase === "failed" && (
        <button className="btn" onClick={() => save(events)}>
          Retry save
        </button>
      )}
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
    </main>
  );
}
