import { exampleFor } from "@/app/learn/cv/employers";
import { guideFor } from "@/app/learn/sectors/index/catalogue";
import { guides } from "@/app/mocks/paths";
import type { Career } from "@/lib/careerPaths";
import s from "./employerFeedback.module.css";

// Render on the server so only the matched employer's advice reaches the browser.
export default function EmployerFeedback({
  career,
  company,
}: {
  career: Career;
  company: string;
}) {
  if (!company) return null;
  const { exact, example } = exampleFor(company, career.group, career.id);
  const profile =
    career.role === "law" || career.role === "engineering"
      ? guideFor(career.role, company)
      : undefined;
  const guide = guides.find(
    (g) =>
      (!g.region || g.region === "UK") &&
      g.name.toLowerCase() === company.toLowerCase(),
  );
  return (
    <aside className={s.focus}>
      <strong>Apply your feedback to {company}</strong>
      {exact ? (
        <>
          <p>
            Use{" "}
            <a href={example.values} target="_blank" rel="noreferrer">
              {example.priority.toLowerCase()}
            </a>{" "}
            as a lens for your next answer. {example.note}
          </p>
          <a href={example.work} target="_blank" rel="noreferrer">
            Explore {example.project} ↗
          </a>
        </>
      ) : profile ? (
        <>
          <p>{profile.process}</p>
          <p>Try this next. {profile.task}</p>
          <a href={profile.sources[0]} target="_blank" rel="noreferrer">
            Check the programme details ↗
          </a>
        </>
      ) : guide ? (
        <>
          <p>
            {guide.info} Rehearse the decision you just reviewed in the format
            specified in your invitation.
          </p>
          <a href={guide.url} target="_blank" rel="noreferrer">
            Read the employer guide ↗
          </a>
        </>
      ) : (
        <p>
          Pick a requirement in the vacancy that relates to {career.focus}.
          Using your feedback, give one example of how you would meet it and how
          you would check the result.
        </p>
      )}
      <small>
        {exact || profile || guide
          ? "Independent practice advice. Only the employer can confirm its scoring criteria."
          : "This is role-based guidance. We don’t have a matched company guide here."}
      </small>
    </aside>
  );
}
