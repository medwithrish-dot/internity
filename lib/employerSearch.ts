import names from "./employerNames.json" with { type: "json" };
import { directory, groupName } from "../app/learn/sectors/directory.ts";
import { sectorOf, programmes, type Field } from "../app/mocks/paths.ts";
import { careers } from "./careerPaths.ts";

// Public Trackr employer names grouped by listing, December 2026. The route is
// evidence of a past listing, not proof of a vacancy in a specific department.
const labels: Record<string, string> = {
  "summer-internships": "Summer internships",
  "graduate-programmes": "Graduate programmes",
  "spring-weeks": "Spring weeks",
  "industrial-placements": "Industrial placements",
  "off-cycle-internships": "Off-cycle internships",
};
const routes = Object.entries(names)
  .filter(([k]) => k.includes("/"))
  .map(([path, firms]) => ({
    path,
    region: path.startsWith("uk-") ? "UK" : "US",
    sector: path.includes("finance") ? "Finance" : "Tech",
    label: labels[path.split("/")[1]],
    firms,
  }));
const normal = (s: string) =>
  s
    .normalize("NFD")
    .toLowerCase()
    .replace(/&|\band\b/g, "")
    .replace(/[^a-z0-9]/g, "");
export function employerRoutes(role: Field, company: string) {
  const key = normal(company);
  return routes
    .filter(
      (r) =>
        key &&
        r.sector === sectorOf(role) &&
        r.firms.some((f) => normal(f) === key),
    )
    .map(({ region, label, path }) => ({
      label: region + " · " + label,
      url: "https://app.the-trackr.com/" + path,
    }));
}
export function employerOptions(
  role: Field,
  preferred: string[],
  region?: string,
) {
  const sector = sectorOf(role);
  const specialist = role === "law" || role === "engineering";
  const all = specialist
    ? [...directory[role].map((e) => e.name), ...names[role]]
    : [
        ...programmes
          .filter(
            (p) => p.sector === sector && (!region || p.region === region),
          )
          .map((p) => p.name),
        ...routes
          .filter(
            (r) => r.sector === sector && (!region || r.region === region),
          )
          .flatMap((r) => r.firms),
        ...(!region
          ? careers
              .filter((c) => sectorOf(c.role) === sector)
              .flatMap((c) => c.firms)
          : []),
      ];
  const priority =
    role === "law" ? all.filter((f) => groupName(f) === "Magic Circle") : [];
  const index = new Map<string, string>();
  for (const name of [
    ...priority,
    ...preferred,
    ...all.sort((a, b) => a.localeCompare(b)),
  ]) {
    const key = normal(name);
    if (key && !index.has(key)) index.set(key, name);
  }
  return [...index.values()];
}
// Build a search index once per picker, not once for every keystroke.
export function indexEmployers(options: string[], law: boolean) {
  const index = options.map((name) => ({
    name,
    value: normal(name),
    group: law ? normal(groupName(name)) : "",
  }));
  return (query: string) => {
    const q = normal(query).replace(/^usfirms$/, "usfirm");
    if (!q) return options;
    const start: string[] = [],
      rest: string[] = [];
    for (const { name, value, group } of index) {
      if (value.startsWith(q)) start.push(name);
      else if (value.includes(q) || group.includes(q)) rest.push(name);
    }
    return [...start, ...rest];
  };
}
export function searchEmployers(
  options: string[],
  query: string,
  law: boolean,
) {
  return indexEmployers(options, law)(query);
}
