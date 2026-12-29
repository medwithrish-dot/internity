"use client";
import Link from "next/link";
import { useState, useEffect, useRef, useCallback } from "react";
import { ArrowLeft, ArrowRight, Trophy, Timer } from "lucide-react";
import {
  cue,
  duration,
  play,
  expire,
  pinAngle,
  pumpRisk,
  freshRun,
  type Run,
  type Mode,
  modeFor,
  scoreRun,
  type DailyBoard,
  type Move,
} from "@/lib/dailyGame";
import { dailyBoard, startDaily, finishDaily } from "./actions";
import s from "./daily.module.css";

import { Balloon, Dial } from "./Targets";
import { polygon } from "@/components/arcade/art";

function Breakdown({ mode, result: r }: { mode: Mode; result: Result }) {
  const count = r.hits + r.misses;
  const accuracy = Math.round((100 * r.hits) / Math.max(1, count)) + "%";
  let stats: (string | number)[][], advice: string;
  if (mode.id === "balloon") {
    stats = [
      ["Banked balloons", r.hits],
      ["Bursts", r.misses],
      ["Time lost", +(Math.round((duration - r.until) / 100) / 10) + " s"],
      ["Points lost", r.lost],
    ];
    advice = r.pumps
      ? "You had " +
        10 * r.pumps +
        " points on the last balloon. Bank before the clock runs out."
      : r.misses
        ? "Check the risk before each pump. At 50 points with a 20% burst risk, one more pump then banking is worth 0.8 × 60 = 48 on average. Banking 50 keeps the points and the time."
        : "You avoided every burst. The first two pumps on each balloon are safe, so bank at least 20 when time allows.";
  } else if (mode.id === "safe") {
    stats = [
      ["Pins set", r.hits],
      ["Resets", r.misses],
      ["Early", r.misses - r.late],
      ["Late", r.late],
    ];
    advice = !r.misses
      ? "You kept the sequence intact. Aim for level " +
        (r.score + 1) +
        " next time."
      : r.late * 2 > r.misses
        ? "Most misses came after the arc. Try pressing just as the marker enters the mint section."
        : r.late * 2 < r.misses
          ? "Most misses came before the arc. Watch a full turn, then let the marker travel a little further."
          : "Watch a complete turn on a tricky pin. Its speed pattern repeats until you press.";
  } else {
    stats = [
      ["Accuracy", accuracy],
      ["Median time", r.median === null ? "—" : r.median + " ms"],
      ["Correct", r.hits + " / " + count],
      ["After a miss", r.afterMiss ? r.recovered + " / " + r.afterMiss : "—"],
    ];
    advice = r.wrongHolds
      ? "You pressed on " +
        r.wrongHolds +
        " solo " +
        (r.wrongHolds === 1 ? "arrow" : "arrows") +
        ". Check for the outer arrows first. Waiting on a solo arrow earns the full 100."
      : r.falseStarts
        ? "You had " +
          r.falseStarts +
          " responses under 100 ms. Wait for the cue before pressing."
        : r.timedOut > 0
          ? "You ran out of time on " +
            r.timedOut +
            " " +
            (r.timedOut === 1 ? "cue" : "cues") +
            ". Rest your fingers on 1 and 0 so you can answer as soon as you recognise the cue."
          : r.misses
            ? "After a miss, the next cue counts twice. Focus on getting that next response right before picking up speed."
            : "You got every cue right. Try to keep that accuracy as you lower your median response time.";
  }
  return (
    <div className={s.report}>
      <dl>
        {stats.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <p>
        {mode.id === "signal" && r.misses > 0 && (
          <strong>
            Time lost to misses · {Math.round((duration - r.until) / 100) / 10}{" "}
            s.{" "}
          </strong>
        )}
        {advice}
      </p>
    </div>
  );
}
type Prompt = ReturnType<typeof cue>;
function Face({ q }: { q: Prompt }) {
  if (q.cells)
    return (
      <div
        className={s.arrows}
        role="img"
        aria-label={q.cells
          .map((d) => ["left", "right", "blank"][d])
          .join(", ")}
      >
        {q.cells.map((d, i) => (
          <span key={i} data-blank={d === 2}>
            {d === 2 ? null : d ? (
              <ArrowRight strokeWidth={4} />
            ) : (
              <ArrowLeft strokeWidth={4} />
            )}
          </span>
        ))}
      </div>
    );
  if (q.shape)
    return (
      <span
        role="img"
        aria-label={q.face}
        className={s.parcel}
        data-shape={q.shape}
        data-fill={q.fill}
      />
    );
  if (q.sides)
    return (
      <svg
        className={s.poly}
        viewBox="0 0 100 100"
        role="img"
        aria-label="Polygon"
        dangerouslySetInnerHTML={{ __html: polygon(q.sides, q.irregular) }}
      />
    );
  return <div className={s.face}>{q.face}</div>;
}
function buttonsFor(mode: Mode, q: Prompt) {
  return mode.id === "switch" && q.top === false
    ? ["Irregular", "Regular"]
    : mode.buttons;
}
function formatScore(mode: Mode, score: number) {
  return mode.id === "safe"
    ? "Level " + score
    : mode.id === "balloon"
      ? score + " banked"
      : score + " / 100";
}
function Intro({ day, mode }: { day: string; mode: Mode }) {
  const q = cue(day, -1);
  return (
    <>
      <p>{mode.rule}</p>
      {mode.limit ? (
        <div className={s.sample}>
          <span>Example · {q.tag}</span>
          <Face q={q} />
          <b>
            {q.answer === -1
              ? "Wait without pressing"
              : "Choose " + buttonsFor(mode, q)[q.answer]}
          </b>
        </div>
      ) : (
        <div className={s.stage}>
          {mode.id === "safe" ? (
            <Dial angle={55} target={57} width={70} level={1} pin={1} />
          ) : (
            <Balloon
              pumps={2}
              risk={pumpRisk({ ...freshRun(day), pumps: 2 })}
            />
          )}
        </div>
      )}
      <p>
        {mode.id === "balloon"
          ? "A burst costs 10 seconds and the unbanked points."
          : mode.id === "safe"
            ? "Your highest level counts. A miss resets the set without taking time off the clock."
            : mode.limit / 1000 +
              " s per cue · Up to 100 for speed and accuracy."}
      </p>
      <details className={s.tips}>
        <summary>Controls and scoring</summary>
        <p>
          {mode.id === "balloon"
            ? "Press 1 to pump or 0 to bank. Your first two pumps are safe. The risk on screen applies to your next pump. Only banked points count."
            : mode.id === "safe"
              ? "Tap Stop or press 1 or Space. Each set has 15 levels. A miss returns you to the first level of that set. The patterns repeat until you clear the set. Level 1 in the second set counts as level 16."
              : "Tap a choice or use 1 and 0. A correct press in 100–220 ms earns 100. Slower answers earn fewer points. Early, late or incorrect responses score zero. The next cue after a miss counts twice in your average."}{" "}
          {mode.id === "signal" ? "A correct hold earns 100." : ""}
        </p>
      </details>
      <p className={s.note}>
        <strong>One attempt · Unlimited lives</strong>
        <br />
        Leaving or reloading ends your attempt. Your regular rankings stay
        separate.
      </p>
    </>
  );
}
type Active = {
  start: number;
  ticket: string | null;
  moves: Move[];
  state: Run;
};
function LiveGame({ session, end }: { session: Active; end: () => void }) {
  const [frame, setFrame] = useState(() => ({ ...session.state, ms: 0 }));
  const {
    mode,
    day,
    at,
    ms,
    score,
    note,
    ok,
    pins,
    patterns,
    hits,
    misses,
    pumps,
  } = frame;
  const waiting = ms < at,
    pin = patterns[pins],
    q = cue(day, hits + misses);
  const safe = mode.id === "safe",
    balloon = mode.id === "balloon";
  const draw = useCallback(
    (side?: number) => {
      const { state, moves, start } = session;
      const now = Math.floor(performance.now() - start);
      expire(state, now);
      if (side !== undefined && play(state, now, side)) moves.push([now, side]);
      if (now >= state.until) {
        end();
        return;
      }
      setFrame({ ...state, ms: now });
    },
    [session, end],
  );
  useEffect(() => {
    let id = 0,
      lastFrame = -Infinity;
    function advance(now: number) {
      if (
        safe ||
        now - lastFrame >= (balloon ? 80 : 30) ||
        (lastFrame < session.start + session.state.at &&
          now >= session.start + session.state.at)
      ) {
        draw();
        lastFrame = now;
      }
      id = requestAnimationFrame(advance);
    }
    function key(e: KeyboardEvent) {
      if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
      const side =
        e.key === "1" || e.key === "ArrowLeft" || (safe && e.key === " ")
          ? 0
          : e.key === "0" || e.key === "ArrowRight"
            ? 1
            : -1;
      if (side !== -1) {
        e.preventDefault();
        draw(side);
      }
    }
    const check = () => draw();
    id = requestAnimationFrame(advance);
    window.addEventListener("keydown", key);
    document.addEventListener("visibilitychange", check);
    // Background tabs may not receive animation frames at the final deadline.
    const timeout = window.setTimeout(
      check,
      Math.max(0, session.start + frame.until - performance.now() + 5),
    );
    return () => {
      clearTimeout(timeout);
      cancelAnimationFrame(id);
      window.removeEventListener("keydown", key);
      document.removeEventListener("visibilitychange", check);
    };
  }, [draw, safe, balloon, frame.until, session]);
  const left = Math.max(0, frame.until - ms),
    seconds = Math.ceil(left / 1000);
  const buttons = buttonsFor(mode, q);
  return (
    <>
      <div className="row spread">
        <span className="eyebrow">Daily Challenge</span>
        <span className={s.clock} role="timer">
          <Timer size={18} />
          {Math.floor(seconds / 60) +
            ":" +
            String(seconds % 60).padStart(2, "0")}
        </span>
      </div>
      <h1>{mode.title}</h1>
      <progress max={duration} value={left} aria-label="Time remaining" />
      <div className={s.status}>
        <b>
          {safe
            ? "Best · Level " + Math.max(score, 1)
            : formatScore(mode, score)}
        </b>
        <span>
          {hits} {safe ? "pins" : balloon ? "banked" : "correct"}
        </span>
        <span>
          {misses} {safe ? "resets" : balloon ? "bursts" : "missed"}
        </span>
      </div>
      <div className={s.stage}>
        {safe ? (
          <>
            <span className={s.change} data-hit={ok}>
              {waiting
                ? note
                : "Set " +
                  (frame.sets + 1) +
                  " · " +
                  (pins % 2 ? "Anticlockwise" : "Clockwise")}
            </span>
            <Dial
              angle={pinAngle(frame, ms)}
              target={pin.target}
              width={pin.width}
              level={pin.level}
              pin={(pins % 2) + 1}
            />
          </>
        ) : balloon ? (
          <>
            <span className={s.change} data-hit={ok}>
              {note || "Ready"}
            </span>
            <Balloon pumps={pumps} risk={pumpRisk(frame)} />
          </>
        ) : waiting ? (
          <span className={s.change} data-hit={ok}>
            {note || "Get ready"}
          </span>
        ) : (
          <>
            <b>{q.tag}</b>
            <Face q={q} />
            <progress
              max={mode.limit}
              value={Math.max(0, mode.limit - ms + at)}
              aria-label="Cue time remaining"
            />
          </>
        )}
      </div>
      <div className={s.buttons}>
        {buttons.map((label, i) => (
          <button
            key={i}
            type="button"
            disabled={waiting || (balloon && i === 1 && !pumps)}
            onClick={() => draw(i)}
          >
            <kbd>{i ? "0" : "1"}</kbd>
            {waiting && mode.id === "switch" ? "Wait" : label}
          </button>
        ))}
      </div>
      <p>{mode.rule}</p>
    </>
  );
}

type Info = Awaited<ReturnType<typeof dailyBoard>>;
type Result = NonNullable<ReturnType<typeof scoreRun>>;
function Rankings({ board, mode }: { board: DailyBoard; mode: Mode }) {
  const { table, me, percentile } = board;
  const [count, more] = useState(20);
  return (
    <section className={s.board}>
      <div className="row spread">
        <h2>Daily leaderboard</h2>
        <span>
          {table.length} {table.length === 1 ? "player" : "players"}
        </span>
      </div>
      {me && (
        <div className={s.mine}>
          <strong>
            Your rank · #{me.rank} of {table.length}
          </strong>
          <p>
            {percentile === null ? (
              "Your percentile will appear when another player finishes."
            ) : (
              <>
                Percentile · <b>{percentile}%</b>. Ties share a rank and count
                half towards your percentile.
              </>
            )}
          </p>
        </div>
      )}
      {table.length ? (
        <>
          <table>
            <thead>
              <tr>
                <th>Rank</th>
                <th>Player</th>
                <th>
                  {mode.id === "safe"
                    ? "Best level"
                    : mode.id === "balloon"
                      ? "Banked"
                      : "Score / 100"}
                </th>
              </tr>
            </thead>
            <tbody>
              {table.slice(0, count).map((r, i) => (
                <tr key={i} data-you={r.mine}>
                  <td>
                    {r.rank === 1 ? (
                      <Trophy size={17} aria-label="First" />
                    ) : (
                      "#" + r.rank
                    )}
                  </td>
                  <td>{r.mine ? "You" : r.name}</td>
                  <td>{r.score}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {table.length > count && (
            <button className="link" onClick={() => more(count + 40)}>
              Show more
            </button>
          )}
        </>
      ) : (
        <p>Today’s board is open. Finish the round to set the first score.</p>
      )}
    </section>
  );
}
const recordKey = "internity.daily.result.v2";
export default function Daily({ initial }: { initial: Info }) {
  const { day } = initial;
  const mode = modeFor(day);
  const [board, rank] = useState(initial.board);
  const [phase, change] = useState<
    "ready" | "starting" | "playing" | "saving" | "done"
  >(initial.played ? "done" : "ready");
  const [result, update] = useState<Result | null>(null);
  const [error, warn] = useState("");
  const [refreshing, checking] = useState(false);
  const run = useRef<Active | null>(null);
  const [active, setActive] = useState<Active | null>(null);
  const playing = phase === "playing";
  useEffect(() => {
    if (!initial.played) return;
    const frame = requestAnimationFrame(() => {
      try {
        const record = JSON.parse(localStorage.getItem(recordKey) || "null");
        if (
          record?.day === day &&
          (initial.board
            ? initial.board.me?.name === record.player &&
              initial.board.me?.score === record.score
            : !record.player) &&
          Number.isInteger(record.hits) &&
          Number.isInteger(record.misses) &&
          Number.isInteger(record.score)
        )
          update(record);
      } catch {}
    });
    return () => cancelAnimationFrame(frame);
  }, [day, initial.board, initial.played]);
  async function begin() {
    if (phase !== "ready") return;
    change("starting");
    warn("");
    try {
      const start = await (navigator.locks
        ? navigator.locks.request("internity-daily-" + day, () =>
            startDaily(day),
          )
        : startDaily(day));
      if (start.error) {
        warn(start.error);
        change("ready");
        return;
      }
      run.current = {
        start: performance.now(),
        ticket: start.ticket ?? null,
        moves: [],
        state: freshRun(day),
      };
      setActive(run.current);
      change("playing");
      window.scrollTo(0, 0);
    } catch {
      warn("Start interrupted. Reload to check today’s status.");
      change("ready");
    }
  }
  const end = useCallback(async () => {
    const session = run.current;
    if (!session) return;
    run.current = null;
    setActive(null);
    const summary = scoreRun(day, session.moves);
    if (!summary) {
      warn("No answers recorded. Your attempt has ended.");
      change("done");
      return;
    }
    update(summary);
    let player: string | undefined;
    if (session.ticket) {
      change("saving");
      const next = await finishDaily(day, session.ticket, session.moves).catch(
        () => null,
      );
      if (next) {
        rank(next);
        player = next.me?.name;
      } else
        warn(
          "We couldn’t confirm this score on the daily board. Check the standings again.",
        );
    }
    if (!session.ticket || player) {
      try {
        localStorage.setItem(
          recordKey,
          JSON.stringify({ day, player, ...summary }),
        );
      } catch {
        warn("This browser couldn’t save your score.");
      }
    }
    change("done");
  }, [day]);
  async function refresh() {
    checking(true);
    try {
      const data = await dailyBoard();
      if (data.day !== day) {
        window.location.reload();
        return;
      }
      if (data.board) {
        rank(data.board);
        if (data.played) change("done");
        warn("");
      } else warn("Rankings are unavailable right now.");
    } catch {
      warn("Check your connection and refresh the board.");
    } finally {
      checking(false);
    }
  }
  return (
    <main className={s.shell}>
      <div className="row spread">
        <Link className="link" href="/games">
          <ArrowLeft size={15} /> Games
        </Link>
        <span>{day.split("-").reverse().join(" / ")}</span>
      </div>
      <section className={s.card}>
        {playing && active ? (
          <LiveGame session={active} end={end} />
        ) : (
          <>
            <div className="row spread">
              <span className="eyebrow">Daily Challenge</span>
              <span className={s.clock}>
                <Timer size={18} />
                {phase === "ready" ? "2:00" : "One attempt"}
              </span>
            </div>
            <h1>{mode.title}</h1>
            {phase === "ready" || phase === "starting" ? (
              <>
                <Intro day={day} mode={mode} />
                <p className={s.note}>
                  {board
                    ? "Scores use daily aliases. Guests play once per browser."
                    : "offline" in initial && initial.offline
                      ? "We can’t confirm your attempt. Refresh standings before starting."
                      : "Your score is saved in this browser."}{" "}
                  Resets at midnight UK time.
                </p>
                <button
                  className="btn"
                  disabled={
                    phase !== "ready" ||
                    (!board && "offline" in initial && !!initial.offline)
                  }
                  onClick={begin}
                >
                  {phase === "starting"
                    ? "Starting…"
                    : "Start 2-minute challenge"}
                </button>
              </>
            ) : (
              <>
                <h2>
                  {phase === "saving"
                    ? "Checking your score…"
                    : result || board?.me
                      ? "Daily attempt complete"
                      : "Today’s attempt used"}
                </h2>
                {(result || board?.me) && (
                  <strong className={s.score}>
                    {formatScore(mode, result?.score ?? board?.me?.score ?? 0)}
                  </strong>
                )}
                {result && <Breakdown mode={mode} result={result} />}
                {!result && !board?.me && (
                  <p>
                    If you’re playing in another tab, finish there to see your
                    score. Reloading or leaving ends your attempt.
                  </p>
                )}
                <p>
                  Come back after midnight UK time for a new game. Your regular
                  rankings are unchanged.
                </p>
                <Link
                  className="link"
                  href={"/games?game=" + encodeURIComponent(mode.title)}
                >
                  Practise {mode.title} →
                </Link>
              </>
            )}
          </>
        )}
        {error && <p role="status">{error}</p>}
      </section>
      {!playing && phase !== "starting" && (
        <>
          {board ? (
            <Rankings board={board} mode={mode} />
          ) : (
            <section className={s.board}>
              <h2>Daily leaderboard</h2>
              <p>
                Shared rankings are offline. Keep playing for a personal score.
              </p>
            </section>
          )}
          <button
            className="link"
            onClick={refresh}
            disabled={refreshing || phase === "saving"}
          >
            {refreshing ? "Updating…" : "Refresh standings"}
          </button>
        </>
      )}
    </main>
  );
}
