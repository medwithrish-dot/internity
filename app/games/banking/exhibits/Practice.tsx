"use client";

import { useState, useEffect } from "react";
import { ChartPie, Clock3, Check, X } from "lucide-react";
import {
  cases,
  people,
  fields,
  choices,
  solution,
  clues,
  deduction,
  type Exhibit,
} from "./cases";
import s from "./exhibits.module.css";

const colours = [
  "#3558e7",
  "#06887d",
  "#ee9c39",
  "#8157cd",
  "#e05966",
  "#55b6d6",
  "#526582",
];
const total = cases.length + 1;
const duration = 20 * 60;

function expired(deadline: number) {
  return !!deadline && Date.now() >= deadline;
}

function sector(angle: number) {
  return [
    50 + 48 * Math.sin((angle * Math.PI) / 50),
    50 - 48 * Math.cos((angle * Math.PI) / 50),
  ].join(" ");
}
function Evidence({ data }: { data: Exhibit }) {
  const [highlight, setHighlight] = useState("");
  return (
    <section className={s.evidence}>
      <h3>{data.title}</h3>
      <p>{data.note}</p>
      {data.tables?.map((table) => (
        <table className={s.data} key={table.title}>
          <caption>{table.title}</caption>
          <thead>
            <tr>
              {table.columns.map((title) => (
                <th key={title} scope="col">
                  {title}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map(([heading, ...cells]) => (
              <tr key={heading}>
                <th scope="row">{heading}</th>
                {cells.map((cell, i) => (
                  <td key={i}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      ))}
      {data.pies && (
        <div className={s.pies}>
          {data.pies.map((pie) => {
            const pick = (label: string) =>
              setHighlight(label === highlight ? "" : label);
            return (
              <div className={s.pie} key={pie.title}>
                <strong>{pie.title}</strong>
                <svg viewBox="0 0 100 100" aria-hidden="true">
                  {pie.shares.map((share, i) => {
                    const start = pie.shares
                      .slice(0, i)
                      .reduce((a, b) => a + b, 0);
                    return (
                      <path
                        key={pie.labels[i]}
                        d={`M50 50 L${sector(start)} A48 48 0 ${share > 50 ? 1 : 0} 1 ${sector(start + share)} Z`}
                        stroke="white"
                        strokeWidth="1"
                        fill={colours[i]}
                        opacity={
                          !highlight || highlight === pie.labels[i] ? 1 : 0.3
                        }
                        onClick={() => pick(pie.labels[i])}
                      >
                        <title>{`${pie.labels[i]} · ${share}%`}</title>
                      </path>
                    );
                  })}
                </svg>
                <div>
                  {pie.labels.map((label, i) => (
                    <button
                      key={label}
                      aria-label={
                        pie.title + " " + label + " " + pie.shares[i] + "%"
                      }
                      aria-pressed={highlight === label}
                      onClick={() => pick(label)}
                    >
                      <i style={{ background: colours[i] }} />
                      {label}
                      <b>{pie.shares[i]}%</b>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

function emptyGrid() {
  return people.map(() => fields.map(() => -1));
}
function formatTime(seconds: number) {
  return [Math.floor(seconds / 60), seconds % 60]
    .map((num) => String(num).padStart(2, "0"))
    .join(":");
}

export default function Practice() {
  const [phase, setPhase] = useState<"intro" | "run" | "finish" | "review">(
    "intro",
  );
  const [index, setIndex] = useState(0);
  const [deadline, setDeadline] = useState(0);
  const [left, setLeft] = useState(duration);
  const [answers, setAnswers] = useState(() => cases.map(() => -1));
  const [grid, setGrid] = useState(emptyGrid);
  const [marks, setMarks] = useState<Record<string, number>>({});
  const [field, setField] = useState(0);
  const running = phase === "run" || phase === "finish";
  const active = cases[index];
  const complete = [
    ...answers.map((n) => n >= 0),
    grid.every((row) => row.every((n) => n >= 0)),
  ];
  const count = complete.filter(Boolean).length;
  const right = cases.filter((item, i) => answers[i] === item.answer).length;
  const rows = grid.filter((row, i) =>
    row.every((n, j) => n === solution[i][j]),
  ).length;
  const score = (right + rows) * 5;
  const goTop = () => window.scrollTo({ top: 0, behavior: "instant" });
  useEffect(() => {
    if (!deadline || !running) return;
    const id = setInterval(() => {
      const seconds = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setLeft(seconds);
      if (!seconds) {
        setPhase("review");
        goTop();
      }
    }, 250);
    return () => clearInterval(id);
  }, [deadline, running]);
  function reset() {
    setAnswers(cases.map(() => -1));
    setGrid(emptyGrid());
    setMarks({});
    setField(0);
    setDeadline(0);
    setLeft(duration);
    setIndex(0);
    setPhase("intro");
    goTop();
  }
  function jump(i: number) {
    setIndex(i);
    setPhase("run");
    goTop();
  }

  if (phase === "intro")
    return (
      <section className={s.panel}>
        <div className={s.intro}>
          <div>
            <span className={s.tag}>
              <ChartPie size={17} /> Analyst practice
            </span>
            <h2>Read the figures. Solve the grid.</h2>
            <p>
              Work through 15 questions on customers, funds, budgets and
              operations, then match five employees to their profiles. You can
              revisit answers before submitting.
            </p>
            <p>
              Each correct question and each fully correct employee row earns 5
              points. Unanswered items earn zero. Timed attempts submit
              automatically at 20 minutes.
            </p>
            <div className={s.actions}>
              <button className={s.primary} onClick={() => setPhase("run")}>
                Start untimed
              </button>
              <button
                onClick={() => {
                  setDeadline(Date.now() + duration * 1000);
                  setPhase("run");
                }}
              >
                <Clock3 size={17} />
                Start timed
              </button>
            </div>
          </div>
          <Evidence data={cases[0].exhibit} />
        </div>
      </section>
    );

  if (phase === "review")
    return (
      <section className={s.panel}>
        <span className={s.tag}>
          {deadline && !left ? "Time’s up" : "Practice complete"}
        </span>
        <h2>{score} / 100</h2>
        <p>
          {right} of 15 numerical answers correct · {rows} of 5 profiles correct
        </p>
        <button className={s.primary} onClick={reset}>
          Practise again
        </button>
        <h3>Worked solutions</h3>
        {cases.map(({ prompt, options, answer, work, exhibit }, i) => (
          <details key={prompt}>
            <summary>
              <span className={answers[i] === answer ? s.good : s.bad}>
                {answers[i] === answer ? <Check /> : <X />}
              </span>
              {i + 1}. {prompt}
            </summary>
            <p>
              Your answer was {options[answers[i]] ?? "blank"}.{" "}
              <b>Correct answer · {options[answer]}</b>
            </p>
            <p>{work}</p>
            <Evidence data={exhibit} />
          </details>
        ))}
        <h3>16. Employee profiles</h3>
        <p>{deduction}</p>
        {people.map((name, i) => (
          <div className={s.result} key={name}>
            <b>{name}</b>
            {solution[i].map((n, j) => (
              <div key={j}>
                <small>{fields[j]}</small>
                <div className={n === grid[i][j] ? s.good : s.bad}>
                  {choices[j][n]}
                </div>
                {n !== grid[i][j] && (
                  <small>You chose {choices[j][grid[i][j]] ?? "nothing"}</small>
                )}
              </div>
            ))}
          </div>
        ))}
      </section>
    );

  return (
    <section className={s.panel}>
      <div className={s.bar}>
        <span>
          {count} of {total} answered
        </span>
        <b role="timer" className={deadline && left <= 60 ? s.bad : ""}>
          {deadline ? formatTime(left) : "Untimed"}
        </b>
        {phase === "run" && (
          <button
            onClick={() => {
              setPhase("finish");
              goTop();
            }}
          >
            Finish
          </button>
        )}
      </div>
      <nav className={s.nav} aria-label="Question navigator">
        {complete.map((done, i) => (
          <button
            key={i}
            aria-label={"Question " + (i + 1) + (done ? ", answered" : "")}
            aria-current={i === index && phase === "run" ? "step" : undefined}
            data-done={done}
            onClick={() => jump(i)}
          >
            {i + 1}
          </button>
        ))}
      </nav>
      {phase === "finish" ? (
        <>
          <h2>Submit your answers?</h2>
          <p>
            {count === total
              ? "All sections are complete."
              : total - count + " unfinished. Blank answers earn zero."}{" "}
            Each correct numerical answer and fully correct employee row earns 5
            points.
          </p>
          <div className={s.actions}>
            <button onClick={() => jump(index)}>Go back</button>
            <button
              className={s.primary}
              onClick={() => {
                if (expired(deadline)) setLeft(0);
                setPhase("review");
                goTop();
              }}
            >
              Submit answers
            </button>
          </div>
        </>
      ) : active ? (
        <div className={s.split}>
          <h2>
            {index + 1}. {active.prompt}
          </h2>
          <Evidence key={index} data={active.exhibit} />
          <div className={s.options}>
            {active.options.map((option, i) => (
              <button
                key={option}
                aria-pressed={answers[index] === i}
                onClick={() => {
                  if (!expired(deadline))
                    setAnswers(answers.map((n, j) => (j === index ? i : n)));
                }}
              >
                <b>{"ABCD"[i]}</b>
                {option}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <>
          <h2>16. Match each employee to a complete profile.</h2>
          <div className={s.logic}>
            <section>
              <h3>Clues</h3>
              <ol>
                {clues.map((clue) => (
                  <li key={clue}>{clue}</li>
                ))}
              </ol>
              <p>
                This practice version includes extra clues to give one solution.
              </p>
            </section>
            <section>
              <h3>Working grid</h3>
              <p>
                Tap a cell to cycle through ×, ✓ and blank. Only the dropdowns
                count.
              </p>
              <div className={s.tabs}>
                {fields.map((f, i) => (
                  <button
                    key={f}
                    aria-pressed={field === i}
                    onClick={() => setField(i)}
                  >
                    {f}
                  </button>
                ))}
              </div>
              <table className={s.grid}>
                <thead>
                  <tr>
                    <th>{fields[field]}</th>
                    {people.map((name) => (
                      <th key={name} scope="col">
                        {name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {choices[field].map((label, row) => (
                    <tr key={label}>
                      <th scope="row">{label}</th>
                      {people.map((name, col) => {
                        const key = [field, row, col].join("/");
                        const mark = marks[key] || 0;
                        return (
                          <td key={name}>
                            <button
                              aria-label={
                                name +
                                " " +
                                label +
                                " " +
                                ["blank", "excluded", "match"][mark]
                              }
                              className={mark === 1 ? s.bad : s.good}
                              onClick={() =>
                                setMarks({ ...marks, [key]: (mark + 1) % 3 })
                              }
                            >
                              {["", "×", "✓"][mark]}
                            </button>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          </div>
          <h3>Final profiles</h3>
          {people.map((name, i) => (
            <div key={name} className={s.result}>
              <b>{name}</b>
              {fields.map((label, j) => (
                <label key={label}>
                  {label}
                  <select
                    aria-label={name + " " + label}
                    value={grid[i][j]}
                    onChange={(e) => {
                      if (expired(deadline)) return;
                      const next = grid.map((row) => row.slice());
                      next[i][j] = Number(e.target.value);
                      setGrid(next);
                    }}
                  >
                    <option value="-1">Choose</option>
                    {choices[j].map((choice, k) => (
                      <option key={choice} value={k}>
                        {choice}
                      </option>
                    ))}
                  </select>
                </label>
              ))}
            </div>
          ))}
        </>
      )}
      {phase === "run" && (
        <div className={s.controls}>
          <button disabled={!index} onClick={() => jump(index - 1)}>
            Previous
          </button>
          <button
            className={s.primary}
            onClick={() => {
              if (active) jump(index + 1);
              else {
                setPhase("finish");
                goTop();
              }
            }}
          >
            {active ? "Next" : "Finish set"}
          </button>
        </div>
      )}
    </section>
  );
}
