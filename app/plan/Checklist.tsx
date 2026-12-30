"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ChevronDown,
  FileText,
  LockKeyhole,
  Video,
} from "lucide-react";
import {
  planCompletion,
  markStep,
  readSteps,
  type PlanState,
  type PlanStep,
} from "@/lib/planProgress";
import type { Task } from "@/lib/planProgram";
import s from "./plan.module.css";

const activities = [
  {
    id: "oa",
    path: "assessment",
    name: "Online assessment",
    desc: "20 questions with worked answers. Take 20 minutes or turn the timer off.",
    Icon: FileText,
  },
  {
    id: "video",
    path: "interview",
    name: "Video interview",
    desc: "One behavioural and one technical question. Free practice covers one role per 24 hours.",
    Icon: Video,
  },
] as const;

export default function Checklist({
  law,
  career,
  company,
  query,
  tasks,
  checkout,
  workshopUrl,
  children,
}: {
  law: boolean;
  career: string;
  company: string;
  query: string;
  tasks: Task[] | null;
  checkout: boolean;
  workshopUrl: string;
  children: React.ReactNode;
}) {
  const [saved, update] = useState<PlanState>();
  const done = saved ?? {};
  const [temporary, flag] = useState(false);
  useEffect(() => {
    const refresh = () => update(readSteps(career, company));
    const frame = requestAnimationFrame(refresh);
    window.addEventListener("pageshow", refresh);
    window.addEventListener("storage", refresh);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pageshow", refresh);
      window.removeEventListener("storage", refresh);
    };
  }, [career, company]);
  function toggle(id: PlanStep) {
    const value = !done[id];
    if (!markStep(career, company, id, value)) flag(true);
    update({ ...done, [id]: value });
  }
  const count = activities.filter((a) => done[a.id]).length;
  const { completed, total, percent } = planCompletion(
    done,
    law,
    tasks?.map((t) => t.id) ?? [],
  );
  const label = tasks ? "Your plan" : "Starter plan";
  return (
    <>
      <section className={s.progress} aria-label="Plan progress">
        <div className={s.row} role="status">
          <b>
            {label}
            {saved && " · " + percent + "% complete"}
          </b>
          {saved && (
            <span>
              {completed} of {total} steps
            </span>
          )}
        </div>
        <progress aria-label={label} value={completed} max={total} />
        {law && (
          <Link className={s.back} href={workshopUrl}>
            {done.writing ? (
              <>
                <Check size={16} /> Draft reviewed
              </>
            ) : (
              "Review one draft in the writing workshop →"
            )}
          </Link>
        )}
        {completed === total && (
          <div className={s.finished}>
            <Link
              className={s.back}
              href={"/?career=" + encodeURIComponent(career) + "#career"}
            >
              Choose another plan <ArrowRight size={16} />
            </Link>
            <small>
              Pick a different role or employer. Your progress here stays in
              this browser.
            </small>
          </div>
        )}
      </section>
      {children}
      <section className={s.starter}>
        <div className={s.row}>
          <h2>{law ? "Tests and interviews" : "Free practice"}</h2>
          <span>{count} of 2 complete</span>
        </div>
        <div className={s.activities}>
          {activities.map(({ id, name, desc, path, Icon }) => (
            <Link key={id} href={"/plan/" + path + query}>
              <div className={s.row}>
                <Icon size={23} aria-hidden />
                {done[id] && (
                  <span>
                    <Check size={15} /> Complete
                  </span>
                )}
              </div>
              <h3>
                {law && id === "oa" ? "Mixed reasoning assessment" : name}
              </h3>
              <p>{desc}</p>
              <strong>
                {done[id]
                  ? "Try again"
                  : id === "oa"
                    ? "Start assessment"
                    : "Try interview"}{" "}
                <ArrowRight size={17} />
              </strong>
            </Link>
          ))}
        </div>
        <div className={s.note}>
          Progress stays in this browser.{" "}
          <Link href={"/learn/cv" + query + "#tailor"}>
            Open the free CV workshop
          </Link>
        </div>
      </section>
      <section className={s.full}>
        <div className={s.row}>
          <h2>Full preparation plan</h2>
          <span>Premium</span>
        </div>
        {tasks ? (
          <>
            <p>
              {tasks.filter((t) => done[t.id]).length} of {tasks.length} steps
              complete. Open any step to practise.
            </p>
            {tasks.map((t, i) => (
              <details className={s.task} key={t.id}>
                <summary>
                  <span>
                    {done[t.id] ? (
                      <Check aria-label="Complete" size={17} />
                    ) : (
                      i + 1
                    )}
                  </span>
                  {t.title}
                  <small>{t.time}</small>
                  <ChevronDown size={18} />
                </summary>
                <div className={s.body}>
                  <p>{t.instruction}</p>
                  <p className={s.exercise}>{t.activity}</p>
                  {t.debrief && (
                    <details className={s.debrief}>
                      <summary>Compare your recommendation</summary>
                      <p>{t.debrief}</p>
                    </details>
                  )}
                  <div className={s.links}>
                    {t.links.map(([name, url]) => (
                      <Link key={url} href={url} prefetch={false}>
                        {name} <ArrowRight size={14} />
                      </Link>
                    ))}
                  </div>
                  <label>
                    <input
                      type="checkbox"
                      checked={!!done[t.id]}
                      onChange={() => toggle(t.id)}
                    />{" "}
                    Mark this step complete
                  </label>
                </div>
              </details>
            ))}
            {temporary && (
              <p role="status">
                Browser storage is unavailable. Your changes only last on this
                page.
              </p>
            )}
          </>
        ) : (
          <>
            <p>
              Go from CV to final interview with five steps tailored to your
              career.
            </p>
            <ul>
              {(law
                ? [
                    "Firm research, CV evidence and written answers",
                    "Critical thinking, workplace judgement and two mocks",
                    "Recorded interview and technical follow-up",
                    "Board memo and group pitch with partner challenges",
                    "Trainee, HR and partner conversations",
                  ]
                : [
                    "CV evidence for your role",
                    "Two recommended mocks and a skills drill",
                    "Five recorded questions and a technical follow-up",
                    "Assessment centre case and worked solution",
                    "Final interview preparation",
                  ]
              ).map((label) => (
                <li key={label}>
                  <LockKeyhole aria-hidden size={16} />
                  {label}
                </li>
              ))}
            </ul>
            <div className={s.row}>
              <Link href="/pricing#premium" className="link">
                Compare plans <ArrowRight size={16} />
              </Link>
              {!checkout && <small>Paid signups are currently closed.</small>}
            </div>
          </>
        )}
      </section>
    </>
  );
}
