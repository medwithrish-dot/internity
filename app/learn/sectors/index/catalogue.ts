// Public UK Trackr tables reviewed on 28 December 2026. A track links to
// one representative listing per combination of route, materials and labels.
// No inference of application steps from the absence of a label.
import law from "./law.json" with { type: "json" };
import engineering from "./engineering.json" with { type: "json" };
import { directory, type Sector } from "../directory.ts";
export type Track = {
  route: number;
  link: string;
  test?: string;
  needs?: string;
  disciplines?: string;
};
export type Company = { name: string; slug: string; tracks: Track[] };
export const listings: Record<Sector, Company[]> = { law, engineering };
export const routes = [
  [
    "Training contracts",
    "uk-law/training-contracts",
    "Choose two potential seats. Explain how one piece of work from the first could help you contribute to the second.",
  ],
  [
    "Vacation schemes",
    "uk-law/vacation-schemes",
    "Brief a supervisor on one live matter from the firm’s news page. Identify the client’s priority and a fact you would need to check.",
  ],
  [
    "Legal internships",
    "uk-law/non-law-internships",
    "Choose a product or transaction at this employer. Sketch the people who need to agree a contract and one question for each.",
  ],
  [
    "First-year schemes",
    "uk-law/first-year-schemes",
    "Write two questions for a trainee. Link each to a specific piece of work and one skill you want to explore.",
  ],
  [
    "Graduate schemes",
    "uk-engineering/graduate-programmes",
    "Walk through a project decision. Show the requirement, model, units and a result that would lead you to redesign.",
  ],
  [
    "Industrial placements",
    "uk-engineering/industrial-placements",
    "Prepare a 90-second handover of a test you ran. Explain the setup, a source of error and how a colleague could repeat it.",
  ],
  [
    "Summer internships",
    "uk-engineering/summer-internships",
    "Propose a small project for one summer. Set a measurable target, an early check and a useful handover if time runs short.",
  ],
  [
    "Apprenticeships",
    "uk-engineering/apprenticeships",
    "Explain a practical task you taught yourself. Include the point where you asked for help and how you checked your work.",
  ],
] as const;
const alias: Record<string, string> = {
  "Freshfields Bruckhaus Deringer": "Freshfields",
  "Cleary Gottlieb Steen & Hamilton": "Cleary Gottlieb",
  "Davis Polk & Wardwell": "Davis Polk",
  "Herbert Smith Freehills Kramer": "HSF Kramer",
  "Weil Gotshal & Manges": "Weil",
  "Wilsons LLP": "Wilsons",
  "Moog Inc.": "Moog",
  "Mercedes AMG HPP": "Mercedes AMG High Performance Powertrains",
};
const clean = (q: string) =>
  q
    .normalize("NFD")
    .replace(/\band\b/gi, "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
export const canonical = (name: string) =>
  Object.hasOwn(alias, name) ? alias[name] : name;
export const key = (name: string) => clean(canonical(name));
export function recordFor(sector: Sector, company: string) {
  return listings[sector].find((x) => key(x.name) === key(company));
}
export function guideFor(sector: Sector, company: string) {
  return directory[sector].find((x) => key(x.name) === key(company));
}
export const needs = (s?: string) =>
  s
    ?.split(" ")
    .map((i) =>
      i === "CV" ? "CV" : i === "CL" ? "cover letter" : "written answers",
    )
    .join(", ");
export function matchTracks(f: Company, q: string, route: string, tag: string) {
  const words = q.toLowerCase().trim().split(/\s+/);
  return f.tracks.filter(
    (t) =>
      (!route || route === String(t.route)) &&
      (!tag ||
        [
          t.test,
          ...(t.needs ?? "").split(" "),
          ...(t.disciplines ?? "").split(" "),
        ].includes(tag)) &&
      words.every((w) =>
        clean(
          [
            f.name,
            canonical(f.name),
            routes[t.route][0],
            t.test,
            t.disciplines,
            needs(t.needs),
          ].join(" "),
        ).includes(clean(w)),
      ),
  );
}
export function suggestedId(
  sector: Sector,
  entry: Company,
  t: Track,
  selected?: string,
) {
  if (
    sector === "engineering" &&
    selected &&
    t.disciplines?.split(" ").includes(selected) &&
    selected !== "Generalist"
  )
    return selected === "Electronic" ? "electronics" : selected.toLowerCase();
  if (
    sector === "engineering" &&
    /nuclear|sellafield|rolls royce smr/i.test(entry.name)
  )
    return "nuclear";
  const guide = guideFor(sector, entry.name);
  if (guide) return guide.career;
  if (sector === "law") return t.route === 0 ? "corporate-law" : "law";
  const area = t.disciplines?.split(" ").find((a) => a !== "Generalist");
  return area === "Electronic"
    ? "electronics"
    : area === "Naval"
      ? "naval"
      : (area?.toLowerCase() ?? "systems");
}
export const programme = (t: Track) =>
  "https://app.the-trackr.com/programme/" + t.link;
