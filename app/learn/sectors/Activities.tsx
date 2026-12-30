"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDown, ArrowUpRight, ArrowRight } from "lucide-react";
import {
  groupName,
  matches,
  sourceLabel,
  routeNames,
  type Employer,
} from "./directory";
import type { courses } from "./course";
import s from "./sectors.module.css";
import { careers, planQuery } from "@/lib/careerPaths";

export function PracticeLinks({
  employer,
}: {
  employer: Pick<Employer, "name" | "career">;
}) {
  const [selected, choose] = useState(employer.career);
  const sector = careers.find((c) => c.id === employer.career)?.role;
  const query = planQuery(selected, employer.name);
  return (
    <div className={s.practiceLinks}>
      <label>
        Practice focus
        <select value={selected} onChange={(e) => choose(e.target.value)}>
          {careers
            .filter((c) => c.role === sector)
            .map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
        </select>
      </label>
      <div className="row">
        <Link className="btn" prefetch={false} href={"/plan" + query}>
          Build a plan <ArrowRight size={15} />
        </Link>
        {sector === "law" && (
          <Link
            className="link"
            prefetch={false}
            href={"/plan/law" + query + "&task=seat-file"}
          >
            Practice area case
          </Link>
        )}
        {sector === "law" && (
          <Link className="link" prefetch={false} href={"/plan/law" + query}>
            Written application practice
          </Link>
        )}
        <Link
          className="link"
          prefetch={false}
          href={"/plan/assessment" + query}
        >
          20 questions
        </Link>
        <Link
          className="link"
          prefetch={false}
          href={"/plan/interview" + query}
        >
          Video questions
        </Link>
        <Link
          className="link"
          prefetch={false}
          href={"/learn/cv" + query + "#tailor"}
        >
          CV advice
        </Link>
      </div>
      <small>
        Choose what to practise. Check the employer’s listed vacancies for
        available roles.
      </small>
    </div>
  );
}

export function Directory({ employers }: { employers: Employer[] }) {
  const [query, setQuery] = useState("");
  const [route, setRoute] = useState("");
  const [limit, setLimit] = useState(6);
  const filters = Object.entries(routeNames).filter(([key]) =>
    employers.some((e) => e.routes.some((r) => r === key)),
  );
  const results = employers.filter((e) => matches(e, route, query));
  return (
    <>
      {employers.some((e) => groupName(e.name)) && (
        <div className="row">
          {["Magic Circle", "US firm"].map((group) => (
            <button
              key={group}
              type="button"
              aria-pressed={query === group}
              className={query === group ? "btn" : "btn alt"}
              onClick={() => {
                setQuery(query === group ? "" : group);
                setRoute("");
                setLimit(6);
              }}
            >
              {group === "US firm" ? "US firms in London" : group}
            </button>
          ))}
        </div>
      )}
      <div className={s.fields}>
        <label>
          Search employers and stages
          <input
            type="search"
            placeholder="Try a name or assessment"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setLimit(6);
            }}
          />
        </label>
        <label>
          Route
          <select
            value={route}
            onChange={(e) => {
              setRoute(e.target.value);
              setLimit(6);
            }}
          >
            <option value="">All routes</option>
            {filters.map(([r, label]) => (
              <option key={r} value={r}>
                {label}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="row spread">
        <small role="status">
          {results.length} of {employers.length} employers
        </small>
        {(query || route) && (
          <button
            className="link"
            onClick={() => {
              setQuery("");
              setRoute("");
              setLimit(6);
            }}
          >
            Clear filters
          </button>
        )}
      </div>
      <div>
        {results.slice(0, limit).map((e) => {
          const source = sourceLabel(e.sources[0]);
          return (
            <details key={e.name} className={s.employer}>
              <summary>
                <span>
                  <strong>{e.name}</strong>
                  <small>
                    {groupName(e.name) && groupName(e.name) + " · "}
                    {e.routes.map((r) => routeNames[r]).join(" · ")}
                  </small>
                </span>
                <span className={s.badge}>
                  {source === "Employer"
                    ? "Employer guide"
                    : source === "Trackr"
                      ? "Trackr lead"
                      : "Gradcracker"}
                </span>
                <ChevronDown size={19} />
              </summary>
              <div className={s.body}>
                <p>{e.process}</p>
                {source === "Trackr" && (
                  <p>
                    Check the employer’s advert for selection stages. This
                    listing only identifies a route to explore.
                  </p>
                )}
                <div className={s.task}>
                  <b>Try this before applying</b>
                  <p>{e.task}</p>
                </div>
                <div>
                  <b>Take it into the interview</b>
                  <p>
                    Find one recent {groupName(e.name) ? "matter" : "project"}{" "}
                    on {e.name}’s site. Who needed a decision, and what limited
                    their options? Connect it to one choice you made in your own
                    work. Practise a 60-second answer, then explain what would
                    change your mind.
                  </p>
                </div>
                <div className="row spread">
                  <div className="row">
                    {e.sources.map((href, index) => {
                      const title = sourceLabel(href);
                      const number =
                        e.sources.filter((x) => sourceLabel(x) === title)
                          .length > 1
                          ? " " +
                            e.sources
                              .slice(0, index + 1)
                              .filter((x) => sourceLabel(x) === title).length
                          : "";
                      return (
                        <a
                          key={href}
                          href={href}
                          className="link"
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={
                            e.name +
                            " · " +
                            title +
                            number +
                            " (opens in a new tab)"
                          }
                        >
                          {title}
                          {number}
                          <ArrowUpRight size={15} />
                        </a>
                      );
                    })}
                  </div>
                </div>
                <PracticeLinks employer={e} />
              </div>
            </details>
          );
        })}
      </div>
      {results.length === 0 ? (
        <p>No matches yet. Try a shorter name or clear the route filter.</p>
      ) : limit < results.length ? (
        <div className="row">
          <button className="btn alt" onClick={() => setLimit(limit + 6)}>
            Show {Math.min(6, results.length - limit)} more
          </button>
          <button className="link" onClick={() => setLimit(employers.length)}>
            Show all results
          </button>
        </div>
      ) : null}
    </>
  );
}

export function Practice({
  questions,
}: {
  questions: (typeof courses)["law"]["exercises"];
}) {
  const [answers, setAnswers] = useState<number[]>([]);
  const [index, setIndex] = useState(0);
  const [skill, text, options, correct, reason] = questions[index];
  const picked = answers[index];
  const score = answers.filter((v, i) => questions[i][3] === v).length;
  return (
    <div className={s.quiz}>
      <div className="row spread">
        <b>{skill}</b>
        <small>
          Question {index + 1} of {questions.length}
        </small>
      </div>
      <progress
        value={answers.length}
        max={questions.length}
        aria-label="Questions answered"
      />
      <fieldset key={index}>
        <legend>{text}</legend>
        {options.map((o, j) => (
          <button
            className={
              picked === undefined
                ? ""
                : j === correct
                  ? s.right
                  : j === picked
                    ? s.wrong
                    : ""
            }
            aria-pressed={picked === j}
            type="button"
            disabled={picked !== undefined}
            key={o}
            onClick={() => setAnswers([...answers, j])}
          >
            {o}
          </button>
        ))}
      </fieldset>
      <div role="status">
        {picked !== undefined && (
          <div className={s.task}>
            <b>
              {picked === correct ? "Correct" : "Answer · " + options[correct]}
            </b>
            <p>{reason}</p>
          </div>
        )}
      </div>
      <div className="row spread">
        {answers.length === questions.length ? (
          <>
            <b>
              {score} of {questions.length} correct
            </b>
            <button
              className="btn alt"
              onClick={() => {
                setAnswers([]);
                setIndex(0);
              }}
            >
              Try again
            </button>
          </>
        ) : picked !== undefined ? (
          <button className="btn" onClick={() => setIndex(index + 1)}>
            Next question <ArrowRight size={16} />
          </button>
        ) : null}
      </div>
    </div>
  );
}
