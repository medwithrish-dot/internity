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
  insurance: "actuary actuarial",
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

// A family uses a real starting path. Selecting a specialist always retains
// its own ID in the form, progress key and plan links.
export const families: [string, string, string][] = [
  [
    "Banking & corporate finance",
    "Finance",
    "banking corporate-banking corporate-finance ma-advisory ecm dcm project-finance deals",
  ],
  ["Markets & trading", "Finance", "markets quant"],
  ["Investing & wealth", "Finance", "asset research private venture wealth"],
  [
    "Actuarial & insurance",
    "Finance",
    "actuarial insurance pensions life-actuarial gi-pricing gi-reserving specialty-insurance reinsurance health-actuarial capital-actuarial",
  ],
  ["Risk management", "Finance", "risk"],
  ["Accounting, audit & tax", "Finance", "accounting audit tax"],
  ["Consulting", "Professional services", "consulting tech-consulting"],
  ["Civil & environmental", "Engineering", "civil structural environmental"],
  [
    "Mechanical & manufacturing",
    "Engineering",
    "mechanical materials manufacturing automotive",
  ],
  [
    "Electrical & systems",
    "Engineering",
    "electrical electronics systems robotics",
  ],
  ["Energy & process", "Engineering", "energy nuclear chemical"],
  ["Aerospace & marine", "Engineering", "aerospace naval"],
];
export function familyFor<T extends Option>(
  options: readonly T[],
  value: string,
) {
  const family = families.find(([, , ids]) => ids.split(" ").includes(value));
  if (!family || options.some((c) => c.id.includes("."))) return;
  const [name, group, ids] = family;
  const paths = ids
    .split(" ")
    .map((id) => options.find((c) => c.id === id))
    .filter((c): c is T => !!c);
  if (paths.length > 1) return { name, group, paths };
}
// Mock builders have a single mixed paper and a different set of focus IDs.
export function menuView<T extends Option>(
  options: readonly T[],
  value: string,
  query: string,
) {
  const { matches, areas } = careerMenu(options, query);
  const q = normalise(query);
  const mock = options.some((c) => c.id.includes("."));
  const base = options.find((c) => c.id === value);
  let label = base?.name;
  let paths: T[] = [];
  if (mock) {
    const root = value.split(".")[0];
    const groupOf = (id: string) =>
      families.find(
        ([, sector, ids]) =>
          sector === "Finance" && ids.split(" ").includes(id),
      );
    const group = groupOf(root);
    const roots = group ? group[2].split(" ") : [root];
    paths = options.filter((c) => roots.includes(c.id.split(".")[0]));
    if (paths.length > 1)
      label = group?.[0] ?? paths[0].name.replace(" · Mixed practice", "");
    const broad =
      !q ||
      [
        "engineering",
        "engineer",
        "eng",
        "finance",
        "financial",
        "law",
        "legal",
        "insurance",
        "actuary",
        "actuarial",
      ].includes(q);
    return {
      label,
      paths,
      items: matches.flatMap((c): Option[] => {
        if (!broad) return [c];
        if (c.id.includes(".")) return [];
        const family = groupOf(c.id);
        if (!family)
          return [{ ...c, name: c.name.replace(" · Mixed practice", "") }];
        const head = family[2]
          .split(" ")
          .find((id) => matches.some((m) => m.id === id));
        return head === c.id ? [{ ...c, name: family[0] }] : [];
      }),
    };
  }
  const family = familyFor(options, value);
  if (family) {
    label = family.name;
    paths = family.paths;
  }
  const law = options.find((c) => c.id === "law");
  if (
    law &&
    areas.length &&
    (value === "law" || areas.some((c) => c.id === value))
  ) {
    label = law.name;
    paths = [law, ...areas];
  }
  const broad =
    !q ||
    [
      "engineering",
      "engineer",
      "eng",
      "finance",
      "financial",
      "banking",
      "investing",
      "insurance",
      "actuary",
      "actuarial",
      "actuarial science",
      "accounting",
      "consulting",
    ].includes(q);
  const items: Option[] = [];
  const included = new Set<string>();
  for (const c of matches) {
    const branch = familyFor(options, c.id);
    if (branch && broad) {
      const id = branch.paths[0].id;
      if (!included.has(id))
        items.push({ id, name: branch.name, group: branch.group });
      included.add(id);
    } else items.push(c.id === "risk" ? { ...c, group: "Finance" } : c);
  }
  return { label, paths, items };
}
