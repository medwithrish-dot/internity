import { rotation } from "./questionRotation.ts";
import { shuffle, type MockQuestion, type Random } from "./mockItemsCore.ts";

// Tags describe relevant practice, never a claim about a firm's test content.
const groups = [
  {
    roles: "mechanical automotive robotics manufacturing aerospace naval",
    firms: [
      "Dyson",
      "JCB",
      "Jaguar Land Rover",
      "JLR",
      "Rolls-Royce",
      "Airbus",
      "BMW",
      "Boeing",
      "Ford",
      "McLaren",
      "BAE Systems",
      "Siemens",
    ],
    skills: [
      "Gear train",
      "Return journey",
      "Gear speed",
      "Cycle time",
      "Loaded drive",
      "Pulley ratios",
      "Speed against resistance",
      "Drum acceleration",
      "Coupled drivetrain",
    ],
  },
  {
    roles:
      "mechanical civil structural naval materials aerospace manufacturing",
    firms: [
      "Arup",
      "AtkinsRéalis",
      "Mott MacDonald",
      "WSP",
      "AECOM",
      "Balfour Beatty",
      "Jacobs",
      "Laing O'Rourke",
    ],
    skills: [
      "Bracing length",
      "Load distribution",
      "Moment balance",
      "Lever torque",
      "Thermal expansion",
      "Material volume",
      "Mass moment",
      "Moving boundary",
    ],
  },
  {
    roles:
      "mechanical chemical environmental materials energy manufacturing nuclear",
    firms: [
      "Shell",
      "BP",
      "EDF",
      "Unilever",
      "GSK",
      "AstraZeneca",
      "BASF",
      "National Grid",
    ],
    skills: [
      "Material yield",
      "Heat recovery",
      "Drying balance",
      "Thermal losses",
      "Two-stage recovery",
      "Energy use",
      "Tank inventory",
    ],
  },
  {
    roles:
      "mechanical electronics electrical systems robotics energy automotive nuclear",
    firms: [
      "Dyson",
      "ARM",
      "Apple",
      "Intel",
      "NVIDIA",
      "Bosch",
      "Siemens",
      "Schneider Electric",
      "ABB",
      "Tesla",
      "National Grid",
    ],
    skills: [
      "Battery endurance",
      "Sampling interval",
      "Reading a gauge",
      "Battery budget",
      "Useful power",
      "Maximum transfer",
      "Diagnosing a common failure",
      "Test bandwidth",
      "Quantisation",
      "Converter chain",
    ],
  },
];
const shared = [
  "Reading a gauge",
  "Scaled drawing",
  "Process loss",
  "Production target",
];
const key = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
export function engineeringDraw(
  role: string,
  company: string,
  r: Random,
  history: readonly string[] = [],
) {
  const { order } = rotation(history);
  const relevant = groups.filter((g) => g.roles.split(" ").includes(role));
  const preferred = new Set(
    relevant
      .filter((g) => g.firms.some((f) => key(f) === key(company)))
      .flatMap((g) => g.skills),
  );
  const allowed = new Set([...shared, ...relevant.flatMap((g) => g.skills)]);
  const used = new Set<string>();
  function take(pool: MockQuestion[], n: number, level: string) {
    const eligible = [
      ...new Map(
        order(pool.filter((q) => !used.has(q.skill)))
          .reverse()
          .map((q) => [q.skill, q]),
      ).values(),
    ];
    const candidates = shuffle(eligible, r);
    const first = order(candidates.filter((q) => preferred.has(q.skill)))[0];
    if (first)
      candidates.unshift(...candidates.splice(candidates.indexOf(first), 1));
    const result = order(candidates).slice(0, n);
    if (result.length !== n) throw Error("Insufficient questions in " + level);
    for (const q of result) used.add(q.skill);
    return shuffle(result, r).map((q) => ({ ...q, difficulty: level }));
  }
  return { take, allowed };
}
