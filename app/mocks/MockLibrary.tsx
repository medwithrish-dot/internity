"use client";
import AfterMock from "@/app/behavioural/AfterMock";

import CareerInput from "@/components/CareerInput";
import EmployerInput from "@/components/EmployerInput";
import { buySideRole } from "@/lib/investingRoles";
import Link from "next/link";
import { useEffect, useState, useMemo } from "react";
import {
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Check,
  Video,
  ClipboardList,
} from "lucide-react";
import Interview from "./Interview";
import { interviewPoints } from "@/lib/mockInterviews";
import {
  focusedAssessment as assessmentSet,
  interviewSet,
} from "@/lib/focusedSets";
import { launchAssessment } from "@/lib/launchAssessment";
import { recentQuestions, rememberQuestions } from "@/lib/questionRotation";
import { branches } from "@/lib/branches";
import { disciplines } from "@/lib/interviewDisciplines";
import {
  mockCount,
  fields,
  programmes,
  guides,
  regions,
  sectorOf,
  type Field,
  type Region,
} from "./paths";
import Assessment, {
  AnswerReview,
  formatSet,
  type Attempt,
} from "./Assessment";
import { directory } from "../learn/sectors/directory";
import s from "./mocks.module.css";

type Scores = Record<string, number>;
const storageKey = "internity.mock.scores.v1";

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

const focuses = [
  ...disciplines,
  ...branches.map((b) => ({ id: b.id, name: b.name, sector: b.role })),
];
const roleChoices = (Object.keys(fields) as Field[]).flatMap((role) => {
  const group = sectorOf(role);
  const children = focuses.filter((f) => f.sector === role);
  return [
    {
      id: role,
      name: fields[role] + (children.length ? " · Mixed practice" : ""),
      group,
      role,
      focus: "",
    },
    ...children.map((f) => ({
      id: role + "." + f.id,
      name: f.name,
      group,
      role,
      focus: f.id,
    })),
  ];
});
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
  if (role === "law" || role === "engineering") {
    const firms = directory[role];
    const current = firms.find(
      (e) => e.name.toLowerCase() === company.trim().toLowerCase(),
    );
    return (
      <div className={s.context}>
        <h3>UK employer research</h3>
        <EmployerInput
          label="Employer"
          role={role}
          preferred={firms.map((e) => e.name)}
          value={company}
          change={change}
        />
        {current ? (
          <div className={s.source}>
            <p>{current.process}</p>
            <a href={current.sources[0]} target="_blank" rel="noreferrer">
              View source <ArrowUpRight size={15} />
            </a>
          </div>
        ) : (
          <p>
            Set a target for your interview. The practice questions follow your
            field.
          </p>
        )}
        <Link
          className={s.tracker}
          href={"/learn/sectors/" + role + "#directory"}
        >
          Explore {firms.length} employers <ArrowRight size={15} />
        </Link>
      </div>
    );
  }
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
        Choose a firm to see programme details and personalise interview
        prompts. Test questions depend on the role.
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
      <EmployerInput
        key={region}
        label="Employer"
        role={role}
        region={region}
        preferred={firms}
        value={company}
        change={change}
      />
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

function InterviewReview({
  focus,
  role,
  set,
  company,
  checks,
}: {
  role: Field;
  set: number;
  company: string;
  checks: boolean[][];
  focus?: string;
}) {
  const questions = interviewSet(role, set, company, focus);
  return (
    <>
      <p>
        You marked {interviewPoints(checks) / 5} of 20 criteria. Each tick earns
        five points. Open a question to see what you could cover next time.
      </p>
      <h2 className={s.reviewTitle}>Interview feedback</h2>
      {questions.map((q, i) => (
        <details className={s.review} key={q.kind}>
          <summary>
            <span data-right={checks[i].every(Boolean)}>
              {interviewPoints([checks[i]])}/20
            </span>
            {q.kind}
          </summary>
          <p>{q.prompt}</p>
          <p>{q.followUp}</p>
          {q.criteria.map((c, j) => (
            <p key={c}>
              <b>{checks[i][j] ? "Covered" : "Practise"}</b> · {c}
            </p>
          ))}
        </details>
      ))}
    </>
  );
}
type Result = Attempt | { score: number; checks: boolean[][] };
type Props = {
  initialCompany?: string;
  backToPlan?: string;
  initialVideo?: boolean;
  initialRole?: Field;
  initialCareer?: string;
  initialRegion?: Region;
  first?: number;
  fallback?: boolean;
};
export default function MockLibrary({
  initialCompany = "",
  backToPlan,
  initialVideo = false,
  initialRole = "banking",
  initialCareer,
  initialRegion = "UK",
  first = 1,
  fallback = false,
}: Props) {
  const [role, setRole] = useState<Field>(initialRole);
  const [focus, changeFocus] = useState(
    focuses.find((d) => d.id === initialCareer && d.sector === initialRole)
      ?.id ?? "",
  );
  const options = focuses.filter((d) => d.sector === role);
  const [region, setRegion] = useState<Region>(initialRegion);
  const [company, change] = useState(initialCompany);
  const [timed, setTimed] = useState(true);
  const [incomplete, filter] = useState(false);
  const [offset, page] = useState(first - 1);
  const [scores, showScores] = useState<Scores>({});
  const [privateMode, sessionOnly] = useState(false);
  const [paper, draw] = useState<ReturnType<typeof assessmentSet>>([]);
  const [active, start] = useState<number | null>(null);
  const [result, report] = useState<Result | null>(null);
  const [video, setVideo] = useState(initialVideo);
  const sector = sectorOf(role);
  const prefix =
    role + (focus ? "." + focus : "") + (video ? ".video." : ".test.");
  const key = (set: number) => prefix + set;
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
  const count = mockCount(role);
  const numbers = useMemo(
    () => Array.from({ length: count }, (_, i) => i + 1),
    [count],
  );
  const remaining = useMemo(
    () => numbers.filter((n) => scores[prefix + n] === undefined),
    [scores, prefix, numbers],
  );
  const choices = incomplete ? remaining : numbers;
  const index =
    offset < choices.length
      ? offset
      : Math.max(0, Math.floor((choices.length - 1) / 10) * 10);
  const rows = useMemo(
    () => choices.slice(index, index + 10),
    [choices, index],
  );
  const subjects = useMemo(
    () =>
      rows.map((n) =>
        role === "law" && n > 100
          ? interviewSet(role, n, "", focus)[0].topic
          : video
            ? interviewSet(role, n, "", focus)
                .flatMap((q) =>
                  q.topic
                    ? [
                        q.topic
                          .replace(/^(an? |the )/i, "")
                          .replace(/^./, (c) => c.toUpperCase()),
                      ]
                    : [],
                )
                .join(" · ")
            : assessmentSet(role, n, focus)
                .filter((q) => q.technical)
                .slice(0, 2)
                .map((q) => q.skill)
                .join(" · "),
      ),
    [role, video, focus, rows],
  );
  function launch(n: number | null, asVideo = video) {
    report(null);
    if (n !== null && !asVideo) {
      const path = focus || role;
      const questions = launchAssessment(
        role,
        n,
        focus,
        recentQuestions(path),
        crypto.getRandomValues(new Uint32Array(1))[0],
      );
      rememberQuestions(path, questions);
      draw(questions);
    }
    start(n);
    top();
  }
  function finish(attempt: Result) {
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
    if (
      sectorOf(target) === "Tech" &&
      !["consulting", "tech-consulting"].includes(target as string)
    ) {
      window.location.assign("/technology");
      return;
    }
    if (sectorOf(target) !== sector) change("");
    setRole(target);
    changeFocus("");
    page(0);
  }
  const related =
    role === "banking"
      ? ["Banking data & logic", "/games/banking/exhibits"]
      : role === "quant" || role === "markets"
        ? ["Trading & probability", "/games/markets/trader"]
        : role === "law" || role === "engineering"
          ? ["Worked cases", "/learn/sectors/" + role + "#practice"]
          : sector === "Tech"
            ? ["Coding practice", "/coding"]
            : ["Reasoning lab", "/games/reasoning"];
  const storageNote = privateMode
    ? "Your browser blocked storage. Scores last until you leave this page."
    : "Only your latest scores are stored in this browser, by role and set.";
  const planLink = backToPlan && (
    <Link href={backToPlan} className={s.action}>
      <ArrowLeft size={16} aria-hidden /> Back to your plan
    </Link>
  );
  if (active !== null)
    return (
      <main className={s.shell}>
        {result ? (
          <section className={s.exam}>
            <button className={s.action} onClick={() => launch(null)}>
              <ArrowLeft size={16} /> Back to library
            </button>
            {planLink}
            <div className={s.card}>
              <span className={s.kicker}>
                {fields[role]} / {formatSet(active)} /{" "}
                {video ? "Interview self-score" : "Assessment"}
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
                <button
                  className={s.action}
                  onClick={() => {
                    setVideo(!video);
                    launch(active, !video);
                  }}
                >
                  {video ? "Take the paired test" : "Try the paired interview"}{" "}
                  <ArrowRight size={15} />
                </button>
              </div>
              {"checks" in result ? (
                <InterviewReview
                  focus={focus}
                  role={role}
                  set={active}
                  company={company}
                  checks={result.checks}
                />
              ) : (
                <>
                  <AfterMock />
                  <AnswerReview questions={paper} attempt={result} />
                </>
              )}
            </div>
          </section>
        ) : video ? (
          <>
            <h1 className="sr-only">Video interview practice</h1>
            <Interview
              focus={focus}
              role={role}
              set={active}
              company={company}
              onFinish={(score, checks) => finish({ score, checks })}
              onExit={() => launch(null)}
            />
          </>
        ) : (
          <Assessment
            title={fields[role] + " / " + formatSet(active)}
            items={paper}
            timed={timed}
            onFinish={finish}
            onExit={() => launch(null)}
          />
        )}
      </main>
    );
  return (
    <main className={s.shell}>
      {planLink}
      <div className={s.heading}>
        <div>
          <h1>Mock library</h1>
          <p>
            Each test has 12 questions and a matching five-question interview.
            Law has 120 sets and other tracks have 100.
          </p>
        </div>
        <Link href={related[1]}>
          {related[0]} <ArrowRight size={16} />
        </Link>
      </div>
      <Link href="/behavioural" className="link">
        Behavioural assessments · 4 sets of 12 work preference scales →
      </Link>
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
              {(["Finance", "Tech", "Law", "Engineering"] as const).map(
                (name) => (
                  <button
                    key={name}
                    aria-pressed={sector === name}
                    onClick={() => {
                      if (sector !== name)
                        select(
                          name === "Finance"
                            ? "banking"
                            : name === "Tech"
                              ? "software"
                              : name === "Law"
                                ? "law"
                                : "engineering",
                        );
                    }}
                  >
                    {name}
                  </button>
                ),
              )}
            </div>
            <CareerInput
              key={sector}
              label="Role or specialism"
              value={focus ? role + "." + focus : role}
              options={roleChoices}
              change={(id) => {
                const selected = roleChoices.find((option) => option.id === id);
                if (selected) {
                  select(selected.role);
                  changeFocus(selected.focus);
                }
              }}
            />
          </div>
          {options.length > 0 && (
            <small>
              Choose mixed practice or a specialism for focused problems and
              interview follow-ups.
            </small>
          )}
          <Programme {...{ role, region, company, change, setRegion }} />
          {buySideRole(role) && (
            <Link href="/mocks/finance#buy-side">
              Buy-side cases <ArrowRight size={16} />
            </Link>
          )}
          {sector === "Finance" && (
            <Link href="/mocks/finance">
              Specialist finance papers <ArrowRight size={16} />
            </Link>
          )}
        </aside>
        <section className={s.paper}>
          <div className={s.tabs}>
            <button
              aria-pressed={!video}
              onClick={() => {
                if (video) {
                  setVideo(false);
                  page(0);
                }
              }}
            >
              <ClipboardList size={17} /> Assessments
            </button>
            <button
              aria-pressed={video}
              onClick={() => {
                if (!video) {
                  setVideo(true);
                  page(0);
                }
              }}
            >
              <Video size={18} /> Video interviews
            </button>
          </div>
          <div className={s.spread}>
            <h2>{fields[role]}</h2>
            <span className={s.count}>
              {count - remaining.length} of {count} complete
            </span>
          </div>
          <div className={s.line}>
            <div
              style={{
                width: ((count - remaining.length) * 100) / count + "%",
              }}
            />
          </div>
          <div className={s.spread}>
            {video ? (
              <p className={s.info}>
                Five questions with follow-ups
                {company.trim() ? " for " + company.trim() : ""}. Take 30
                seconds to prepare and two minutes to respond. Type or record
                each answer, then score it yourself.
              </p>
            ) : (
              <>
                <p className={s.info}>
                  12 questions on role skills, data, logic and judgement. Review
                  the workings after you finish.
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
              </>
            )}
          </div>
          {role === "law" && (
            <div>
              <button
                className={s.action}
                onClick={() => {
                  filter(false);
                  page(100);
                }}
              >
                Client file mocks · Sets 101–120 →
              </button>
              <p className={s.info}>
                {video
                  ? "Each interview follows one client file. Explain your reasoning to the client and respond to a follow-up."
                  : "Use only the rules supplied. Retakes keep the main client, rotate the other files and finish with a challenge drawn from your practice area or a related field."}
              </p>
            </div>
          )}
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
          {backToPlan &&
            initialRole === role &&
            (!options.some((o) => o.id === initialCareer)
              ? !focus
              : focus === initialCareer) &&
            initialVideo === video &&
            rows[0] === first && (
              <p className={s.notice}>
                Your plan starts with <b>{formatSet(first)}</b> below.
              </p>
            )}
          <ol className={s.list}>
            {rows.map((n, rowIndex) => (
              <li key={n}>
                <button
                  aria-label={`${key(n) in scores ? "Retry" : "Start"} ${formatSet(n)}`}
                  onClick={() => launch(n)}
                >
                  <strong>{formatSet(n)}</strong>
                  <span className={s.topics}>{subjects[rowIndex]}</span>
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
              All {count} sets complete. Turn off “Untried only” to practise
              again.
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
