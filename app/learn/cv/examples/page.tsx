import Link from "next/link";
import { ArrowLeft, ArrowRight, Download } from "lucide-react";
import { students, type Field } from "./students";
import s from "./examples.module.css";

export const metadata = {
  title: "Student CV examples | Internity",
  description:
    "Compare first drafts and stronger student CVs for finance, law and engineering.",
};
const fields = Object.keys(students) as Field[];
const url = (field: Field, weak: boolean) =>
  "/learn/cv/examples?field=" + field.toLowerCase() + (weak ? "&draft=1" : "");
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ field?: string; draft?: string }>;
}) {
  const params = await searchParams;
  const field =
    fields.find((f) => f.toLowerCase() === params.field) ?? "Finance";
  const weak = params.draft === "1",
    index = weak ? 1 : 0;
  const cv = students[field];
  const [benefit, limit, next] = weak ? cv.weak : cv.strong;
  const version = weak ? "Weak draft" : "Strong example";
  const section = (title: string, entries: typeof cv.projects) => (
    <>
      <h3>{title}</h3>
      {entries.map((entry) => (
        <div key={entry.title}>
          <div className={s.row}>
            <b>{entry.title}</b>
            <span>{entry.date}</span>
          </div>
          <div className={s.sub}>
            <span>{entry.subtitle}</span>
            <span>{entry.location}</span>
          </div>
          <ul>
            {entry.lines.map((pair) => (
              <li key={pair[0]}>{pair[index]}</li>
            ))}
          </ul>
        </div>
      ))}
    </>
  );
  return (
    <main className={s.main}>
      <Link className="link" href="/learn/cv#template">
        <ArrowLeft size={16} /> CV workshop
      </Link>
      <h1>What makes a strong CV?</h1>
      <p>
        Compare two drafts from the same fictional applicant. The experience
        stays the same. Look at what you can tell about the person’s decisions
        in each version.
      </p>
      <div className={s.controls} id="versions">
        <nav aria-label="Career field">
          {fields.map((f) => (
            <Link
              key={f}
              aria-current={f === field ? "page" : undefined}
              href={url(f, weak)}
              scroll={false}
            >
              {f}
            </Link>
          ))}
        </nav>
        <nav aria-label="CV version">
          {[false, true].map((v) => (
            <Link
              key={String(v)}
              aria-current={weak === v ? "page" : undefined}
              href={url(field, v)}
              scroll={false}
            >
              {v ? "Weak draft" : "Strong example"}
            </Link>
          ))}
        </nav>
      </div>
      <div className={s.layout}>
        <article className={s.cv} aria-label={field + " CV · " + version}>
          <h2>{cv.name}</h2>
          <div className={s.contact}>
            {cv.city}, UK · {cv.email} · [Phone] · [Profile]
          </div>
          <h3>Education</h3>
          <div className={s.row}>
            <b>Northbridge University</b>
            <span>{cv.dates}</span>
          </div>
          <div className={s.sub}>
            <span>{cv.course}</span>
            <span>{cv.city}, UK</span>
          </div>
          <ul>
            <li>{cv.academic[index]}</li>
          </ul>
          <div className={s.row}>
            <b>{cv.college}</b>
            <span>{field === "Finance" ? "2024 – 2026" : "2023 – 2025"}</span>
          </div>
          <ul>
            <li>{cv.grades}</li>
          </ul>
          {section(
            field === "Law"
              ? "Legal experience and competitions"
              : "Projects and competitions",
            cv.projects,
          )}
          {section("Work experience and leadership", cv.work)}
          <h3>Skills and interests</h3>
          <ul>
            {cv.skills.map((pair) => (
              <li key={pair[0]}>{pair[index]}</li>
            ))}
          </ul>
        </article>
        <aside className={s.notes} aria-label="CV feedback">
          <span>{version}</span>
          <h2>{cv.target}</h2>
          <h3>What works</h3>
          <p>{benefit}</p>
          <h3>{weak ? "What lets it down" : "What’s still missing"}</h3>
          <p>{limit}</p>
          <h3>One change to make</h3>
          <p>{next}</p>
          <Link className="link" href={url(field, !weak) + "#versions"}>
            Read the {weak ? "stronger version" : "weak draft"}{" "}
            <ArrowRight size={16} />
          </Link>
          <a
            className="btn alt"
            href={"/cv-examples/" + field.toLowerCase() + ".pdf"}
            download
          >
            <Download size={16} /> Both CVs · PDF
          </a>
        </aside>
      </div>
      <div className={s.practice}>
        <b>Try it on your CV</b>
        <p>
          Pick a bullet. What did you do yourself, what evidence did you use and
          what changed? Use a number only if you can explain it. Leave out
          private details and follow the employer’s application instructions.
        </p>
        <Link
          className="link"
          href={
            "/learn/cv?career=" +
            (field === "Law"
              ? "law"
              : field === "Engineering"
                ? "mechanical"
                : "banking") +
            "#workshop"
          }
        >
          Rewrite a bullet <ArrowRight size={16} />
        </Link>
      </div>
    </main>
  );
}
