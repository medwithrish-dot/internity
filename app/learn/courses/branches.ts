import { families } from "../../../lib/careerSearch.ts";

// Most course IDs match the career picker. Keep established course URLs.
const coursesFor: Record<string, string> = {
  banking: "valuation",
  asset: "investing",
  insurance: "actuarial",
  systems: "systems-engineering",
  "tech-consulting": "consulting",
};
export function courseFor(id: string) {
  return coursesFor[id] ?? id;
}
export const branches = [
  ...families.map(([name, sector, ids]) => ({
    name,
    sector: sector === "Professional services" ? "Consulting" : sector,
    ids: [...new Set(ids.split(" ").map(courseFor))].concat(
      ids === "risk" ? ["market-risk"] : [],
    ),
  })),
  {
    name: "Commercial law",
    sector: "Law",
    ids: "law corporate-law banking-law private-equity-law competition-law ip-law employment-law property-law privacy-law restructuring-law".split(
      " ",
    ),
  },
  {
    name: "Dispute resolution",
    sector: "Law",
    ids: ["disputes", "arbitration"],
  },
  { name: "Public law", sector: "Law", ids: ["public-law"] },
];
export const summaries: Record<string, string> = {
  "Banking & corporate finance":
    "Value a company, fund a project or price a takeover.",
  "Markets & trading": "Read a quote and weigh the odds of a trade.",
  "Investing & wealth": "Analyse companies and measure portfolio returns.",
  "Actuarial & insurance":
    "Start with shared risk, then choose an insurance specialism.",
  "Risk management": "Estimate credit losses and test a market hedge.",
  "Accounting, audit & tax": "Read accounts, test evidence and reconcile tax.",
  Consulting: "Find the point where a business starts making money.",
  "Commercial law":
    "Follow a client brief into contracts, transactions and more.",
  "Dispute resolution": "Build a timeline and test conflicting accounts.",
  "Public law": "Review a council decision and its supporting evidence.",
  "Civil & environmental": "Compare sites, structures and water systems.",
  "Mechanical & manufacturing":
    "Follow motion, materials and production lines.",
  "Electrical & systems": "Work through circuits, signals and control systems.",
  "Energy & process": "Track energy, material flows and supporting evidence.",
  "Aerospace & marine": "Explore scale models, motion and voyage planning.",
};
