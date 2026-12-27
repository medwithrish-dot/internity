import Link from "next/link";
import { ArrowLeft, ChevronDown, ExternalLink } from "lucide-react";
import { cleanCompany, findCareer, planQuery } from "@/lib/careerPaths";
import { assignments } from "@/lib/planProgram";
import { viewer, storageReady } from "@/lib/store";
import { guides } from "@/app/mocks/paths";
import Checklist from "./Checklist";
import s from "./plan.module.css";

export const metadata = {
  title: "Your career plan | Internity",
  robots: { index: false },
};

export default async function Plan({
  searchParams,
}: {
  searchParams: Promise<{ career?: string; company?: string; guide?: string }>;
}) {
  const params = await searchParams;
  const career = findCareer(params.career),
    company = cleanCompany(params.company);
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
    law || engineering
      ? "/learn/sectors/" + career.role
      : "/learn/courses?course=" +
        (career.id === "consulting"
          ? "consulting"
          : (courses[career.role] ?? "valuation"));
  const query = planQuery(career.id, company);
  const { premium } = await viewer();
  // A server-side entitlement is the only way to load paid instructions.
  const tasks = assignments(career, company, premium);
  const guide = guides.find(
    (g) =>
      (!g.region || g.region === "UK") &&
      g.name.toLowerCase() === company.toLowerCase(),
  );
  const checkout = Boolean(
    storageReady &&
    process.env.INTERNITY_CHECKOUT === "enabled" &&
    process.env.STRIPE_PRICE_ID &&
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
        <p>Start with {career.focus}. Choose either free activity first.</p>
      </div>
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
            {company || "a company that interests you"}. Match your CV to two of
            its requirements and pick a project where you used a similar skill.
          </p>
          <p>
            <strong>Practise the selection process.</strong> An online
            assessment tests how you solve problems. A recorded interview such
            as HireVue asks you to explain your decisions. An assessment centre
            can add a group task, case or presentation.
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
            <Link href={"/learn/cv" + query + "#tailor"}>CV workshop</Link>
            <Link href="/guides/online-assessments">Online tests</Link>
            <Link href="/guides/video-hirevue">Video interviews</Link>
            <Link href="/guides/assessment-centres">Assessment centres</Link>
            {guide && (
              <a href={guide.url}>
                {guide.name} careers <ExternalLink size={14} />
              </a>
            )}
          </div>
        </div>
      </details>
      {premium && (
        <Link className="link" href={"/shortlist" + query}>
          Compare firms and open your five-week schedule →
        </Link>
      )}
      <Checklist
        key={query}
        career={career.id}
        company={company}
        query={query}
        tasks={tasks}
        checkout={checkout}
      />
      <p className={s.disclaimer}>
        Independent practice for your career choice. Examples are fictional.
        Employers set their own questions and selection process.
      </p>
    </main>
  );
}
