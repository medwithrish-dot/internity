"use client";

import EmployerInput from "@/components/EmployerInput";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ClipboardList, Video } from "lucide-react";
import { careers, cleanCompany, planQuery } from "@/lib/careerPaths";
import styles from "./freeMock.module.css";

// Only the entitled branch of the server page renders this lazy component.
// Keep both question generators out of the free preview's initial JS.
export const PremiumMockLibrary = dynamic(() => import("./MockLibrary"), {
  loading: () => (
    <main className="page" role="status">
      Loading mock library…
    </main>
  ),
});

const groups = Array.from(new Set(careers.map((c) => c.group)));
const assessment = {
  name: "Start assessment",
  detail: "20 questions · 20 minutes or untimed",
  path: "/plan/assessment",
  icon: ClipboardList,
};
const interview = {
  name: "Try a video interview",
  detail:
    "Behavioural and technical · One free pair per 24 hours · Record or type",
  path: "/plan/interview",
  icon: Video,
};

type Props = {
  role?: string;
  career?: string;
  company?: string;
  video?: boolean;
  fallback?: boolean;
};

export default function FreeMockPreview({
  role,
  career,
  company,
  video,
  fallback,
}: Props) {
  const start =
    careers.find((c) => c.id === career && (!role || c.role === role)) ??
    careers.find((c) => c.id === role) ??
    careers.find((c) => c.role === role) ??
    careers[0];
  const [firm, type] = useState(cleanCompany(company));
  const [selected, select] = useState(start.id);
  const current = careers.find((c) => c.id === selected) ?? start;
  const activities = video ? [interview, assessment] : [assessment, interview];
  return (
    <main className={styles.page}>
      {career === start.id && (
        <Link className="link" href={"/plan" + planQuery(start.id, company)}>
          Back to your plan
        </Link>
      )}
      <div className="eyebrow">Mock library · Free practice</div>
      <h1>{video ? "Rehearse your interview" : "Practise for your role"}</h1>
      <p className={styles.intro}>
        Choose a role to try an assessment with worked answers and a practice
        interview. No account needed.
      </p>
      <Link href="/behavioural" className="link">
        Behavioural assessments · 4 sets of 12 work preference scales →
      </Link>
      {fallback && (
        <p className={styles.notice} role="status">
          The custom test builder is unavailable. Both free activities below
          still work.
        </p>
      )}
      <form className={styles.form} method="get" action={activities[0].path}>
        <div className={styles.inputs}>
          <div>
            <label htmlFor="mock-career">Role</label>
            <select
              id="mock-career"
              name="career"
              value={selected}
              onChange={(e) => select(e.target.value)}
            >
              {groups.map((group) => (
                <optgroup
                  key={group}
                  disabled={group === "Technology"}
                  label={
                    group === "Technology"
                      ? "Technology · Work in progress"
                      : group
                  }
                >
                  {careers
                    .filter((c) => c.group === group)
                    .map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                </optgroup>
              ))}
            </select>
          </div>
          <EmployerInput
            key={current.id}
            role={current.role}
            preferred={current.firms}
            optional
            value={firm}
            change={type}
          />
        </div>
        <p className={styles.note}>
          Your role sets the topics. Add a company for context. Internity writes
          these practice questions independently.
        </p>
        {current.role === "law" && (
          <button type="submit" className="btn alt" formAction="/plan/law">
            Practise written applications and cases{" "}
            <ArrowRight size={16} aria-hidden />
          </button>
        )}
        <div className={styles.choices}>
          {activities.map(({ path, name, detail, icon: Icon }) => (
            <button key={path} type="submit" formAction={path}>
              <Icon size={23} aria-hidden />
              <span>
                <b>{name}</b>
                <small>{detail}</small>
              </span>
              <ArrowRight size={19} aria-hidden />
            </button>
          ))}
        </div>
        <button className="link" formAction="/plan" type="submit">
          See my free preparation plan <ArrowRight size={15} aria-hidden />
        </button>
      </form>
      <div className={styles.more}>
        <div>
          <h2>Want a fresh set each time?</h2>
          <p>
            Premium includes 100 assessments and 100 video interviews for each
            of 18 tracks.
          </p>
        </div>
        <Link className="link" href="/pricing#premium">
          See Premium <ArrowRight size={16} aria-hidden />
        </Link>
      </div>
    </main>
  );
}
