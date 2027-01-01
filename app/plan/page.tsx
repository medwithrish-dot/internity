import { paths as insurancePaths } from "@/lib/actuarialPaths";
import { briefings } from "@/app/learn/sectors/index/rehearsal";
import Stages from "./law/Stages";
import { buySideRole } from "@/lib/investingRoles";
import Link from "next/link";
import { ArrowLeft, ChevronDown, ExternalLink } from "lucide-react";
import {
  careers,
  cleanCompany,
  findCareer,
  planQuery,
} from "@/lib/careerPaths";
import { familyFor, careerMenu } from "@/lib/careerSearch";
import { lawRoute } from "@/lib/lawRoutes";
import { lawBriefs } from "@/lib/lawBriefs";
import { assignments } from "@/lib/planProgram";
import { viewer, storageReady } from "@/lib/store";
import { guides } from "@/app/mocks/paths";
import { routeNames, sourceLabel } from "@/app/learn/sectors/directory";
import { guideFor, recordFor } from "@/app/learn/sectors/index/catalogue";
import Evidence from "@/app/learn/sectors/index/Evidence";
import { employerRoutes } from "@/lib/employerSearch";
import { branchFor } from "@/lib/branches";
import Checklist from "./Checklist";
import s from "./plan.module.css";

export const metadata = {
  title: "Your career plan | Internity",
  robots: { index: false },
};

export default async function Plan({
  searchParams,
}: {
  searchParams: Promise<{
    career?: string;
    company?: string;
    guide?: string;
    route?: string;
  }>;
}) {
  const params = await searchParams;
  const career = findCareer(params.career),
    company = cleanCompany(params.company);
  const branch = branchFor(career.id);
  const law = career.role === "law",
    engineering = career.role === "engineering";
  const courses: Record<string, string> = {
    software: "python",
    data: "data",
    ai: "algorithms",
    product: "data",
    cloud: "systems",
    security: "systems",
    quant: "quant",
    asset: "investing",
    markets: "markets",
    accounting: "accounting",
    private: "valuation",
    research: "investing",
    wealth: "investing",
    risk: "quant",
    insurance: "quant",
  };
  const lesson =
    law || engineering || insurancePaths.some((p) => p.id === career.id)
      ? "/learn/courses?course=" +
        (career.id === "systems" ? "systems-engineering" : career.id)
      : "/learn/courses?course=" +
        (career.id === "consulting"
          ? "consulting"
          : (courses[career.role] ?? "valuation"));
  const query = planQuery(career.id, company);
  const family = familyFor(careers, career.id);
  const odds = ["insurance", "risk", "quant", "markets"].includes(career.role);
  const pack =
    career.role === "insurance"
      ? "insurance"
      : odds
        ? "quant"
        : career.role === "accounting"
          ? "accounting"
          : career.id.includes("consulting")
            ? "consulting"
            : "banking";
  const areas = law ? careerMenu(careers, "").areas : [];
  const routes = employerRoutes(career.role, company);
  const { premium } = await viewer();
  // A server-side entitlement is the only way to load paid instructions.
  const selection = law ? lawRoute(company, params.route) : undefined;
  const workshopUrl =
    "/plan/law" + query + (selection ? "&route=" + selection.index : "");
  const tasks = assignments(career, company, premium, params.route);
  const guide = guides.find(
    (g) =>
      (!g.region || g.region === "UK") &&
      g.name.toLowerCase() === company.toLowerCase(),
  );
  const sector = law ? "law" : engineering ? "engineering" : null;
  const profile = sector && company ? guideFor(sector, company) : undefined;
  const listing = sector && company ? recordFor(sector, company) : undefined;
  const employerKey = (profile?.name ?? guide?.name ?? "").toLowerCase();
  const rehearsal = briefings[employerKey];
  const checkout = Boolean(
    storageReady &&
    process.env.INTERNITY_CHECKOUT === "enabled" &&
    (process.env.STRIPE_PRICE_ID || process.env.STRIPE_ANNUAL_PRICE_ID) &&
    process.env.STRIPE_SECRET_KEY &&
    process.env.STRIPE_WEBHOOK_SECRET &&
    process.env.NEXT_PUBLIC_SITE_URL,
  );
  return (
    <main className={s.shell}>
      <Link href={"/" + query + "#career"} className={s.back}>
        <ArrowLeft size={16} /> Change career or company
      </Link>
      <div className={s.title}>
        <span className="eyebrow">
          Your preparation plan{company && " · " + company}
        </span>
        <h1>{career.name}</h1>
        <Link href={"/learn/roles?career=" + career.id} className="link">
          Compare this role with another →
        </Link>
        <p>
          {law ? (
            "Check your programme’s application requirements before choosing practice tasks."
          ) : (
            <>Start with {career.focus}. Choose either free activity first.</>
          )}
        </p>
      </div>
      {(career.id === "law" || areas.some((a) => a.id === career.id)) && (
        <details className={s.explain}>
          <summary>
            {career.id === "law"
              ? "Explore commercial practice areas"
              : "Change practice area"}{" "}
            <ChevronDown size={18} />
          </summary>
          <div className={s.guide}>
            <p>
              Choose a focus for your practice. You can apply for a general
              training contract without picking a specialism here.
            </p>
            {[findCareer("law"), ...areas].map((a) => (
              <p key={a.id}>
                {a.id === career.id ? (
                  <strong>{a.name} · Current plan</strong>
                ) : (
                  <Link
                    prefetch={false}
                    className="link"
                    href={
                      "/plan" +
                      planQuery(a.id, company) +
                      (selection ? "&route=" + selection.index : "")
                    }
                  >
                    {a.name} →
                  </Link>
                )}
                <br />
                Practise {a.focus}.
              </p>
            ))}
          </div>
        </details>
      )}
      {family && (
        <details className={s.explain}>
          <summary>
            Explore {family.name.toLowerCase()} roles <ChevronDown size={18} />
          </summary>
          <div className={s.guide}>
            {family.paths.map((path) => (
              <p key={path.id}>
                {career.id === path.id ? (
                  <strong>{path.name} · Current plan</strong>
                ) : (
                  <Link
                    className="link"
                    prefetch={false}
                    href={"/plan" + planQuery(path.id, company)}
                  >
                    {path.name} →
                  </Link>
                )}
                <br />
                Practise {path.focus}.
              </p>
            ))}
          </div>
        </details>
      )}
      {!law && (
        <details className={s.explain}>
          <summary>
            Practise by application stage <ChevronDown size={18} />
          </summary>
          <div className={s.guide}>
            <small>
              Choose the stages in your invitation. The order varies by
              programme.
            </small>
            <p>
              <Link className="link" href={"/learn/cv" + query + "#tailor"}>
                Application and CV →
              </Link>
              <br />
              {engineering
                ? "Show a design constraint, a measurement and the change you made after testing."
                : "Use one decision you made with incomplete data. Explain the evidence you trusted and the result."}
            </p>
            <p>
              <Link className="link" href={"/plan/assessment" + query}>
                Online assessment →
              </Link>
              <br />
              {engineering
                ? "Read scales and compare rates before tackling a technical problem. Check units at each step."
                : odds
                  ? "Practise conditional probability and expected values. Decide which outcomes belong in your denominator."
                  : "Compare tables and test what must follow from a short brief."}
            </p>
            <p>
              <Link className="link" href="/behavioural">
                Work preferences →
              </Link>
              <br />
              Weigh two useful habits. Think of a situation where you would
              switch between them.
            </p>
            <p>
              <Link className="link" href={"/plan/interview" + query}>
                Recorded interview →
              </Link>
              <br />
              Give a short example of your own contribution. Practise a
              technical follow-up on {career.focus}.
            </p>
            <p>
              <Link
                className="link"
                href={
                  engineering
                    ? "/interviews/studio?pack=engineering"
                    : "/interviews/studio?topic=Reasoning&pack=" + pack
                }
              >
                Interview studio →
              </Link>
              <br />
              {engineering
                ? "Defend your model. Which measurement would make you rethink your design?"
                : "Estimate a market or solve a puzzle aloud. Give your assumptions and a way to check the answer."}
            </p>
            <p>
              <Link className="link" href="/guides/assessment-centres">
                Assessment centre →
              </Link>
              <br />
              {engineering
                ? "Compare two designs on cost and performance. Prepare a short handover explaining the test still needed."
                : odds
                  ? "Explain one downside scenario to a client. Show how the recommendation changes if your probability estimate doubles."
                  : "Present a recommendation to a client. Be ready to defend the most uncertain input."}
            </p>
          </div>
        </details>
      )}
      {career.role === "quant" && (
        <div className={s.guide}>
          <Link className="link" href="/learn/quant">
            Daily quant interview practice →
          </Link>
          <p>
            Warm up with mental maths, solve a probability problem and defend
            your quote in a mock market.
          </p>
        </div>
      )}
      <Checklist
        law={law}
        key={query}
        career={career.id}
        company={company}
        query={query}
        tasks={tasks}
        checkout={checkout}
        workshopUrl={workshopUrl}
      >
        {law && (
          <Stages
            company={company}
            route={params.route}
            query={query}
            workshop={workshopUrl}
          />
        )}
        {buySideRole(career.role) && (
          <div className={s.guide}>
            <Link className="link" href="/mocks/finance#buy-side">
              Buy-side cases · What changed? →
            </Link>
            <p>
              A seller says a new process cut delays. Check how much would have
              improved anyway before you value the business.
            </p>
          </div>
        )}
        {branch && (
          <details className={s.explain}>
            <summary>
              What does this specialism involve? <ChevronDown size={18} />
            </summary>
            <div className={s.guide}>
              <p>
                {branch.purpose} {branch.routine}
              </p>
              <p>
                <strong>Try a project.</strong> {branch.project}
              </p>
              <p>
                <strong>Interview example.</strong> {branch.question}
              </p>
              <details>
                <summary>Check your thinking</summary>
                <p>{branch.solution}</p>
              </details>
              {branch.role === "insurance" && (
                <p>
                  General insurance and property &amp; casualty (P&amp;C)
                  describe the same broad field. Compare pricing for new
                  business with reserving for past claims.{" "}
                  <a
                    className="link"
                    href="https://actuaries.org.uk/about-us/practice-areas"
                  >
                    Explore the IFoA practice areas ↗
                  </a>
                </p>
              )}
              <Link className="link" href={"/learn/cv" + query + "#tailor"}>
                Tailor your CV
              </Link>
            </div>
          </details>
        )}
        {law && (
          <section className={s.full}>
            <div className={s.row}>
              <h2>Written applications and client cases</h2>
              <span>
                {lawBriefs(career, company, premium, params.route).length}{" "}
                {premium ? "exercises" : "free exercises"}
              </span>
            </div>
            {selection ? (
              <>
                <strong>{selection.route.label}</strong>
                <p>{selection.route.application}</p>
                <details>
                  <summary>Programme stages and sources</summary>
                  <ol>
                    {selection.route.stages.map((stage, i) => (
                      <li key={i}>{stage}</li>
                    ))}
                  </ol>
                  {selection.route.sources.map((url) => (
                    <p key={url}>
                      <a className="link" href={url}>
                        {new URL(url).hostname} ↗
                      </a>
                    </p>
                  ))}
                </details>
              </>
            ) : (
              <p>
                Try an 800-word personal statement or 1,000-word commercial
                essay. You can also set your own limit from the application
                form.
              </p>
            )}
            <div className="row">
              <Link className="btn" href={workshopUrl}>
                Open law workshop
              </Link>
              <Link className="link" href={workshopUrl + "&task=service"}>
                Try a 20-minute case →
              </Link>
            </div>
          </section>
        )}
        <details className={s.explain} open={params.guide === "1"}>
          <summary>
            How does this path work?
            <ChevronDown size={18} />
          </summary>
          <div className={s.guide}>
            <p>
              <strong>Choose a programme.</strong>{" "}
              {law
                ? "Look for open days and insight schemes early in your degree. Check each vacation scheme’s eligibility and whether the firm also accepts direct training contract applications."
                : engineering
                  ? "Compare summer internships with longer industrial placements. Check that your degree allows time in industry and look for graduate roles in your final year."
                  : "For UK spring weeks, look in year one of a three-year degree or year two of a four-year degree. Look for summer internships in your penultimate year and graduate schemes in your final year."}
            </p>
            <p>
              <strong>Show your fit.</strong> Find a vacancy at{" "}
              {company || "a company that interests you"}. Match your CV to two
              of its requirements and pick a project where you used a similar
              skill.
            </p>
            <p>
              <strong>Practise the selection process.</strong> An online
              assessment tests how you solve problems. A recorded interview such
              as HireVue asks you to explain your decisions. An assessment
              centre can add a group task, case or presentation.
            </p>
            <p>
              <strong>Work towards an offer.</strong>{" "}
              {law
                ? "Some firms assess vacation scheme participants for training contracts."
                : engineering
                  ? "Use a placement to build evidence of design, testing and teamwork for graduate interviews."
                  : "A spring week can lead to an internship interview and a summer placement can lead to a graduate job. You can also apply directly."}{" "}
              Check the advert for exact stages and eligibility.
            </p>
            <div className={s.links}>
              <Link href={lesson}>Start a crash course</Link>
              {(law || engineering) && (
                <Link href={"/interviews/studio?q=path-" + career.id + "-0"}>
                  Technical interview example
                </Link>
              )}
              <Link href={"/learn/cv" + query + "#tailor"}>CV workshop</Link>
              <Link href="/guides/online-assessments">Online tests</Link>
              <Link href="/guides/video-hirevue">Video interviews</Link>
              <Link href="/guides/assessment-centres">Assessment centres</Link>
              {guide && !profile && (
                <a href={guide.url}>
                  {guide.name} careers <ExternalLink size={14} />
                </a>
              )}
            </div>
          </div>
        </details>
        {!sector && guide && (
          <details className={s.explain} open={params.guide === "1"}>
            <summary>
              {guide.name} recruitment process <ChevronDown size={18} />
            </summary>
            <div className={s.guide}>
              <p>{guide.info}</p>
              <a href={guide.url} className="link">
                Check the employer guide ↗
              </a>
            </div>
          </details>
        )}
        {rehearsal && (
          <details className={s.explain}>
            <summary>
              {company} · Practise a case <ChevronDown size={18} />
            </summary>
            <div className={s.guide}>
              <small>Original Internity exercise</small>
              <p>{rehearsal[0]}</p>
              <details>
                <summary>Check your reasoning</summary>
                <p>{rehearsal[1]}</p>
                <p>
                  <strong>Change one assumption.</strong> {rehearsal[2]}
                </p>
                <p>How would this change your advice on {career.focus}?</p>
              </details>
            </div>
          </details>
        )}
        {profile && !selection && (
          <details className={s.explain} open={params.guide === "1"}>
            <summary>
              {profile.name} recruitment process <ChevronDown size={18} />
            </summary>
            <div className={s.guide}>
              <p>
                <strong>
                  {profile.routes.map((r) => routeNames[r]).join(" · ")}
                </strong>
              </p>
              <p>{profile.process}</p>
              <p>
                <strong>Practice idea.</strong> {profile.task}
              </p>
              <div className={s.links}>
                {profile.sources.map((url, i) => (
                  <a key={url} href={url} target="_blank" rel="noreferrer">
                    {sourceLabel(url)} source{" "}
                    {profile.sources.length > 1 ? i + 1 : ""}{" "}
                    <ExternalLink size={14} />
                  </a>
                ))}
              </div>
              <small>
                Check the dates, team and eligibility in the current advert.
                Processes can change by intake.
              </small>
            </div>
          </details>
        )}
        {routes.length > 0 && (
          <details className={s.explain}>
            <summary>
              {company} programme listings <ChevronDown size={18} />
            </summary>
            <div className={s.guide}>
              <p>
                Search these Trackr lists for {company}. The employer appeared
                in these programmes in December 2026. Check the current opening
                and team before applying.
              </p>
              <div className={s.links}>
                {routes.map((r) => (
                  <a key={r.url} href={r.url} target="_blank" rel="noreferrer">
                    {r.label} ↗
                  </a>
                ))}
              </div>
            </div>
          </details>
        )}
        {listing && (
          <details className={s.explain}>
            <summary>
              {listing.name} programme listings <ChevronDown size={18} />
            </summary>
            <div className={s.guide}>
              <Evidence tracks={listing.tracks} focus={career.focus} />
              <small>
                Trackr · December 2026. Check current eligibility, assessment
                stages and which materials are mandatory on the employer’s site.
              </small>
            </div>
          </details>
        )}
        {(law || engineering) && (
          <div className={s.links}>
            <Link href={"/learn/sectors/" + career.role + "/employers"}>
              All programme listings
            </Link>
            <Link href={"/learn/sectors/" + career.role + "#directory"}>
              Compare employers
            </Link>
            <Link href={"/learn/sectors/" + career.role + "#practice"}>
              {law
                ? "Critical thinking practice"
                : "Technical reasoning practice"}
            </Link>
          </div>
        )}
        {premium && (
          <Link className="link" href={"/shortlist" + query}>
            Compare firms and open your five-week schedule →
          </Link>
        )}
      </Checklist>
      <p className={s.disclaimer}>
        Independent practice for your career choice. Examples are fictional.
        Employers set their own questions and selection process.
      </p>
    </main>
  );
}
