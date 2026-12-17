import type { Prompt } from "@/lib/types";
export default function Question({ q }: { q: Prompt }) {
  return (
    <>
      {q.context && <p className="notice">{q.context}</p>}
      {q.table && (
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
      )}
      {q.diagram && (
        <div className="row">
          {q.diagram.map((shape, i) => (
            <svg
              role="img"
              aria-label={["Circle", "Triangle", "Square", "Diamond"][shape]}
              key={i}
              width="40"
              height="40"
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
          ?
        </div>
      )}
      <h3>{q.text}</h3>
    </>
  );
}
