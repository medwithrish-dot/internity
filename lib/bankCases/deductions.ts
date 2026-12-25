import { series, type Exercise } from "./format.ts";
import { shuffle } from "../types.ts";

const lines: [
  string,
  string,
  string[],
  string,
  (a: number, b: number, c: number, d: number) => boolean,
][] = [
  [
    "ferry",
    "Four vehicles board one at a time.",
    ["Van", "Bike", "Car", "Bus"],
    "The bike boards immediately before the car. The bus does not board first.",
    (a, b, c, d) => c === b + 1 && d !== 0,
  ],
  [
    "gallery",
    "Four paintings hang in a single row. Count positions from the left.",
    ["Dawn", "Noon", "Dusk", "Night"],
    "Dawn is somewhere left of Dusk. Exactly one painting separates Night and Noon.",
    (a, b, c, d) => a < c && Math.abs(b - d) === 2,
  ],
  [
    "heats",
    "Four runners finish without ties.",
    ["Ada", "Liam", "Mina", "Noor"],
    "Ada beats Liam and Mina. Noor is neither first nor last.",
    (a, b, c, d) => a < b && a < c && d > 0 && d < 3,
  ],
  [
    "shelves",
    "Four materials occupy separate shelves, numbered from the bottom.",
    ["Clay", "Ink", "Wood", "Glass"],
    "Glass is above Ink. Wood is directly above or below Glass. Clay is off the bottom shelf.",
    (a, b, c, d) => d > b && Math.abs(c - d) === 1 && a !== 0,
  ],
  [
    "signals",
    "Four colours flash once each, in succession.",
    ["Red", "Blue", "Gold", "Pink"],
    "Red and Pink are not consecutive. Blue flashes earlier than Gold. Pink is not last.",
    (a, b, c, d) => Math.abs(a - d) !== 1 && b < c && d !== 3,
  ],
  [
    "sections",
    "A journal prints four features in order.",
    ["Birds", "Trees", "Bees", "Ferns"],
    "Bees is immediately after Ferns or immediately after Trees. Birds is second.",
    (a, b, c, d) => a === 1 && (c === b + 1 || c === d + 1),
  ],
  [
    "films",
    "Four films play in sequence.",
    "Air Sea Land Sky".split(" "),
    "Sea and Sky have exactly one film between them. Land plays later than Air. Sea is not first.",
    (a, b, c, d) => Math.abs(b - d) === 2 && c > a && b !== 0,
  ],
  [
    "keys",
    "Four keys hang on pegs from left to right.",
    ["Oak", "Beech", "Pine", "Ash"],
    "Ash is at one end. Beech is to the left of Pine. Oak is not next to Ash.",
    (a, b, c, d) => (d === 0 || d === 3) && b < c && Math.abs(a - d) !== 1,
  ],
  [
    "pitches",
    "Four founders pitch in separate time slots.",
    ["Chen", "Dev", "Eli", "Fay"],
    "Chen is neither first nor fourth. Dev speaks before Fay. Eli speaks after Chen.",
    (a, b, c, d) => a > 0 && a < 3 && b < d && c > a,
  ],
  [
    "delivery",
    "A courier visits each destination once.",
    ["Quay", "Park", "Hall", "Mill"],
    "Mill is visited before Hall. Park comes between Quay and Hall, in either direction.",
    (a, b, c, d) => d < c && ((a < b && b < c) || (c < b && b < a)),
  ],
];

function permutations(words: string[]): string[][] {
  return words.length
    ? words.flatMap((word) =>
        permutations(words.filter((x) => x !== word)).map((rest) => [
          word,
          ...rest,
        ]),
      )
    : [[]];
}
const ordinal = ["first", "second", "third", "fourth"];
export const deductions = lines.flatMap(
  ([slug, story, names, rule, allow], i) => {
    const orders = permutations(names);
    const valid = orders.filter((row) => {
      const [a, b, c, d] = names.map((name) => row.indexOf(name));
      return allow(a, b, c, d);
    });
    const summary = valid.map((row) => row.join(" → ")).join(". ") + ".";
    const label = names.join(", ");
    const wrong = shuffle(
      orders.filter((row) => !valid.includes(row)),
      i * 138741,
    ).slice(0, 3);
    const pick = valid[i % valid.length];
    const index = pick.findIndex(
      (_, slot) => valid.filter((row) => row[slot] === pick[slot]).length === 1,
    );
    if (index < 0) throw new Error("Ambiguous ordering " + slug);
    const target = (index + 1 + (i % 3)) % 4;
    const candidate = names[i % 4];
    const positions = ordinal.filter((_, j) =>
      valid.some((row) => row[j] === candidate),
    );
    const answer = positions.join(" or ");
    const others = shuffle(
      Array.from({ length: 15 }, (_, n) =>
        ordinal.filter((_, j) => ((n + 1) >> j) & 1),
      ),
      i * 521,
    )
      .filter((list) => list.join(" or ") !== answer)
      .sort(
        (a, b) =>
          Math.abs(a.length - positions.length) -
          Math.abs(b.length - positions.length),
      )
      .slice(0, 3)
      .map((list) => list.join(" or "));
    const items: Exercise[] = [
      [
        ["ferry", "heats", "sections"].includes(slug) ? 0 : 1,
        "Which complete order is possible for " + label + "?",
        [pick.join(" → "), ...wrong.map((row) => row.join(" → "))],
        "Check the order from first to last against every condition. The complete list of valid orders is " +
          summary,
      ],
      [
        2,
        "How many different orders satisfy every condition for " + label + "?",
        [valid.length, "orders"],
        "List the possibilities one starting position at a time. The valid orders are " +
          summary,
      ],
      [
        2,
        "Which list contains exactly the possible positions for " +
          candidate +
          "?",
        [answer, ...others],
        "Scan the position of " +
          candidate +
          " in each valid order. " +
          summary,
      ],
      [
        2 + (i % 2),
        "If " +
          pick[index] +
          " is " +
          ordinal[index] +
          ", which is " +
          ordinal[target] +
          " in the order of " +
          label +
          "?",
        [pick[target], ...names.filter((x) => x !== pick[target])],
        "Only one order fits the added condition. " +
          pick.join(" → ") +
          ". The " +
          ordinal[target] +
          " position therefore belongs to " +
          pick[target] +
          ".",
      ],
    ];
    return series(
      5,
      slug,
      "Ordering constraints",
      "Try each possible starting item. Cross out any ordering as soon as one condition fails.",
      items,
      story + " The four entries are " + label + ". " + rule,
    );
  },
);
