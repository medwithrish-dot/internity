import { rehearsal } from "./rehearsal";
import { needs, programme, routes, type Track } from "./catalogue";
export default function Evidence({
  tracks,
  focus,
}: {
  tracks: Track[];
  focus?: string;
}) {
  return (
    <ul style={{ paddingInlineStart: "1.1rem", lineHeight: 1.7 }}>
      {tracks.map((t) => (
        <li key={t.link}>
          <a
            className="link"
            href={programme(t)}
            target="_blank"
            rel="noopener noreferrer"
          >
            {routes[t.route][0]} ↗
          </a>
          {t.needs && " · " + needs(t.needs)}
          {t.test && " · Prep label — " + t.test}
          {t.disciplines && (
            <small>
              Disciplines listed · {t.disciplines.split(" ").join(", ")}
            </small>
          )}
          {focus && (
            <details>
              <summary>Rehearse this route</summary>
              <ol>
                {rehearsal(t, focus).map((part) => (
                  <li key={part}>{part}</li>
                ))}
              </ol>
            </details>
          )}
        </li>
      ))}
    </ul>
  );
}
