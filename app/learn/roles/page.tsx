import Link from "next/link";
import { careers } from "@/lib/careerPaths";
import { profiles, comparisonPair } from "./profiles";
import Explorer from "./Explorer";
import s from "./roles.module.css";

export const metadata = {
  title: "Compare careers and practise the work | Internity",
  description:
    "Compare real tasks, maths and skills in finance, consulting, law and engineering with worked examples for each role.",
};

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ career?: string; compare?: string }>;
}) {
  const { career, compare } = await searchParams;
  const pair = comparisonPair(career, compare);
  const roles = careers
    .filter((c) => c.group !== "Technology" && Object.hasOwn(profiles, c.id))
    .map(({ id, name, group }) => ({ id, name, group }));
  const selected: [string, string] = [
    pair[0],
    roles.some((r) => r.id === pair[1])
      ? pair[1]
      : pair[0] === "banking"
        ? "markets"
        : "banking",
  ];
  return (
    <main className={"page stack " + s.shell}>
      <div className="row spread">
        <Link href="/learn" className="link">
          ← Student guides
        </Link>
        <Link href="/learn/finance#compare" className="link">
          Compare finance desks →
        </Link>
      </div>
      <div className={s.banner}>
        <span className="eyebrow">Career explorer · {roles.length} roles</span>
        <h1>Compare roles</h1>
        <p>
          Choose two jobs and try a small piece of each. These fictional
          assignments show what a junior might do. Exact tasks and entry
          requirements vary by team.
        </p>
      </div>
      <Explorer key={selected.join(":")} initial={selected} roles={roles} />
      <section className="panel stack">
        <h2>Check the fit</h2>
        <p>
          Which problem did you want to keep working on? Take one job advert for
          each role and underline its first three responsibilities. Mark one you
          could demonstrate now and one you would need to learn.
        </p>
        <div className="row">
          <Link href="/learn/cv" className="btn alt">
            Draft a CV bullet
          </Link>
          <Link href="/interviews/stories" className="btn alt">
            Prepare a project story
          </Link>
        </div>
        <details className={s.sources}>
          <summary>Further reading</summary>
          <div className="row">
            <a
              className="link"
              href="https://www.prospects.ac.uk/job-profiles/browse-sector/accountancy-banking-and-finance/"
            >
              Finance careers
            </a>
            <a
              className="link"
              href="https://www.prospects.ac.uk/job-profiles/investment-analyst/"
            >
              Investment analysis
            </a>
            <a
              className="link"
              href="https://www.prospects.ac.uk/job-profiles/management-consultant/"
            >
              Consulting
            </a>
            <a
              className="link"
              href="https://communities.actuaries.org.uk/qualify/become-an-actuary/what-is-an-actuary/"
            >
              Actuarial work
            </a>
            <a
              className="link"
              href="https://www.prospects.ac.uk/job-profiles/software-engineer/"
            >
              Software engineering
            </a>
            <a
              className="link"
              href="https://www.prospects.ac.uk/job-profiles/solicitor/"
            >
              Solicitors
            </a>
            <a
              className="link"
              href="https://www.engc.org.uk/our-role-as-regulator/setting-standards/uk-spec-professional-engineering-competence-and-commitment"
            >
              Engineering standards
            </a>
          </div>
        </details>
      </section>
    </main>
  );
}
