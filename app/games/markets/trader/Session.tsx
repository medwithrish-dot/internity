"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Pause,
  Play,
  RotateCcw,
  Check,
  X,
  Lightbulb,
  Delete,
} from "lucide-react";
import {
  drills,
  makeCards,
  makeSignals,
  signalMark,
  type Drill,
  type Signal,
  type Card,
} from "./rounds";
import s from "./trader.module.css";

type Mark = { title: string; detail: string; score: number; notes: string[] };
type Run = { cards: Card[]; jobs: Signal[]; timed: boolean };
const average = (marks: Mark[]) =>
  Math.round(
    marks.reduce((n, m) => n + m.score, 0) / Math.max(1, marks.length),
  );

function useClock(active: boolean) {
  const [ms, setMs] = useState(0),
    [frozen, freeze] = useState<number | null>(null);
  const start = useRef(0);
  const paused = frozen !== null;
  const now = useCallback(
    () => frozen ?? Math.max(0, performance.now() - start.current),
    [frozen],
  );
  const pause = useCallback(() => {
    if (active && !paused) freeze(now());
  }, [active, paused, now]);
  const resume = useCallback(() => {
    if (frozen !== null) {
      start.current = performance.now() - frozen;
      freeze(null);
    }
  }, [frozen]);
  useEffect(() => {
    start.current = performance.now();
    window.scrollTo(0, 0);
  }, []);
  useEffect(() => {
    if (!active || paused) return;
    const timer = window.setInterval(() => setMs(now()), 25);
    const onHide = () => {
      if (document.hidden) pause();
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !e.repeat) pause();
    };
    document.addEventListener("visibilitychange", onHide);
    window.addEventListener("blur", pause);
    window.addEventListener("keydown", key);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", onHide);
      window.removeEventListener("blur", pause);
      window.removeEventListener("keydown", key);
    };
  }, [active, paused, pause, now]);
  return { ms, paused, pause, resume, now };
}
function Hold({ resume }: { resume: () => void }) {
  return (
    <div className={s.hold}>
      <h2>Game paused</h2>
      <button className="btn" autoFocus onClick={resume}>
        <Play size={16} /> Resume
      </button>
    </div>
  );
}
function controls(e: KeyboardEvent) {
  return !e.altKey && !e.ctrlKey && !e.metaKey && !e.repeat && !e.isComposing;
}
function Round({
  card,
  mode,
  n,
  total,
  save,
}: {
  card: Card;
  mode: Drill;
  n: number;
  total: number;
  save: (row: Mark) => void;
}) {
  const [mark, result] = useState<Mark | null>(null);
  const [typed, write] = useState("");
  const [hints, hint] = useState(0);
  const done = useRef(false);
  const clock = useClock(!mark);
  const { now, paused } = clock;
  const time = clock.ms - card.lead,
    live = time >= 0;
  const digits = card.stream;
  const reveal = digits ? Math.floor((clock.ms - 350) / 650) : -1;
  const shown =
    digits &&
    reveal >= 0 &&
    reveal < digits.length &&
    (clock.ms - 350) % 650 < 505
      ? digits[reveal]
      : "";
  const left = Math.max(0, card.ms - Math.max(0, time));
  const binary = card.choices.length === 2;
  const submit = useCallback(
    (input: string) => {
      const elapsed = now() - card.lead;
      if (done.current || paused || elapsed < 0) return;
      done.current = true;
      const expired = card.ms > 0 && elapsed >= card.ms;
      const ok = !expired && input === card.answer;
      const score = ok ? 100 : 0;
      const detail =
        (expired ? "Time up" : "You chose " + input) +
        " · Answer " +
        card.answer +
        (expired ? "" : " · " + (elapsed / 1000).toFixed(2) + " s");
      result({ score, detail, title: card.prompt, notes: card.notes });
    },
    [now, card, paused],
  );
  const digit = useCallback(
    (key: string) => {
      if (!digits || paused || done.current || now() < card.lead) return;
      if (key === "Backspace") write((v) => v.slice(0, -1));
      else if (key === "Enter" && typed.length === digits.length) submit(typed);
      else if (/^\d$/.test(key))
        write((v) => (v.length < digits.length ? v + key : v));
    },
    [digits, now, card, typed, submit, paused],
  );
  useEffect(() => {
    if (mark || paused) return;
    if (card.ms) {
      const timeout = window.setTimeout(
        () => submit(""),
        Math.max(0, card.lead + card.ms - now()) + 1,
      );
      return () => clearTimeout(timeout);
    }
  }, [card, paused, mark, now, submit]);
  useEffect(() => {
    if (mark || paused || !live) return;
    const key = (e: KeyboardEvent) => {
      if (!controls(e)) return;
      if (digits) {
        if (e.key === "Enter" && e.target instanceof HTMLButtonElement) return;
        if (/^\d$/.test(e.key) || e.key === "Backspace" || e.key === "Enter") {
          e.preventDefault();
          digit(e.key);
        }
        return;
      }
      const i = (binary ? ["1", "0"] : ["1", "2", "3", "4"]).indexOf(e.key);
      if (i >= 0) {
        e.preventDefault();
        submit(card.choices[i]);
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [mark, paused, live, card, submit, digit, binary, digits]);
  if (paused) return <Hold resume={clock.resume} />;
  const isSum = card.prompt === "Is the sum correct?";
  return (
    <>
      <div className={s.hud}>
        <b>
          Round {n + 1} / {total}
        </b>
        <span role="timer">
          {mark
            ? mark.score + "/100"
            : !live
              ? digits
                ? "Watch"
                : "Ready"
              : card.ms
                ? (left / 1000).toFixed(1) + " s"
                : "Untimed"}
        </span>
        {!mark && (
          <button onClick={clock.pause}>
            <Pause size={14} /> Pause
          </button>
        )}
      </div>
      <div className={s.track}>
        <i
          style={{
            width: (!live || !card.ms ? 100 : (100 * left) / card.ms) + "%",
          }}
        />
      </div>
      <section
        className={s.scene}
        data-phase={mark ? "review" : live ? "answer" : "preview"}
      >
        <h2 className={mode === "estimate" ? s.product : undefined}>
          {card.prompt}
        </h2>
        {!mark && (
          <>
            {!live && !digits && <div className={s.cue}>+</div>}
            {digits && !live && (
              <div className={s.cue} aria-live="polite">
                {clock.ms < 350 ? "·" : shown}
              </div>
            )}
            {live && mode === "shapes" && (
              <div className={s.shapeRow}>
                <i
                  role="img"
                  aria-label={card.answer}
                  data-symbol={card.answer}
                  style={{ gridColumn: (card.offset ?? 0) + 1 }}
                />
              </div>
            )}
            {live && card.code && <div className={s.code}>{card.code}</div>}
            {live && card.pattern && (
              <div className={s.dual}>
                <div data-active={isSum}>
                  <small>{isSum ? "Check sum" : "Ignore"}</small>
                  {card.sum}
                </div>
                <div data-active={!isSum}>
                  <small>{!isSum ? "Compare" : "Ignore"}</small>
                  {card.pattern.map((row, i) => (
                    <span key={i}>{row}</span>
                  ))}
                </div>
              </div>
            )}
            {live && digits && (
              <>
                <output className={s.code}>
                  {typed.padEnd(digits.length, "·")}
                </output>
                <div className={s.keypad}>
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((d) => (
                    <button key={d} onClick={() => digit(String(d))}>
                      {d}
                    </button>
                  ))}
                  <button
                    aria-label="Delete last digit"
                    onClick={() => digit("Backspace")}
                  >
                    <Delete size={20} />
                  </button>
                  <button
                    aria-label="Submit digits"
                    disabled={typed.length < digits.length}
                    onClick={() => digit("Enter")}
                  >
                    <Check size={21} />
                  </button>
                </div>
              </>
            )}
            {live && !digits && (
              <div className={s.choices} data-code={!!card.code}>
                {card.choices.map((v, i) => (
                  <button key={v} onClick={() => submit(v)}>
                    <kbd>{binary && i === 1 ? 0 : i + 1}</kbd>
                    <span>{v}</span>
                  </button>
                ))}
              </div>
            )}
            {mode === "estimate" && !card.ms && (
              <div className={s.hints}>
                {hints < 3 && (
                  <button className={s.hint} onClick={() => hint(hints + 1)}>
                    <Lightbulb size={17} />
                    Hint {hints + 1} ·{" "}
                    {["Bounds", "Rounding direction", "Last digit"][hints]}
                  </button>
                )}
                {card.notes.slice(0, hints).map((note) => (
                  <p key={note}>{note}</p>
                ))}
              </div>
            )}
          </>
        )}
        {mark && (
          <div className={s.review}>
            <h3 data-good={!!mark.score}>
              {mark.score ? <Check size={20} /> : <X size={20} />}
              {mark.score ? "Correct" : "Try this approach"}
            </h3>
            <b>{mark.detail}</b>
            {mark.notes.map((note) => (
              <p key={note}>{note}</p>
            ))}
            <button className="btn" autoFocus onClick={() => save(mark)}>
              {n === total - 1 ? "See results" : "Next round"}{" "}
              <ArrowRight size={17} />
            </button>
          </div>
        )}
      </section>
    </>
  );
}

function Desk({
  jobs,
  batch,
  finish,
}: {
  jobs: Signal[];
  batch: boolean;
  finish: (outcomes: Mark[]) => void;
}) {
  const clock = useClock(true);
  const { ms, now, paused } = clock;
  const [taps, setTaps] = useState<Record<number, number>>({});
  const end = Math.max(...jobs.map((q) => q.upper));
  const hit = useCallback(
    (lane: number) => {
      if (paused) return;
      const at = now();
      const index = jobs.findIndex(
        (j) => j.lane === lane && at >= j.start && at <= j.upper,
      );
      if (index !== -1)
        setTaps((prev) =>
          prev[index] !== undefined ? prev : { ...prev, [index]: at },
        );
    },
    [jobs, now, paused],
  );
  useEffect(() => {
    if (paused) return;
    const key = (e: KeyboardEvent) => {
      if (controls(e) && /^[1-4]$/.test(e.key)) {
        e.preventDefault();
        hit(Number(e.key) - 1);
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [hit, paused]);
  const settled = jobs.filter(
    (q, i) => taps[i] !== undefined || ms > q.upper,
  ).length;
  useEffect(() => {
    if (paused || settled !== jobs.length) return;
    const id = window.setTimeout(
      () =>
        finish(
          jobs.map((q, i) => {
            const t = taps[i],
              ok = signalMark(q, t);
            return {
              title: (batch ? "Order " : "Signal ") + (i + 1),
              detail:
                t === undefined
                  ? "Window missed"
                  : ok
                    ? "On target"
                    : Math.round(q.lower - t) + " ms early",
              score: ok,
              notes: [],
            };
          }),
        ),
      420,
    );
    return () => clearTimeout(id);
  }, [jobs, settled, taps, finish, batch, paused]);
  if (paused) return <Hold resume={clock.resume} />;
  return (
    <>
      <div className={s.hud}>
        <b>
          {settled} / {jobs.length} closed
        </b>
        <span role="timer">{Math.ceil(Math.max(0, end - ms) / 1000)} s</span>
        <button onClick={clock.pause}>
          <Pause size={14} /> Pause
        </button>
      </div>
      <div className={s.scene}>
        <p>
          {batch
            ? "Collect each order when it reads Ready."
            : "Tap each track while the marker is in the green band."}
        </p>
        <div className={s.lanes}>
          {[0, 1, 2, 3].map((lane) => {
            const index = jobs.findLastIndex(
              (j) => j.lane === lane && ms >= j.start,
            );
            const q = jobs[index];
            const tapped = taps[index];
            const closed = q && (tapped !== undefined || ms > q.upper);
            const ready = q && ms >= q.lower && !closed;
            const status = !q
              ? "Waiting"
              : closed
                ? signalMark(q, tapped)
                  ? "Hit"
                  : tapped === undefined
                    ? "Missed"
                    : "Early"
                : ready
                  ? "Ready"
                  : batch
                    ? "Preparing"
                    : "Tracking";
            const part = q
              ? Math.min(100, (100 * ((tapped ?? ms) - q.start)) / q.duration)
              : 0;
            return (
              <button
                key={lane}
                data-state={status}
                disabled={!q || closed}
                onClick={() => hit(lane)}
              >
                <span>
                  <kbd>{lane + 1}</kbd>
                  {status}
                </span>
                <span className={s.gauge}>
                  {q && (
                    <>
                      {batch ? (
                        <i className={s.fill} style={{ width: part + "%" }} />
                      ) : (
                        <>
                          <i
                            className={s.zone}
                            style={{
                              left:
                                (100 * (q.lower - q.start)) / q.duration + "%",
                              width:
                                (100 * (q.upper - q.lower)) / q.duration + "%",
                            }}
                          />
                          <i
                            className={s.needle}
                            style={{ left: part + "%" }}
                          />
                        </>
                      )}
                    </>
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}

export default function Session({ mode }: { mode: Drill }) {
  const config = drills[mode];
  const [run, start] = useState<Run | null>(null);
  const [marks, record] = useState<Mark[]>([]);
  const desk = mode === "windows" || mode === "batches";
  const done = marks.length === config.count;
  function play(timed = false) {
    record([]);
    start({
      cards: desk ? [] : makeCards(mode, timed),
      jobs: desk ? makeSignals(mode === "batches") : [],
      timed,
    });
  }
  return (
    <>
      <h1>{config.title}</h1>
      <div className={s.paper}>
        {!run ? (
          <div className={s.intro}>
            <small>{config.count} rounds · Score out of 100</small>
            <h2>{config.summary}</h2>
            {mode === "estimate" ? (
              <p>
                Rounding some numbers up and others down can go either way.
                Compare a pair first. For the final digit, multiply just the
                units digits. Try both examples with hints, then test yourself
                on fresh numbers.
              </p>
            ) : (
              <p>
                {desk
                  ? "Tap an active panel or press its number from 1 to 4."
                  : mode === "digits"
                    ? "Use the keypad or type each digit and press Enter."
                    : mode === "codes"
                      ? "Pick an option with 1, 2, 3 or 4."
                      : "Use 1 for the left answer and 0 for the right."}{" "}
                Correct responses earn one point each. Misses earn zero.
              </p>
            )}
            <div className={s.actions}>
              <button className="btn" onClick={() => play()}>
                <Play size={16} />
                {mode === "estimate" ? "Practise with hints" : "Start drill"}
              </button>
              {mode === "estimate" && (
                <button className="btn alt" onClick={() => play(true)}>
                  Timed · 20s each
                </button>
              )}
            </div>
          </div>
        ) : done ? (
          <div className={s.intro}>
            <small>Drill complete</small>
            <h2>{average(marks)} / 100</h2>
            <p>
              {marks.filter((m) => m.score).length} of {marks.length} correct.
              Each answer counts equally.
            </p>
            <div className={s.actions}>
              <button className="btn" onClick={() => play(run.timed)}>
                <RotateCcw size={16} /> Play again
              </button>
              <button className="btn alt" onClick={() => start(null)}>
                Instructions
              </button>
            </div>
            <details>
              <summary>Review answers</summary>
              {marks.map((mark, i) => (
                <div key={i} className={s.row}>
                  <b>
                    {i + 1}. {mark.title} · {mark.score}/100
                  </b>
                  <p>{mark.detail}</p>
                  {mark.notes.map((note) => (
                    <p key={note}>{note}</p>
                  ))}
                </div>
              ))}
            </details>
          </div>
        ) : desk ? (
          <Desk jobs={run.jobs} batch={mode === "batches"} finish={record} />
        ) : (
          <Round
            key={marks.length}
            mode={mode}
            card={run.cards[marks.length]}
            n={marks.length}
            total={config.count}
            save={(mark) => {
              record([...marks, mark]);
              window.scrollTo(0, 0);
            }}
          />
        )}
      </div>
    </>
  );
}
