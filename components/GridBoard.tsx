"use client";
import { useEffect, useState } from "react";
import type { Grid } from "@/lib/types";

type Work = { marks: number[]; ticks: boolean[]; answer: string[] };
export default function GridBoard({
  grid,
  id,
  answer,
  save,
  learn,
}: {
  grid: Grid;
  id: string;
  answer: string;
  save: (s: string) => void;
  learn: boolean;
}) {
  const n = grid.slots.length;
  const fresh: Work = {
    marks: Array(n * n * grid.groups.length).fill(0),
    ticks: grid.clues.map(() => false),
    answer: grid.groups.flat().map((_, i) => answer[i] || ""),
  };
  const [history, set] = useState<Work[]>([fresh]),
    [index, move] = useState(0),
    [auto, help] = useState(false);
  const key = "grid-" + id;
  const [initial] = useState(answer);
  const [ready, start] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const saved = JSON.parse(sessionStorage.getItem(key) || "null");
        if (saved && (!initial || saved.answer.join("") === initial)) {
          set([saved]);
          move(0);
        }
      } catch {
        /* Private mode can disable tab storage. */
      }
      start(true);
    }, 0);
    return () => clearTimeout(timer);
    // Restore only on mount. Later answer changes must retain the undo history.
  }, [key, initial]);
  const state = history[index] ?? history[0];
  function cache(next: Work) {
    try {
      sessionStorage.setItem(key, JSON.stringify(next));
    } catch {}
  }
  function update(next: Work) {
    const past = [...history.slice(0, index + 1), next].slice(-80);
    set(past);
    move(past.length - 1);
    cache(next);
  }
  function mark(g: number, r: number, c: number) {
    const marks = state.marks.slice(),
      start = g * n * n,
      i = start + r * n + c;
    marks[i] = (marks[i] + 1) % 3;
    if (learn && auto && marks[i] === 1)
      for (let j = 0; j < n; j++) {
        if (j !== c) marks[start + r * n + j] = 2;
        if (j !== r) marks[start + j * n + c] = 2;
      }
    update({ ...state, marks });
  }
  function jump(pos: number) {
    const next = history[pos];
    move(pos);
    cache(next);
    if (next.answer.join("") !== state.answer.join(""))
      save(valid(next.answer) ? next.answer.join("") : "");
  }
  function valid(a: string[]) {
    return (
      a.every(Boolean) &&
      grid.groups.every((_, i) => new Set(a.slice(i * n, i * n + n)).size === n)
    );
  }
  function assign(i: number, value: string) {
    const a = state.answer.slice();
    a[i] = value;
    update({ ...state, answer: a });
    if (valid(a)) save(a.join(""));
    else if (answer) save("");
  }
  if (!ready) return <small>Restoring grid…</small>;
  return (
    <div className="stack gridBoard">
      {grid.clues.map((c, i) => (
        <label key={i}>
          <input
            type="checkbox"
            checked={state.ticks[i]}
            onChange={() =>
              update({
                ...state,
                ticks: state.ticks.map((v, j) => (j === i ? !v : v)),
              })
            }
          />
          {i + 1}. {c}
        </label>
      ))}
      <b>Working grid · unscored</b>
      <small>
        Click or press Space to cycle through unknown, confirmed and excluded.
      </small>
      {learn && (
        <label>
          <input
            type="checkbox"
            checked={auto}
            onChange={(e) => help(e.target.checked)}
          />
          Cross out alternatives on confirmation
        </label>
      )}
      <div className="row">
        <button
          className="link"
          disabled={!index}
          onClick={() => jump(index - 1)}
        >
          Undo
        </button>
        <button
          className="link"
          disabled={index >= history.length - 1}
          onClick={() => jump(index + 1)}
        >
          Redo
        </button>
        <button
          className="link"
          onClick={() => update({ ...fresh, answer: state.answer })}
        >
          Reset notes
        </button>
      </div>
      <div style={{ overflowX: "auto" }}>
        <table>
          <thead>
            <tr>
              <th>Entry</th>
              {grid.slots.map((x) => (
                <th key={x}>{x.slice(0, 3)}</th>
              ))}
            </tr>
          </thead>
          {grid.groups.map((group, g) => (
            <tbody key={g}>
              {group.map((x, r) => (
                <tr key={x}>
                  <th scope="row">{x}</th>
                  {grid.slots.map((s, c) => {
                    const value = state.marks[g * n * n + r * n + c];
                    return (
                      <td key={s}>
                        <button
                          className={"gridMark m" + value}
                          aria-label={
                            x +
                            " " +
                            s +
                            " " +
                            ["unknown", "confirmed", "excluded"][value]
                          }
                          onClick={() => mark(g, r, c)}
                        >
                          {["·", "✓", "×"][value]}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>
      <b>Final timetable · scored</b>
      {grid.slots.map((slot, r) => (
        <div key={slot}>
          <b>{slot}</b>
          <div className="fields">
            {grid.groups.map((group, g) => (
              <select
                key={g}
                value={state.answer[g * n + r]}
                aria-label={slot + " group " + (g + 1)}
                onChange={(e) => assign(g * n + r, e.target.value)}
              >
                <option value="">Choose…</option>
                {group.map((x, j) => (
                  <option key={x} value={j + 1}>
                    {x}
                  </option>
                ))}
              </select>
            ))}
          </div>
        </div>
      ))}
      <small>
        {valid(state.answer)
          ? answer === state.answer.join("")
            ? "Timetable saved"
            : "Saving timetable…"
          : "Fill each group once per day without repeats. Partial work stays in this tab."}
      </small>
    </div>
  );
}
