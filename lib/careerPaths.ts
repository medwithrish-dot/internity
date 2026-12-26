import type { Field } from "../app/mocks/paths.ts";

export interface Career {
  id: string;
  name: string;
  group: string;
  role: Field;
  focus: string;
  firms: string[];
  lab: [string, string];
}

const banking = [
  "Goldman Sachs",
  "J.P. Morgan",
  "Barclays",
  "Citi",
  "HSBC",
  "Deutsche Bank",
  "UBS",
  "Morgan Stanley",
];
const funds = ["BlackRock", "Fidelity", "Schroders", "Vanguard", "J.P. Morgan"];
const advisory = ["Deloitte", "EY", "KPMG", "PwC", "BDO", "Grant Thornton"];
const insurance = ["Aviva", "Aon", "Zurich", "Allianz", "WTW", "Marsh"];
const technology = [
  "Google",
  "Microsoft",
  "Amazon",
  "Bloomberg",
  "Meta",
  "Apple",
];
const trading = [
  "Optiver",
  "Jane Street",
  "SIG",
  "Citadel Securities",
  "IMC",
  "Flow Traders",
];
const fintech = ["Wise", "Revolut", "Monzo", "Stripe", "Starling Bank"];

const valuation = ["Banking cases", "/games/banking"] as const;
const exhibits = ["Financial data cases", "/games/banking/exhibits"] as const;
const analysis = ["Reasoning lab", "/games/reasoning"] as const;
const coding = ["Coding challenges", "/coding/challenges"] as const;
const market = ["Trading drills", "/games/markets/trader"] as const;

function track(
  group: string,
  id: string,
  name: string,
  role: Field,
  focus: string,
  firms: string[],
  lab: readonly [string, string],
): Career {
  return { group, id, name, role, focus, firms, lab: [...lab] };
}
const finance = "Banking & investing",
  advisoryGroup = "Consulting & professional services",
  risk = "Risk & insurance",
  tech = "Technology";
export const careers: Career[] = [
  track(
    finance,
    "banking",
    "Investment banking",
    "banking",
    "company valuation and deal rationale",
    banking,
    valuation,
  ),
  track(
    finance,
    "corporate-banking",
    "Corporate banking",
    "risk",
    "lending decisions and credit risk",
    banking,
    exhibits,
  ),
  track(
    finance,
    "corporate-finance",
    "Corporate finance",
    "banking",
    "cash flow and capital allocation",
    advisory,
    valuation,
  ),
  track(
    finance,
    "markets",
    "Sales & trading",
    "markets",
    "market movements and client orders",
    banking,
    market,
  ),
  track(
    finance,
    "quant",
    "Quantitative trading",
    "quant",
    "probability and expected value",
    trading,
    market,
  ),
  track(
    finance,
    "research",
    "Equity research",
    "research",
    "earnings forecasts and investment theses",
    banking,
    valuation,
  ),
  track(
    finance,
    "asset",
    "Asset management",
    "asset",
    "portfolio performance and diversification",
    funds,
    exhibits,
  ),
  track(
    finance,
    "private",
    "Private equity",
    "private",
    "acquisition returns and debt capacity",
    ["Blackstone", "KKR", "Carlyle", "Ardian", "Bain Capital"],
    valuation,
  ),
  track(
    finance,
    "wealth",
    "Wealth management",
    "wealth",
    "client goals and risk preferences",
    ["UBS", "J.P. Morgan", "Coutts", "Rathbones"],
    analysis,
  ),
  track(
    advisoryGroup,
    "consulting",
    "Management consulting",
    "data",
    "business cases and structured problem solving",
    ["McKinsey", "Bain", "BCG", "Oliver Wyman", ...advisory],
    analysis,
  ),
  track(
    advisoryGroup,
    "tech-consulting",
    "Technology consulting",
    "product",
    "digital transformation and client needs",
    ["Accenture", "Capgemini", ...advisory],
    analysis,
  ),
  track(
    advisoryGroup,
    "accounting",
    "Accounting",
    "accounting",
    "financial statements and reconciliations",
    advisory,
    exhibits,
  ),
  track(
    advisoryGroup,
    "audit",
    "Audit & assurance",
    "accounting",
    "audit evidence and internal controls",
    advisory,
    exhibits,
  ),
  track(
    advisoryGroup,
    "tax",
    "Tax advisory",
    "accounting",
    "tax calculations and attention to detail",
    advisory,
    exhibits,
  ),
  track(
    advisoryGroup,
    "deals",
    "Deals & transaction services",
    "banking",
    "due diligence and quality of earnings",
    advisory,
    valuation,
  ),
  track(
    risk,
    "actuarial",
    "Actuarial science",
    "insurance",
    "claim frequency and uncertainty",
    insurance,
    analysis,
  ),
  track(
    risk,
    "insurance",
    "Insurance & underwriting",
    "insurance",
    "premiums and claims experience",
    insurance,
    exhibits,
  ),
  track(
    risk,
    "risk",
    "Risk management",
    "risk",
    "stress scenarios and risk controls",
    banking,
    analysis,
  ),
  track(
    tech,
    "software",
    "Software development",
    "software",
    "algorithms and reliable software",
    technology,
    coding,
  ),
  track(
    tech,
    "data",
    "Data analytics",
    "data",
    "data quality and business metrics",
    technology,
    analysis,
  ),
  track(
    tech,
    "ai",
    "Machine learning",
    "ai",
    "model evaluation and prediction errors",
    technology,
    coding,
  ),
  track(
    tech,
    "product",
    "Product management",
    "product",
    "customer needs and product metrics",
    technology,
    analysis,
  ),
  track(
    tech,
    "security",
    "Cybersecurity",
    "security",
    "incident response and access controls",
    technology,
    analysis,
  ),
  track(
    tech,
    "cloud",
    "Cloud & infrastructure",
    "cloud",
    "system resilience and capacity planning",
    technology,
    coding,
  ),
  track(
    tech,
    "fintech",
    "Fintech",
    "product",
    "payment reliability and user trust",
    fintech,
    analysis,
  ),
];

export function findCareer(id?: string): Career {
  return careers.find((c) => c.id === id) ?? careers[0];
}
export function cleanCompany(raw?: string): string {
  return typeof raw === "string"
    ? Array.from(
        raw
          .replace(/[\p{Cc}\p{Cf}<>]/gu, " ")
          .replace(/\s+/g, " ")
          .trim(),
      )
        .slice(0, 64)
        .join("")
        .trim()
    : "";
}
export function planQuery(id: string, company?: string) {
  const query = new URLSearchParams({ career: findCareer(id).id });
  const name = cleanCompany(company);
  if (name) query.set("company", name);
  return "?" + query.toString();
}
