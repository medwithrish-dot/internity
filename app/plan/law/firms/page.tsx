import Link from "next/link";
import { lawFirm, lawFirms } from "@/lib/lawRoutes";
import { lawFacts } from "@/lib/lawFacts";
import { cleanCompany, findCareer, planQuery } from "@/lib/careerPaths";
import { directory } from "@/app/learn/sectors/directory";
import {
  listings,
  guideFor,
  recordFor,
} from "@/app/learn/sectors/index/catalogue";
import Evidence from "@/app/learn/sectors/index/Evidence";
import { models } from "./models";
import s from "../stages.module.css";
export const metadata = {
  title: "Law firms and application deadlines | Internity",
};
const dateLabel = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeZone: "UTC",
});
const names = [
  ...new Set(
    [
      ...lawFirms.map((f) => f.name),
      ...directory.law.map((f) => f.name),
      ...listings.law.map((f) => f.name),
      ...Object.keys(lawFacts),
    ].map((n) => lawFirm(n)?.name ?? guideFor("law", n)?.name ?? n),
  ),
].sort((a, b) => a.localeCompare(b, "en"));
const all = Object.entries(lawFacts)
  .flatMap(([firm, data]) =>
    data.deadlines.map(([label, date, source]) => ({
      firm,
      label,
      date,
      url: source ?? data.source,
    })),
  )
  .sort((a, b) => a.date.localeCompare(b.date));
export default async function Firms({
  searchParams,
}: {
  searchParams: Promise<{ career?: string; company?: string }>;
}) {
  const p = await searchParams,
    c = findCareer(p.career),
    career = c.role === "law" ? c.id : "law",
    company = cleanCompany(p.company);
  const info = lawFirm(company),
    guide = guideFor("law", company),
    listing = recordFor("law", company);
  const name = info?.name ?? guide?.name ?? listing?.name ?? company;
  const data = Object.hasOwn(lawFacts, name) ? lawFacts[name] : undefined;
  const model = Object.hasOwn(models, name) ? models[name] : undefined;
  const query = planQuery(career, name);
  const today = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  })
    .format(new Date())
    .split("/")
    .reverse()
    .join("-");
  function calendar(rows: typeof all) {
    return (
      <ul className={s.dates}>
        {rows.map((r) => (
          <li key={r.firm + r.label + r.date}>
            <time dateTime={r.date}>
              {dateLabel.format(new Date(r.date))}
              {r.date < today ? " · Past" : r.date === today ? " · Today" : ""}
            </time>
            <div>
              {!name && (
                <Link href={"/plan/law/firms" + planQuery(career, r.firm)}>
                  {r.firm}
                </Link>
              )}
              <div>{r.label}</div>
              <a href={r.url} rel="noreferrer" target="_blank">
                Check source ↗
              </a>
            </div>
          </li>
        ))}
      </ul>
    );
  }
  const upcoming = all.filter((r) => r.date >= today);
  return (
    <main className={s.wrap}>
      <Link className="link" href={"/plan" + query}>
        ← Law plan
      </Link>
      <h1>{name || "Law firms and deadlines"}</h1>
      <form className={s.picker} action="/plan/law/firms">
        <input type="hidden" name="career" value={career} />
        <select
          aria-label="Select firm"
          name="company"
          defaultValue={name}
          key={name}
        >
          <option value="">All deadlines</option>
          {name && !names.includes(name) && <option>{name}</option>}
          {names.map((n) => (
            <option key={n}>{n}</option>
          ))}
        </select>
        <button className="btn">View</button>
      </form>
      <div className={s.links}>
        {name && (
          <Link href={"/plan/law/firms?career=" + career}>All deadlines</Link>
        )}
        <Link href="/applications">Application tracker</Link>
        <Link href={"/plan/law/scheme" + query}>On the scheme</Link>
      </div>
      {!name ? (
        <>
          <section className={s.path}>
            <h2>When to apply</h2>
            <details open>
              <summary>Early in your degree</summary>
              <p>
                Start with first-year insight schemes and open days. Check the
                year-of-study rule for your degree length. Save one question
                about a team and one about training for each event.
              </p>
            </details>
            <details>
              <summary>Vacation schemes</summary>
              <p>
                Shortlist firms before autumn. Check whether penultimate-year
                students, finalists and graduates are eligible. Some winter
                schemes close early in term. Allow time for tests, and submit
                early if a firm reviews applications as they arrive.
              </p>
            </details>
            <details>
              <summary>Training contracts</summary>
              <p>
                Work back from the advertised start year. Check whether the firm
                accepts direct applications, recruits through a scheme, or
                offers both. Check separate rules for non-law degrees. A scheme
                deadline can be your only route into an intake.
              </p>
              <a
                className="link"
                href="https://www.slaughterandmay.com/careers/early-careers/apply/"
              >
                Example · Slaughter and May expects its next law student window
                to open in June 2027 ↗
              </a>
            </details>
          </section>
          <section className={s.card}>
            <h2>Closing dates</h2>
            <p>
              Selected 2026–27 programmes, researched 30 December 2026. Confirm
              the exact time, eligibility and any early closure on the
              employer’s site. A future deadline does not mean applications are
              open.
            </p>
            {upcoming.length ? (
              calendar(upcoming)
            ) : (
              <p>Check the next cycle on each firm’s site.</p>
            )}
            <details>
              <summary>Past closing dates</summary>
              {calendar(all.filter((r) => r.date < today))}
            </details>
          </section>
        </>
      ) : (
        <>
          {data && (
            <section className={s.card}>
              <h2>At a glance</h2>
              <p>
                <strong>Locations to check</strong> · {data.office}.
                Availability varies by programme.
              </p>
              <p>
                <strong>Research angle</strong> · {data.focus}. Find a recent
                matter and identify one task a trainee might handle.
              </p>
              {data.pay.length > 0 && (
                <>
                  <dl className={s.stats}>
                    {data.pay.map((v, i) => (
                      <div key={i}>
                        <dt>
                          {["First year", "Second year", "Newly qualified"][i]}
                        </dt>
                        <dd>£{v.toLocaleString("en-GB")}</dd>
                      </div>
                    ))}
                    {data.intake && (
                      <div>
                        <dt>Training contracts</dt>
                        <dd>{data.intake}</dd>
                      </div>
                    )}
                  </dl>
                  <small>
                    Reported annual pay and indicative intake, checked 30
                    December 2026. Pay can vary by office and intake counts may
                    span offices.{" "}
                    {name === "Slaughter and May" &&
                      "Trainee rates take effect 1 March 2027. "}
                    {name === "Kennedys" && "Pay shown is for London. "}
                    <a href={data.source}>Figures and context ↗</a>
                    {name === "Slaughter and May" && (
                      <>
                        {" "}
                        ·{" "}
                        <a href="https://www.slaughterandmay.com/careers/early-careers/the-training-contract/salary-funding-and-benefits/">
                          Salary dates ↗
                        </a>
                      </>
                    )}
                  </small>
                </>
              )}
            </section>
          )}
          <section className={s.card}>
            <h2>Applications and deadlines</h2>
            {data?.deadlines.length ? (
              calendar(all.filter((r) => r.firm === name))
            ) : (
              <p>
                No current closing date confirmed here. Check the relevant
                programme before planning your application.
              </p>
            )}
            {guide && (
              <>
                <p>{guide.process}</p>
                <p>
                  <strong>Try this.</strong> {guide.task}
                </p>
                {guide.sources.map((url, i) => (
                  <p key={url}>
                    <a href={url}>Recruitment source {i + 1} ↗</a>
                  </p>
                ))}
              </>
            )}
            {name === "Kennedys" && (
              <p>
                Prepare for a recorded interview if shortlisted. Check the{" "}
                <a href="https://www.kennedyslaw.com/media/k22fngbe/hr-grad-application-guide.pdf#page=4">
                  recruitment guide
                </a>{" "}
                and your invitation for the remaining stages.
              </p>
            )}
            {listing && <Evidence tracks={listing.tracks} />}
            {!listing && !guide && !data && (
              <p>
                This employer has no published profile here yet. You can still
                practise using your chosen firm.
              </p>
            )}
          </section>
          <section className={s.path}>
            {info?.routes.map((r, i) => (
              <details key={r.label} open={!i}>
                <summary>{r.label}</summary>
                <p>{r.application}</p>
                <ol>
                  {r.stages.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
                <div className={s.links}>
                  <Link href={"/plan" + query + "&route=" + i}>
                    Prepare for this route
                  </Link>
                  {r.sources.map((url, j) => (
                    <a key={url} href={url}>
                      Programme source {j + 1} ↗
                    </a>
                  ))}
                </div>
                {r.exercises.map((e, j) => (
                  <details key={e.title}>
                    <summary>{e.title} · worked example</summary>
                    <p>{e.prompt}</p>
                    <blockquote>{e.example}</blockquote>
                    <strong>What to look for in your draft</strong>
                    <ul>
                      {e.checks.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                    <p>{e.challenge}</p>
                    <div className={s.links}>
                      <Link
                        href={
                          "/plan/law" +
                          query +
                          "&route=" +
                          i +
                          "&task=programme-" +
                          i +
                          "-" +
                          j
                        }
                      >
                        Write your answer
                      </Link>
                    </div>
                  </details>
                ))}
              </details>
            ))}
          </section>
          {model && (
            <section className={s.card}>
              <h2>Why {name}?</h2>
              <p>
                Annotated example from a fictional applicant. Use your own
                evidence.
              </p>
              {model.map(([line, why]) => (
                <div key={line}>
                  <blockquote>{line}</blockquote>
                  <p>{why}</p>
                </div>
              ))}
            </section>
          )}
          <Link className="btn" href={"/plan" + query}>
            Build my plan
          </Link>
        </>
      )}
    </main>
  );
}
