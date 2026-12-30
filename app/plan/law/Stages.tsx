import Link from "next/link";
import s from "./stages.module.css";
import { lawRoute } from "@/lib/lawRoutes";
export default function Stages({
  query,
  workshop,
  company,
  route,
}: {
  query: string;
  workshop: string;
  company: string;
  route?: string;
}) {
  const info = lawRoute(company, route);
  const items: [string, string, [string, string][]][] = [
    [
      "Application",
      "Check the office, eligibility and closing date for each route. Some firms recruit trainees through vacation schemes. Others accept direct training contract applications.",
      [
        ["Draft an answer", workshop],
        ["Tailor your CV", "/learn/cv" + query + "#tailor"],
      ],
    ],
    [
      "Online tests",
      "Use the assessment name on your invitation. Practise drawing conclusions, handling competing priorities and making decisions from client data.",
      ["Watson Glaser", "Cappfinity", "Amberjack"]
        .map(
          (name, i) =>
            [name + " practice", "/plan/law/tests" + query + "&set=" + i] as [
              string,
              string,
            ],
        )
        .concat([["20-question mock", "/plan/assessment" + query]]),
    ],
    [
      "Video interview",
      "Prepare a reason for choosing this office and an example of how you handled disagreement. Check the time limit in your invitation before recording.",
      [["Start video practice", "/plan/interview" + query]],
    ],
    [
      "Assessment centre",
      "Practise a client recommendation in writing. Expect to explain what you left out, then defend or revise your advice when the facts change.",
      [
        ["CEO growth memo", workshop + "&task=growth"],
        ["Plain-English advice", workshop + "&task=neighbour"],
        ["Practice area task", workshop + "&task=seat-file"],
        ["Timed client case", workshop + "&task=service"],
        ["Assessment centre guide", "/guides/assessment-centres"],
      ],
    ],
    [
      "Vacation scheme and conversion",
      "Take instructions, review a file, act on feedback and prepare for the training contract interview.",
      [["Practise a placement", "/plan/law/scheme" + query]],
    ],
  ];
  return (
    <section className={s.path}>
      <h2>Your application stages</h2>
      <div className={s.links}>
        {company && <Link href={"/plan/law/firms" + query}>Firm insights</Link>}
        <Link
          href={
            "/plan/law/firms?" +
            new URLSearchParams({
              career: new URLSearchParams(query).get("career") || "law",
            })
          }
        >
          Firm directory and deadlines
        </Link>
      </div>
      {info ? (
        <p>
          <strong>
            {info.firm.name} · {info.route.label}
          </strong>
          <br />
          {info.route.stages.join(" → ")}
        </p>
      ) : null}
      <p>Open a stage to practise. Firms may skip or reorder these steps.</p>
      {items.map(([name, copy, links], i) => (
        <details key={name}>
          <summary>
            <span>0{i + 1}</span>
            {name}
          </summary>
          <p>{copy}</p>
          <div className={s.links}>
            {links.map(([label, url]) => (
              <Link key={label} href={url} prefetch={false}>
                {label}
              </Link>
            ))}
          </div>
        </details>
      ))}
    </section>
  );
}
