"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowUp, ExternalLink } from "lucide-react";
import { employerKey, exampleFor, employers } from "./employers";
import { roleAdvice } from "./roleAdvice";
import type { Role } from "./feedback";
import s from "./cv.module.css";

export type Path = {
  id: string;
  name: string;
  group: string;
  area: Role;
  project: string;
  firms: string[];
};
export type Options = {
  paths: Path[];
  initialId: string;
  initialCompany: string;
  links: Record<string, string>;
};
export default function Tailor({
  options,
  changeArea,
}: {
  options: Options;
  changeArea: (area: Role) => void;
}) {
  const { paths, initialId, initialCompany, links } = options;
  const [id, choose] = useState(initialId);
  const [firm, setFirm] = useState(initialCompany);
  const career = paths.find((c) => c.id === id) ?? paths[0];
  const { lead, example: bullet } = roleAdvice[career.id];
  const name = firm.trim().replace(/\s+/g, " ");
  const { exact, example } = exampleFor(name, career.group, career.id);
  const key = employerKey(name);
  const source = Object.hasOwn(links, key) ? links[key] : null;
  const search = (topic: string) =>
    "https://www.google.com/search?" +
    new URLSearchParams({ q: name + " " + topic });
  const companies = [
    ...new Set([...career.firms, ...employers.map((e) => e.name)]),
  ];
  const query = new URLSearchParams({ career: career.id });
  if (name) query.set("company", name);
  return (
    <section className={s.section} id="tailor">
      <div className={s.sectionTitle}>
        <span>04</span>
        <div>
          <h2>Tailor your CV</h2>
          <p>
            Choose a role to see what to put first. Add a company to check its
            work and values.
          </p>
        </div>
      </div>
      <div className={s.fields}>
        <label>
          Target role
          <select value={career.id} onChange={(e) => choose(e.target.value)}>
            {[...new Set(paths.map((p) => p.group))].map((g) => (
              <optgroup key={g} label={g}>
                {paths
                  .filter((p) => p.group === g)
                  .map((p) => (
                    <option value={p.id} key={p.id}>
                      {p.name}
                    </option>
                  ))}
              </optgroup>
            ))}
          </select>
        </label>
        <label>
          Target company <small>Optional</small>
          <input
            value={firm}
            placeholder={"e.g. " + example.name}
            onChange={(e) => setFirm(e.target.value)}
            maxLength={64}
            list="cv-firms"
            autoComplete="off"
          />
          <datalist id="cv-firms">
            {companies.map((n) => (
              <option key={n} value={n} />
            ))}
          </datalist>
        </label>
      </div>
      <div className={s.focus} aria-live="polite">
        <div>
          <span className={s.kicker}>{career.name}</span>
          <h3>What to put first</h3>
          <p>{lead}</p>
        </div>
        <div className={s.sample}>
          <span className={s.kicker}>Illustrative bullet</span>
          <p>{bullet}</p>
          <small>Replace every detail with evidence from your own work.</small>
        </div>
      </div>
      <details className={s.project} key={career.id}>
        <summary>Need a project for this role?</summary>
        <p>{career.project}</p>
        <p>
          Save the output and one check you performed. Label the entry as an
          independent project or coursework.
        </p>
      </details>
      <div className={s.research}>
        <h3>{name ? "Research " + name : "How to research a company"}</h3>
        <p>
          Underline two tasks in the vacancy. Find a value on the firm’s own
          site and a recent project from the relevant team. Keep the link and
          date. Choose one experience where you made a similar decision.
        </p>
        {name && !exact && (
          <>
            <p>
              Check the official pages for {name}. The example below is from a
              different employer.
            </p>
            <div className={s.sources}>
              {source && (
                <a href={source} rel="noreferrer" target="_blank">
                  Recruitment source <ExternalLink size={14} />
                </a>
              )}
              <a
                href={search("official company values")}
                target="_blank"
                rel="noreferrer"
              >
                Search for values <ExternalLink size={14} />
              </a>
              <a
                href={search(career.name + " project case study")}
                target="_blank"
                rel="noreferrer"
              >
                Search for projects <ExternalLink size={14} />
              </a>
            </div>
          </>
        )}
        <div className={s.aside}>
          <span className={s.kicker}>
            {exact ? "Company example" : "Worked example"} · {example.name}
          </span>
          <div className={s.sources}>
            <a href={example.values} target="_blank" rel="noreferrer">
              {example.priority} <ExternalLink size={14} />
            </a>
            <a href={example.work} target="_blank" rel="noreferrer">
              {example.project} <ExternalLink size={14} />
            </a>
          </div>
          <p>{example.note}</p>
        </div>
        <p>
          Use the vacancy’s wording only when it fits. Your CV should show the
          action you took. Save your reasons for liking the firm’s project for
          the motivation question.
        </p>
      </div>
      <div className={s.actions}>
        <a
          href="#workshop"
          className="btn"
          onClick={() => changeArea(career.area)}
        >
          Write my bullet <ArrowUp size={16} />
        </a>
        <Link
          prefetch={false}
          className="btn alt"
          href={"/plan?" + query.toString()}
        >
          View my preparation plan
        </Link>
      </div>
    </section>
  );
}
