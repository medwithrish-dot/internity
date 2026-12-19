import type { Prompt } from "@/lib/types";
export default function Question({
  q,
  hideText,
}: {
  q: Prompt;
  hideText?: boolean;
}) {
  const grid = q.skill === "Shape matrices";
  return (
    <>
      {q.cat === 2 && q.context && (
        <b>Use only the passage to judge the statement.</b>
      )}
      {q.cat === 6 && <b>Choose the most effective response.</b>}
      {q.context && <p className="notice">{q.context}</p>}
      {q.table && (
        <div style={{ overflowX: "auto" }}>
          <table>
            <tbody>
              {q.table.map((r, i) => (
                <tr key={i}>
                  {r.map((v, j) =>
                    i ? <td key={j}>{v}</td> : <th key={j}>{v}</th>,
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {q.diagram && (
        <div
          className={grid ? "" : "row"}
          role="group"
          aria-label={
            grid ? "Three by three grid, read row by row" : "Shape sequence"
          }
          style={
            grid
              ? {
                  display: "grid",
                  gridTemplateColumns: "repeat(3,48px)",
                  gap: 3,
                  background: "#dbe5f7",
                  width: "fit-content",
                  padding: 3,
                  borderRadius: 8,
                  placeItems: "center",
                }
              : { gap: 6 }
          }
        >
          {q.diagram.map((shape, i) => (
            <svg
              role="img"
              aria-label={["Circle", "Triangle", "Square", "Diamond"][shape]}
              key={i}
              width={grid ? 48 : 31}
              height={grid ? 48 : 31}
              style={
                grid
                  ? { padding: 9, background: "white", borderRadius: 4 }
                  : undefined
              }
              viewBox="0 0 40 40"
              fill="#3155ec"
            >
              {shape === 0 ? (
                <circle cx="20" cy="20" r="18" />
              ) : (
                <path
                  d={
                    [
                      "",
                      "M20 2L39 37H1Z",
                      "M3 3H37V37H3Z",
                      "M20 0L40 20L20 40L0 20Z",
                    ][shape]
                  }
                />
              )}
            </svg>
          ))}
          {grid ? (
            <b aria-label="Missing shape" style={{ fontSize: 24 }}>
              ?
            </b>
          ) : (
            q.skill !== "Transformations" && "?"
          )}
        </div>
      )}
      {!hideText && <h3>{q.text}</h3>}
    </>
  );
}
