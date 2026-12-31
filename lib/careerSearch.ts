type Option = { id: string; name: string; group: string };

const normalise = (value: string) =>
  value
    .toLowerCase()
    .replace(/&|\band\b/g, " ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
const aliases: Record<string, string> = {
  law: "law legal solicitor training contract vacation scheme",
  engineering: "engineering engineer eng",
  "banking investing": "finance financial investments",
  "risk insurance": "finance financial",
  "consulting professional services": "advisory",
  finance: "financial investments",
  "actuarial specialisms": "finance financial insurance actuary",
};
const nicknames: Record<string, string> = {
  banking: "ib investment banking",
  private: "pe buy side buyside",
  venture: "vc buy side buyside",
  asset: "am buy side buyside",
  research: "buy side buyside",
  "ma-advisory": "ma m a",
  quant: "quantitative",
  law: "commercial solicitor",
  disputes: "civil law dispute resolution litigation",
  "corporate-law": "mergers acquisitions m a",
  accounting: "accountant finance",
  audit: "accounting finance",
  tax: "accounting finance",
  deals: "finance",
  actuarial: "actuary",
};
export function careerMatches<T extends Option>(
  options: readonly T[],
  query: string,
) {
  const q = normalise(query);
  const terms = q.split(/ +/);
  const available = options.filter(
    (c) => c.group !== "Technology" && c.group !== "Tech",
  );
  const branch = available.filter((c) => normalise(c.group) === q);
  if (q && branch.length) return branch;
  return available.filter((c) => {
    const group = normalise(c.group);
    if ((q === "finance" || q === "financial") && group === "law") return false;
    const words = normalise(
      [c.name, c.id, group, aliases[group], nicknames[c.id]].join(" "),
    ).split(" ");
    return terms.every(
      (t) =>
        words.some((w) => w.startsWith(t)) ||
        (t.length >= 4 && words.join("").includes(t)),
    );
  });
}

const lawRoots = ["law", "public-law", "disputes"];

// Only the full career catalogue has this hierarchy. Mock focus IDs are separate.
export function careerMenu<T extends Option>(
  options: readonly T[],
  query: string,
) {
  const matches = careerMatches(options, query);
  const law = options.filter((c) => c.group === "Law");
  const roots = lawRoots
    .map((id) => law.find((c) => c.id === id))
    .filter((c): c is T => !!c);
  if (roots.length !== lawRoots.length) return { matches, areas: [] };
  const areas = law.filter((c) => !lawRoots.includes(c.id));
  const broad = matches.filter((c) => c.group === "Law").length === law.length;
  return {
    areas,
    matches: broad
      ? matches.flatMap((c) =>
          c.group !== "Law" ? [c] : c.id === "law" ? roots : [],
        )
      : matches,
  };
}
