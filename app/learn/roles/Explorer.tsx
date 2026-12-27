"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeftRight, ArrowRight } from "lucide-react";
import { profiles } from "./profiles";
import s from "./roles.module.css";

type Role = { id: string; name: string; group: string };
const dimensions = [
  ["purpose", "What’s in this role?"],
  ["routine", "A day as a junior"],
  ["maths", "Mathematics and tools"],
  ["question", "Try the work"],
  ["fit", "What you might enjoy or find difficult"],
  ["project", "Build your first project"],
] as const;

export default function Explorer({
  initial,
  roles,
}: {
  initial: [string, string];
  roles: Role[];
}) {
  const [pair, setPair] = useState(initial);
  const groups = Array.from(new Set(roles.map((r) => r.group)));
  const selected = pair.map((id) => roles.find((r) => r.id === id)!);
  function choose(a: string, b: string) {
    setPair([a, b]);
    const url = new URL(window.location.href);
    url.searchParams.set("career", a);
    url.searchParams.set("compare", b);
    window.history.replaceState(null, "", url);
  }
  return (
    <>
      <div className={s.picker}>
        {selected.map((role, i) => (
          <label key={i}>
            Role {i + 1}
            <select
              value={role.id}
              onChange={(e) =>
                choose(
                  i === 0 ? e.target.value : pair[0],
                  i === 1 ? e.target.value : pair[1],
                )
              }
            >
              {groups.map((group) => (
                <optgroup label={group} key={group}>
                  {roles
                    .filter((r) => r.group === group)
                    .map((r) => (
                      <option
                        key={r.id}
                        disabled={r.id === pair[1 - i]}
                        value={r.id}
                      >
                        {r.name}
                      </option>
                    ))}
                </optgroup>
              ))}
            </select>
          </label>
        ))}
        <button
          className="btn alt"
          aria-label="Swap roles"
          onClick={() => choose(pair[1], pair[0])}
        >
          <ArrowLeftRight size={18} />
        </button>
      </div>
      <div className={s.jumps}>
        <a href="#maths" className="link">
          Maths and tools
        </a>
        <a href="#question" className="link">
          Worked examples
        </a>
        <a href="#project" className="link">
          Project ideas
        </a>
      </div>
      <div className={s.comparison} key={pair.join("-")}>
        {dimensions.map(([field, label]) => (
          <section id={field} key={field}>
            <h2>{label}</h2>
            <div className={s.pair}>
              {selected.map((role) => {
                const entry = profiles[role.id];
                return (
                  <div className={s.cell} key={role.id}>
                    <h3>{role.name}</h3>
                    <p>{entry[field]}</p>
                    {field === "question" && (
                      <details>
                        <summary>See the working</summary>
                        <p>{entry.solution}</p>
                      </details>
                    )}
                    {field === "project" && (
                      <div className="row">
                        <Link
                          prefetch={false}
                          href={"/plan?career=" + role.id}
                          className="btn"
                        >
                          Build a plan <ArrowRight size={16} />
                        </Link>
                        <Link
                          className="link"
                          prefetch={false}
                          href={"/learn/cv?career=" + role.id + "#tailor"}
                        >
                          CV example
                        </Link>
                        {role.group === "Law" ||
                        role.group === "Engineering" ? (
                          <Link
                            className="link"
                            href={
                              "/learn/sectors/" +
                              role.group.toLowerCase() +
                              "#directory"
                            }
                          >
                            Find employers
                          </Link>
                        ) : (
                          <Link className="link" href="/learn/courses">
                            View courses
                          </Link>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
