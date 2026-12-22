"use client";
import { useState } from "react";
import type { Exhibit } from "@/lib/types";

export default function Exhibits({
  tables,
  cells = [],
}: {
  tables: Exhibit[];
  cells?: string[];
}) {
  const [search, find] = useState(""),
    [compare, pin] = useState(false);
  const [first, select] = useState(0),
    [second, other] = useState(1);
  function pane(active: number, set: (i: number) => void, label: string) {
    return (
      <div className="stack">
        <label>
          {label}
          <select value={active} onChange={(e) => set(+e.target.value)}>
            {tables.map(({ title }, i) => (
              <option value={i} key={title}>
                {title}
              </option>
            ))}
          </select>
        </label>
        {tables.map(({ title, rows }, i) => {
          const code = title[0];
          const peak = Math.max(...rows.slice(1).map((row) => +row[1]));
          return (
            <div
              key={title}
              hidden={active !== i}
              className="dataPane"
              tabIndex={0}
              role="region"
              aria-label={title}
            >
              <table>
                <caption>{title}</caption>
                <thead>
                  <tr>
                    {rows[0].map((v, k) => (
                      <th scope="col" key={k}>
                        {v}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.slice(1).map(([name, ...values], r) => (
                    <tr key={r}>
                      <th scope="row">{name}</th>
                      {values.map((v, c) => (
                        <td
                          key={c}
                          className={
                            [
                              code,
                              code + (r + 1),
                              code + (r + 1) + "." + (c + 1),
                            ].some((x) => cells.includes(x))
                              ? "evidence"
                              : ""
                          }
                        >
                          {v}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              {peak > 0 && rows.slice(1).every((r) => +r[1] >= 0) && (
                <div aria-hidden="true" className="barList">
                  <small>{rows[0][1]}</small>
                  {rows.slice(1).map(([name, v], j) => (
                    <div key={j}>
                      {name}
                      <span>
                        <i style={{ width: (100 * +v) / peak + "%" }} />
                      </span>
                      <b>{v}</b>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  }
  return (
    <div className="stack exhibitDesk">
      <div className="row spread">
        <b>Exhibits · {tables.length}</b>
        <button
          className="link"
          type="button"
          aria-pressed={compare}
          onClick={() => pin(!compare)}
        >
          {compare ? "Single view" : "Compare"}
        </button>
      </div>
      <input
        aria-label="Search exhibits"
        type="search"
        placeholder="Search exhibits, units or values"
        value={search}
        onChange={(e) => find(e.target.value)}
      />
      <div className="row">
        {tables.map(
          ({ title, rows }, i) =>
            (title + " " + rows.flat().join(" "))
              .toLowerCase()
              .includes(search.trim().toLowerCase()) && (
              <button
                type="button"
                key={title}
                title={title}
                aria-label={title}
                className={"btn alt " + (first === i ? "selected" : "")}
                onClick={() => select(i)}
              >
                {title[0]}
              </button>
            ),
        )}
      </div>
      <div className={compare ? "pairedData" : ""}>
        {pane(first, select, "Exhibit")}
        {compare && pane(second, other, "Compare with")}
      </div>
      {!!cells.length && (
        <small>
          Highlighted evidence ·{" "}
          {[...new Set(cells.map((x) => x[0]))].join(", ")}
        </small>
      )}
    </div>
  );
}
export function Scratchpad({ id }: { id: string }) {
  const [note, write] = useState(() => {
    try {
      return sessionStorage.getItem(id) || "";
    } catch {
      return "";
    }
  });
  return (
    <details>
      <summary>Working notes</summary>
      <label>
        Private to this tab
        <textarea
          rows={3}
          maxLength={2000}
          value={note}
          onChange={(e) => {
            write(e.target.value);
            try {
              sessionStorage.setItem(id, e.target.value);
            } catch {
              /* Memory only */
            }
          }}
        />
      </label>
    </details>
  );
}
