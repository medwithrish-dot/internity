"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Trophy } from "lucide-react";
import { catalog, timedIds } from "@/components/arcade/catalog";
import { recentResults } from "@/components/arcade/standings";
import s from "./board.module.css";
type Marks = {
  score: number | null;
  accuracy: number | null;
  ms: number | null;
  best: number | null;
  modes: Record<string, number>;
};
type Player = Marks & { rank: number | null; name: string; mine: boolean };
type BoardData = {
  state: "ok";
  signedIn: boolean;
  optedIn: boolean;
  name: string | null;
  rows: Player[];
  counts: Record<string, number>;
  self: Player | null;
};
type Snapshot = Marks & { counts: Record<string, number> };
const labels: Record<string, string> = {
  score: "Average score",
  accuracy: "Accuracy",
  ms: "Fastest response",
  best: "Personal best",
};
const fmt = (x: number | null, suffix = "") =>
  x == null ? "—" : Number(x.toFixed(2)) + suffix;
const toGame = (name: string) => "/games?game=" + encodeURIComponent(name);
function Radar({ marks }: { marks: Marks }) {
  const pt = (i: number, r: number) => [
    Number((160 + r * Math.sin((i * Math.PI) / 5)).toFixed(3)),
    Number((160 - r * Math.cos((i * Math.PI) / 5)).toFixed(3)),
  ];
  const polygon = (r: number) =>
    catalog.map((_, i) => pt(i, r).join(",")).join(" ");
  const values = catalog.map((g) => marks.modes[g.id]);
  return (
    <svg
      className={s.chart}
      role="img"
      aria-label="Rolling scores across the ten circuit games. Each numbered axis corresponds to the list."
      viewBox="0 0 320 320"
    >
      {[120, 90, 60, 30].map((r) => (
        <polygon key={r} points={polygon(r)} stroke="#c3d4f5" fill="#f3f8ff" />
      ))}
      {values.map((_, i) => (
        <line
          key={i}
          x1={160}
          y1={160}
          x2={pt(i, 120)[0]}
          y2={pt(i, 120)[1]}
          stroke="#c3d4f5"
        />
      ))}
      <polygon
        points={values.map((v, i) => pt(i, 1.2 * (v || 0)).join(",")).join(" ")}
        fill="#345dff33"
        stroke="#2546e9"
        strokeWidth={2.5}
        strokeLinejoin="round"
      />
      {values.map((v, i) => (
        <g key={i}>
          {v != null && (
            <circle
              cx={pt(i, v * 1.2)[0]}
              cy={pt(i, v * 1.2)[1]}
              r={4.5}
              fill="#2546e9"
              stroke="#fff"
              strokeWidth={2}
            />
          )}
          <text
            x={pt(i, 142)[0]}
            y={pt(i, 142)[1] + 5}
            fontWeight="700"
            textAnchor="middle"
            fontSize="14"
            fill="#3c5179"
          >
            {i + 1}
          </text>
        </g>
      ))}
    </svg>
  );
}
export default function Board({ game, sort }: { game: string; sort: string }) {
  const router = useRouter();
  const current = catalog.find((g) => g.id === game);
  const url = "/api/leaderboard?game=" + game + "&sort=" + sort;
  const [board, set] = useState<BoardData | null>();
  const [local, cache] = useState<Snapshot>();
  const [chosen, select] = useState<Player | null>(null);
  const [busy, wait] = useState(false),
    [failed, err] = useState(false);
  const [confirm, ask] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    const refresh = () => cache(recentResults(game) as Snapshot);
    void Promise.resolve().then(refresh);
    window.addEventListener("storage", refresh);
    fetch(url, { cache: "no-store", signal: controller.signal })
      .then((r) => r.json())
      .then((d) => {
        if (!controller.signal.aborted) set(d.state === "ok" ? d : null);
      })
      .catch(() => {
        if (!controller.signal.aborted) set(null);
      });
    return () => {
      controller.abort();
      window.removeEventListener("storage", refresh);
    };
  }, [url, game]);
  async function membership(action: string) {
    wait(true);
    err(false);
    try {
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action }),
      });
      const data = await response.json();
      if (!response.ok || data.state !== "ok") throw Error();
      set(data);
      select(null);
      ask(false);
    } catch {
      err(true);
    } finally {
      wait(false);
    }
  }
  const timed = !current || timedIds.includes(game);
  const ready = board?.optedIn;
  const me = ready ? board?.self : local;
  const counts = ready ? board!.counts : (local?.counts ?? {});
  const played = current
    ? counts[game] || 0
    : Object.values(counts).reduce((a, b) => a + b, 0);
  const goal = current ? 3 : 30;
  const next =
    current ??
    catalog.find((g) => !counts[g.id] || counts[g.id] < 3) ??
    catalog[0];
  const marks = chosen ?? me;
  const rows = board?.rows ?? [];
  const mine = board?.self;
  const visible =
    mine?.rank && !rows.some((r) => r.mine) ? [...rows, mine] : rows;
  return (
    <main className={s.page}>
      <Link href="/games" className="link">
        <ArrowLeft size={15} />
        All games
      </Link>
      <div className={s.intro}>
        <div>
          <span className="eyebrow">
            <Trophy size={16} /> Practice circuit
          </span>
          <h1>Leaderboard</h1>
          <Link className="link" href="/games/daily">Daily Challenge standings →</Link>
          <p>
            Each game uses your last three completed runs. Finish three in all
            ten games to rank overall.
          </p>
        </div>
        <Link className="btn" href={toGame(next.name)}>
          Play {next.name} <ArrowUpRight size={16} />
        </Link>
      </div>
      <section className={s.card}>
        <div className={s.filters}>
          <label>
            Game
            <select
              value={game}
              onChange={(e) =>
                router.push(
                  "/games/leaderboard?game=" + e.target.value + "&sort=" + sort,
                )
              }
            >
              <option value="overall">Overall · 10 games</option>
              {catalog.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            Rank by
            <select
              value={sort}
              onChange={(e) =>
                router.push(
                  "/games/leaderboard?game=" + game + "&sort=" + e.target.value,
                )
              }
            >
              {Object.keys(labels)
                .filter((k) => timed || k !== "ms")
                .map((k) => (
                  <option key={k} value={k}>
                    {!current && k === "best"
                      ? "Average of best scores"
                      : labels[k]}
                  </option>
                ))}
            </select>
          </label>
        </div>
        <div className={s.banner}>
          <div>
            <strong>
              {ready ? board?.name : "On this browser"} · {played}/{goal} runs
            </strong>
            <progress
              value={played}
              max={goal}
              aria-label="Completed runs towards a full average"
            />
          </div>
          <div>
            <small>Average / 100</small>
            <strong>{fmt(me?.score ?? null)}</strong>
          </div>
          <div>
            <small>Accuracy</small>
            <strong>{fmt(me?.accuracy ?? null, "%")}</strong>
          </div>
          {timed && (
            <div>
              <small>Correct presses</small>
              <strong>{fmt(me?.ms ?? null, " ms")}</strong>
            </div>
          )}
          <div>
            <small>{current ? "Best run" : "Mean best"}</small>
            <strong>{fmt(me?.best ?? null)}</strong>
          </div>
        </div>
        <div aria-live="polite">
          {board === undefined ? (
            <p>Loading standings…</p>
          ) : !board ? (
            <p>
              Public rankings are offline. Keep practising to build your
              three-run averages on this browser.
            </p>
          ) : (
            <>
              {visible.length ? (
                <div className={s.table}>
                  <table>
                    <caption>
                      {current?.name ?? "Overall"} · top 50
                      {!current ? " · select a player to see their chart" : ""}
                    </caption>
                    <thead>
                      <tr>
                        <th>Rank</th>
                        <th>Player</th>
                        <th>Score</th>
                        <th>Accuracy</th>
                        {timed && <th>Response</th>}
                        <th>{current ? "Best" : "Mean best"}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {visible.map((row) => (
                        <tr
                          key={row.name}
                          className={row.mine ? s.you : undefined}
                        >
                          <td>{row.rank}</td>
                          <td>
                            {current ? (
                              row.name
                            ) : (
                              <button
                                className="link"
                                aria-pressed={row.name === chosen?.name}
                                onClick={() => select(row)}
                              >
                                {row.name}
                              </button>
                            )}
                            {row.mine && " · You"}
                          </td>
                          <td>{fmt(row.score)}</td>
                          <td>{fmt(row.accuracy, "%")}</td>
                          {timed && <td>{fmt(row.ms, " ms")}</td>}
                          <td>{fmt(row.best)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p>No qualifying players yet for this ranking.</p>
              )}
              {!ready ? (
                <div className={s.join}>
                  <p>
                    Joining makes your scores, accuracy, response times and
                    skill chart public under a random player name. Only future
                    completed circuit games count. Leave to erase your
                    leaderboard history.
                  </p>
                  {board.signedIn ? (
                    <button
                      className="btn alt"
                      disabled={busy}
                      onClick={() => membership("join")}
                    >
                      Join leaderboard
                    </button>
                  ) : (
                    <Link
                      className="link"
                      href="/login?next=/games/leaderboard"
                    >
                      Sign in to join
                    </Link>
                  )}
                </div>
              ) : (
                <div className={s.join}>
                  <p>
                    {confirm
                      ? "Leaving deletes your public scores, rank and player name. Browser practice stays on this device."
                      : "Your public averages count completed runs since you joined. Private browser results stay separate."}
                  </p>
                  {confirm ? (
                    <>
                      <button
                        className="link"
                        disabled={busy}
                        onClick={() => membership("leave")}
                      >
                        Delete ranking and leave
                      </button>
                      <button className="link" onClick={() => ask(false)}>
                        Cancel
                      </button>
                    </>
                  ) : (
                    <button className="link" onClick={() => ask(true)}>
                      Leave leaderboard
                    </button>
                  )}
                </div>
              )}
              {failed && (
                <p role="alert">
                  Couldn’t confirm the change. Refresh to check your status.
                </p>
              )}
            </>
          )}
        </div>
      </section>
      {!current ? (
        <section className={s.card}>
          <div className="row spread">
            <h2>
              {chosen ? chosen.name : "Your circuit"} ·{" "}
              {played === 30 || chosen ? "Last three" : "Progress"}
            </h2>
            {chosen && (
              <button className="link" onClick={() => select(null)}>
                Back to my chart
              </button>
            )}
          </div>
          <div className={s.grid}>
            <Radar
              marks={
                marks ?? {
                  modes: {},
                  score: null,
                  ms: null,
                  best: null,
                  accuracy: null,
                }
              }
            />
            <div>
              {catalog.map((g, i) => (
                <Link
                  className={s.line}
                  key={g.id}
                  href={"/games/leaderboard?game=" + g.id}
                >
                  <b>{i + 1}</b>
                  <span>{g.name}</span>
                  {!chosen && <small>{counts[g.id] ?? 0}/3</small>}
                  <strong>{fmt(marks?.modes[g.id] ?? null)}</strong>
                </Link>
              ))}
            </div>
          </div>
          <small>
            Each axis shows practice points out of 100. A dash means unplayed.
            Averages are provisional until all required runs are complete.
          </small>
        </section>
      ) : (
        <Link className="link" href="/games/leaderboard">
          Overall standings and skill chart →
        </Link>
      )}
      <details className={s.rules}>
        <summary>How scores and ties work</summary>
        <p>
          Each finished run has equal weight in its game. Overall, each of the
          ten game averages counts for one tenth. Best tracks your highest
          single score in each game separately from the rolling average.
        </p>
        <p>
          Accuracy counts correct decisions, cleared memory levels or pin hits.
          In Daybreak only scored predictions count. In Air Reserve a perfect
          decision sequence counts even if the balloon bursts.
        </p>
        <p>
          Lower reaction times win. We average the correct key or tap times in
          each run and then average three runs. Holding still counts for
          accuracy only. The overall speed ranking uses Signal Dock, Dispatch
          Filter and Harbour Dispatcher. A missing timed response in any
          required run leaves speed unranked.
        </p>
        <p>
          Equal results are ordered by average points, then accuracy. Remaining
          ties share a rank. The server checks submitted round data. These are
          informal practice results across round lengths, not verified aptitude
          scores.
        </p>
      </details>
    </main>
  );
}
