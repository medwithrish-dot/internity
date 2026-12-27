// Worked examples only. The suggested evidence is our advice, not a hiring criterion.
export const employers = [
  {
    name: "Goldman Sachs",
    values: "https://www.goldmansachs.com/our-firm/purpose-and-values",
    work: "https://www.goldmansachs.com/community-transformation/10000-small-businesses/uk",
    priority: "Client service",
    project: "10,000 Small Businesses UK",
    note: "The programme helps small business owners build practical business skills. Think of a decision you helped someone make. Show how you checked what they needed, compared options and explained the trade-off.",
  },
  {
    name: "Microsoft",
    values: "https://www.microsoft.com/en-us/about",
    work: "https://news.microsoft.com/videos/seeing-ai-app-microsoft/",
    priority: "Accountability",
    project: "Seeing AI",
    note: "Seeing AI helps people with visual impairments interpret their surroundings. If you worked on accessibility, describe a specific barrier, how you reproduced it and the check you added to stop it recurring.",
  },
  {
    name: "Linklaters",
    values: "https://www.linklaters.com/about-us/our-culture-and-values",
    work: "https://www.linklaters.com/about-us/social-impact",
    priority: "Teamwork",
    project: "Realising Aspirations",
    note: "This programme supports young people with careers and skills. If you helped run an outreach event, name the part you owned, how you worked with others and what participants could do afterwards.",
  },
  {
    name: "Arup",
    values: "https://www.arup.com/en-us/about-us/values/",
    work: "https://www.arup.com/en-us/projects/crossrail-elizabeth-line-station-technical-design/",
    priority: "Quality and social value",
    project: "Elizabeth line station design",
    note: "Arup describes using cool outside air at Liverpool Street to reduce the need for mechanical cooling. Show how you weighed two designs against a user need and measured a trade-off in a model or test.",
  },
  {
    name: "PwC",
    values: "https://www.pwc.co.uk/who-we-are/our-purpose.html",
    work: "https://www.pwc.co.uk/transparencyreport/assets/pdf/uk-transparency-report-2025.pdf#page=67",
    priority: "Building trust",
    project: "Next Generation Audit",
    note: "PwC UK discusses using AI in audit. If you used automation in a project, explain how you checked its output against original records and investigated a discrepancy.",
  },
  {
    name: "Amazon",
    priority: "Invent and simplify",
    values: "https://www.aboutamazon.com/about-us/leadership-principles",
    project: "Packaging innovation",
    work: "https://sustainability.aboutamazon.com/waste/packaging",
    note: "Amazon uses machine learning to reduce empty space in parcels. If you simplified a process, show what took time or space, the change you tested and what you checked to make sure quality held up.",
  },
  {
    name: "Optiver",
    priority: "Continuous improvement",
    values:
      "https://www.optiver.com/wp-content/uploads/2022/04/Optiver_Annual-Review-2021_FINAL.pdf#page=9",
    project: "Ready Trader Go",
    work: "https://readytradergo.optiver.com/",
    note: "This student competition used a simulated exchange. In your own simulation, compare a baseline with one change. Report fees, risk and results on data you kept separate for testing. Make clear that the trades were simulated.",
  },
  {
    name: "Aviva",
    priority: "Community",
    values:
      "https://www.aviva.com/about-us/our-purpose-and-priorities-overview/our-purpose-and-values/",
    project: "Natural flood management in Norfolk",
    work: "https://www.aviva.com/newsroom/news-and-research-overview/news-releases/2025/06/analysis-shows-natural-flood-management-helping-to-reduce-flood-risk-in-norfolk/",
    note: "Aviva reports on projects to reduce flood risk in Norfolk. For a student risk model, show which group might be affected, how you varied a key assumption and why that changed your recommendation.",
  },
];
export const employerKey = (name: string) =>
  name.toLowerCase().replace(/[^a-z0-9]/g, "");
export function exampleFor(name: string, area: string, id?: string) {
  const match = employers.find(
    (e) => employerKey(name) === employerKey(e.name),
  );
  const fallback =
    id === "quant"
      ? "Optiver"
      : area === "Risk & insurance"
        ? "Aviva"
        : area === "Technology"
          ? "Microsoft"
          : area === "Law"
            ? "Linklaters"
            : area === "Engineering"
              ? "Arup"
              : area === "Consulting & professional services"
                ? "PwC"
                : "Goldman Sachs";
  return {
    exact: !!match,
    example: match ?? employers.find((e) => e.name === fallback)!,
  };
}
