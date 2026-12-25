"use client";

import Link from "next/link";
import { useEffect, useState, useMemo } from "react";
import {
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Check,
} from "lucide-react";
import { assessmentSet } from "@/lib/mockQuestions";
import {
  fields,
  programmes,
  guides,
  regions,
  sectorOf,
  paths,
  type Field,
  type Region,
} from "./paths";
import Assessment, {
  AnswerReview,
  formatSet,
  type Attempt,
} from "./Assessment";
import s from "./mocks.module.css";

type Scores = Record<string, number>;
const storageKey = "internity.mock.scores.v1";
const numbers = Array.from({ length: 100 }, (_, i) => i + 1);
function readScores(): Scores {
  const saved = JSON.parse(localStorage.getItem(storageKey) ?? "{}");
  if (!saved || typeof saved !== "object" || Array.isArray(saved)) return {};
  return Object.fromEntries(
    Object.entries(saved).filter(
      ([, v]) =>
        typeof v === "number" && Number.isInteger(v) && v >= 0 && v <= 100,
    ),
  ) as Scores;
}
function top() {
  window.scrollTo(0, 0);
}

function Programme({
  region,
  role,
  company,
  change,
  setRegion,
}: {
  region: Region;
  role: Field;
  company: string;
  change: (company: string) => void;
  setRegion: (region: Region) => void;
}) {
  const sector = sectorOf(role);
  const available = programmes.filter(
    (p) => p.region === region && p.sector === sector,
  );
  const sources = guides.filter((g) => !g.region || g.region === region);
  const firms = Array.from(
    new Set([...available.map((p) => p.name), ...sources.map((g) => g.name)]),
  ).sort();
  const matches = (p: { name: string }) =>
    p.name.toLowerCase() === company.trim().toLowerCase();
  const selected = available.filter(matches);
  const guide = sources.find(matches);
  return (
    <div className={s.context}>
      <h3>Employer research</h3>
      <p>
        Check the stages for a specific programme. Your role determines the test
        questions.
      </p>
      <label>
        Region
        <select
          value={region}
          onChange={(e) => {
            setRegion(e.target.value as Region);
            change("");
          }}
        >
          {regions.map((r) => (
            <option key={r}>{r}</option>
          ))}
        </select>
      </label>
      <label>
        Employer
        <input
          type="text"
          autoComplete="off"
          list="firms"
          maxLength={65}
          placeholder="Choose or type a firm"
          value={company}
          onChange={(e) => change(e.target.value)}
        />
      </label>
      <datalist id="firms">
        {firms.map((name) => (
          <option value={name} key={name} />
        ))}
      </datalist>
      {company.trim() ? (
        <>
          {selected.map((p) => (
            <div className={s.source} key={p.url}>
              <b>{p.programme}</b>
              <p>
                {p.stages
                  ? p.stages + "."
                  : "Stages aren’t listed. Check your invitation for the format."}
              </p>
              <a target="_blank" rel="noreferrer" href={p.url}>
                View on Trackr <ArrowUpRight size={15} />
              </a>
            </div>
          ))}
          {guide && (
            <div className={s.source}>
              <p>{guide.info}</p>
              <a target="_blank" rel="noreferrer" href={guide.url}>
                Employer guide <ArrowUpRight size={15} />
              </a>
            </div>
          )}
          {!selected.length && !guide && (
            <p>
              No matching programme in this selection. Check the invitation from
              your employer.
            </p>
          )}
          <button className={s.action} onClick={() => change("")}>
            Clear employer
          </button>
        </>
      ) : (
        <div className={s.examples}>
          {firms.map((name) => (
            <button key={name} onClick={() => change(name)}>
              {name}
            </button>
          ))}
        </div>
      )}
      <a
        className={s.tracker}
        target="_blank"
        rel="noreferrer"
        href="https://the-trackr.com/trackers"
      >
        Browse Trackr <ArrowUpRight size={15} />
      </a>
    </div>
  );
}

type Props = {
  initialRole?: Field;
  initialRegion?: Region;
  first?: number;
  fallback?: boolean;
};
export default function MockLibrary({
  initialRole = "banking",
  initialRegion = "UK",
  first = 1,
  fallback = false,
}: Props) {
  const [role, setRole] = useState<Field>(initialRole);
  const [region, setRegion] = useState<Region>(initialRegion);
  const [company, change] = useState("");
  const [timed, setTimed] = useState(true);
  const [incomplete, filter] = useState(false);
  const [offset, page] = useState(first - 1);
  const [scores, showScores] = useState<Scores>({});
  const [privateMode, sessionOnly] = useState(false);
  const [active, start] = useState<number | null>(null);
  const [result, report] = useState<Attempt | null>(null);
  const sector = sectorOf(role);
  const key = (set: number) => role + ".test." + set;
  useEffect(() => {
    function refresh() {
      try {
        showScores(readScores());
      } catch {
        sessionOnly(true);
      }
    }
    const handle = requestAnimationFrame(refresh);
    const update = (e: StorageEvent) => {
      if (e.key === storageKey || !e.key) refresh();
    };
    window.addEventListener("storage", update);
    return () => {
      cancelAnimationFrame(handle);
      window.removeEventListener("storage", update);
    };
  }, []);
  const remaining = numbers.filter((n) => scores[key(n)] === undefined);
  const choices = incomplete ? remaining : numbers;
  const index =
    offset < choices.length
      ? offset
      : Math.max(0, Math.floor((choices.length - 1) / 10) * 10);
  const rows = choices.slice(index, index + 10);
  const subjects = useMemo(
    () =>
      numbers.map((n) =>
        assessmentSet(role, n)
          .filter((q) => q.technical)
          .slice(0, 2)
          .map((q) => q.skill)
          .join(" · "),
      ),
    [role],
  );
  function launch(n: number | null) {
    report(null);
    start(n);
    top();
  }
  function finish(attempt: Attempt) {
    if (active === null) return;
    const updates = { [key(active)]: attempt.score };
    try {
      const next = { ...readScores(), ...updates };
      localStorage.setItem(storageKey, JSON.stringify(next));
      showScores(next);
    } catch {
      showScores({ ...scores, ...updates });
      sessionOnly(true);
    }
    report(attempt);
    top();
  }
  function select(target: Field) {
    if (sectorOf(target) !== sector) change("");
    setRole(target);
    page(0);
  }
  const related =
    role === "banking"
      ? ["Banking data & logic", "/games/banking/exhibits"]
      : role === "quant" || role === "markets"
        ? ["Trading & probability", "/games/markets/trader"]
        : sector === "Tech"
          ? ["Coding practice", "/coding"]
          : ["Reasoning lab", "/games/reasoning"];
  const storageNote = privateMode
    ? "Your browser blocked storage. Scores last until you leave this page."
    : "Only your latest scores are stored in this browser, by role and set.";
  if (active !== null)
    return (
      <main className={s.shell}>
        {result ? (
          <section className={s.exam}>
            <button className={s.action} onClick={() => launch(null)}>
              <ArrowLeft size={16} /> Back to library
            </button>
            <div className={s.card}>
              <span className={s.kicker}>
                {fields[role]} / {formatSet(active)}
              </span>
              <h1>
                {result.score}
                <span> / 100</span>
              </h1>
              <p>{storageNote}</p>
              <div className={s.buttons}>
                {remaining.length > 0 && (
                  <button
                    className={s.primary}
                    onClick={() =>
                      launch(remaining.find((n) => n > active) ?? remaining[0])
                    }
                  >
                    Next untried set <ArrowRight size={17} />
                  </button>
                )}
                <button className={s.secondary} onClick={() => launch(active)}>
                  Try again
                </button>
              </div>
              <AnswerReview role={role} set={active} attempt={result} />
            </div>
          </section>
        ) : (
          <Assessment
            role={role}
            set={active}
            timed={timed}
            onFinish={finish}
            onExit={() => launch(null)}
          />
        )}
      </main>
    );
  return (
    <main className={s.shell}>
      <div className={s.heading}>
        <div>
          <h1>Mock library</h1>
          <p>
            100 practice sets for each finance and tech role. Choose a set to
            start.
          </p>
        </div>
        <Link href={related[1]}>
          {related[0]} <ArrowRight size={16} />
        </Link>
      </div>
      {fallback && (
        <p className={s.notice}>
          The custom test builder is unavailable. You can still take every set
          below and review your answers.
        </p>
      )}
      <div className={s.layout}>
        <aside className={s.side}>
          <div>
            <div className={s.segment}>
              {(["Finance", "Tech"] as const).map((name) => (
                <button
                  key={name}
                  aria-pressed={sector === name}
                  onClick={() => {
                    if (sector !== name)
                      select(name === "Finance" ? "banking" : "software");
                  }}
                >
                  {name}
                </button>
              ))}
            </div>
            <label>
              Role
              <select
                aria-label="Role"
                value={role}
                onChange={(e) => select(e.target.value as Field)}
              >
                {Object.entries(paths[sector]).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <Programme {...{ role, region, company, change, setRegion }} />
        </aside>
        <section className={s.paper}>
          <div className={s.spread}>
            <h2>{fields[role]}</h2>
            <span className={s.count}>
              {100 - remaining.length} of 100 complete
            </span>
          </div>
          <div className={s.line}>
            <div style={{ width: 100 - remaining.length + "%" }} />
          </div>
          <div className={s.spread}>
            <p className={s.info}>
              12 questions on role skills, data, logic and judgement. Review the
              workings after you finish.
            </p>
            <select
              className={s.duration}
              aria-label="Time limit"
              value={timed ? "timed" : "free"}
              onChange={(e) => setTimed(e.target.value === "timed")}
            >
              <option value="timed">12 minutes</option>
              <option value="free">Untimed</option>
            </select>
          </div>
          <div className={s.controls}>
            <label>
              <input
                type="checkbox"
                checked={incomplete}
                onChange={(e) => {
                  filter(e.target.checked);
                  page(0);
                }}
              />{" "}
              Untried only
            </label>
            <label>
              Jump to{" "}
              <select
                value={rows[0] ?? ""}
                disabled={!rows.length}
                onChange={(e) => page(choices.indexOf(+e.target.value))}
              >
                {choices.map((n) => (
                  <option key={n} value={n}>
                    {formatSet(n)}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <ol className={s.list}>
            {rows.map((n) => (
              <li key={n}>
                <button
                  aria-label={`${key(n) in scores ? "Retry" : "Start"} ${formatSet(n)}`}
                  onClick={() => launch(n)}
                >
                  <strong>{formatSet(n)}</strong>
                  <span className={s.topics}>{subjects[n - 1]}</span>
                  <span className={s.points}>
                    {key(n) in scores ? (
                      <>
                        <Check size={15} />
                        {scores[key(n)]}/100
                      </>
                    ) : null}
                  </span>
                  <span className={s.go}>
                    {key(n) in scores ? "Retry" : "Start"}{" "}
                    <ArrowRight size={17} />
                  </span>
                </button>
              </li>
            ))}
          </ol>
          {!rows.length && (
            <p>
              All 100 sets complete. Turn off “Untried only” to practise again.
            </p>
          )}
          <div className={s.pager}>
            <button
              disabled={index === 0}
              onClick={() => page(Math.max(0, index - 10))}
            >
              <ChevronLeft size={18} /> Previous
            </button>
            <span aria-live="polite">
              {rows.length ? index + 1 : 0}–{index + rows.length} of{" "}
              {choices.length}
            </span>
            <button
              disabled={index + 10 >= choices.length}
              onClick={() => page(index + 10)}
            >
              Next <ChevronRight size={18} />
            </button>
          </div>
          <small>
            {storageNote} These are original Internity exercises. Employers may
            use different formats.
          </small>
        </section>
      </div>
    </main>
  );
}
