import { sprint } from "./sprint.ts";
import { shuffle } from "./types.ts";
export const games = [
  [
    "Signal Dock",
    "Reaction speed",
    "Wait for an arrow, then match it. Early presses count as false starts.",
    40,
    2000,
  ],
  [
    "Dispatch Filter",
    "Response inhibition",
    "Accept striped triangles only. Let every other parcel pass without pressing.",
    60,
    1450,
  ],
  [
    "Harbour Dispatcher",
    "Switching",
    "Inspection means choose the shape. Loading means decide whether the number is odd or even.",
    40,
    3300,
  ],
  [
    "Route Composer",
    "Permutation logic",
    "Read the letters in the displayed position order, counting from one.",
    12,
    15000,
  ],
  [
    "Beacon Trail",
    "Spatial memory",
    "Memorise the numbered grid squares in order. Choose the matching trail when they disappear.",
    12,
    7000,
  ],
  [
    "Cargo Equilibrium",
    "Weight inference",
    "Use the two balance equations to calculate the weight of one diamond.",
    12,
    18000,
  ],
  [
    "Priority Grid",
    "Planning",
    "Start at hour 0. Finish both jobs back to back by their deadlines. Finishing exactly on time counts.",
    12,
    11000,
  ],
  [
    "Detail Scanner",
    "Accuracy",
    "Compare the two reference codes. Look for one digit that differs.",
    32,
    3400,
  ],
  [
    "Orbit Control",
    "Interference",
    "Match the middle arrow. Ignore both neighbours.",
    32,
    2200,
  ],
  [
    "Phase Relay",
    "Rule reversal",
    "Follow the arrow in direct mode. Choose the opposite in reverse mode.",
    36,
    2500,
  ],
  [
    "Code Echo",
    "Digit memory",
    "Choose the digits in reverse. Each correct answer adds one digit. After a miss the length stays the same.",
    12,
    8000,
  ],
  [
    "Update Queue",
    "Working memory",
    "Watch six digits appear one by one. Choose the second to last digit.",
    16,
    5300,
  ],
  [
    "Effort Sprint",
    "Mental arithmetic",
    "Check each equation in 3.5 seconds. Round square roots to the nearest tenth.",
    24,
    3500,
  ],
] as const;
export const freeGames = 3;
export type GameName = (typeof games)[number][0];
export const memoryStepMs = 650;
export const gameUrl = (name: string) =>
  "/games?game=" + encodeURIComponent(name);
export type Stim = {
  label: string;
  options: string[];
  condition: string;
  delay: number;
  preview?: string[];
  grid?: boolean;
  maths?: ReturnType<typeof sprint>;
};
// Keep the original sequence for saved v1 reports. Mix each v2 game and round
// independently so adjacent rounds and different games do not reuse answer patterns.
function mix(n: number) {
  n = Math.imul(n ^ (n >>> 16), 0x7feb352d);
  n = Math.imul(n ^ (n >>> 15), 0x846ca68b);
  return (n ^ (n >>> 16)) >>> 0;
}
export function stimulus(
  game: string,
  seed: number,
  i: number,
  version = 2,
  wins = 0,
): Stim {
  const modern = version >= 2;
  if (modern)
    seed = mix(
      seed + Math.imul(games.findIndex((g) => g[0] === game) + 1, 0x9e3779b1),
    );
  let state = (seed + Math.imul(i + 1, 2654435761)) >>> 0;
  if (modern) state = mix(state);
  function next(n: number) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return Math.floor((n * state) / 4294967296);
  }
  const binary = (offset: number) =>
    shuffle(
      [0, 0, 1, 1],
      modern
        ? mix(seed + Math.floor(i / 4) * 99991 + offset)
        : (seed + Math.floor(i / 4) * 99991 + offset) >>> 0,
    )[i % 4];
  const side = binary(0),
    arrows = ["←", "→"],
    x = next(8) + 2,
    y = next(9) + 1;
  const show = (label: string, options: string[], condition: string): Stim => ({
    label,
    options,
    condition,
    delay: 350,
  });
  const order = (arr: string[]) =>
    shuffle(arr, modern ? mix(state + next(65536)) : state);
  switch (game) {
    case games[0][0]:
      return {
        ...show(arrows[side], arrows, "Choice"),
        delay: 700 + next(1501),
      };
    case games[1][0]: {
      const target =
        modern && i < 5
          ? i < 3
            ? shuffle([true, false, true], seed)[i]
            : shuffle([false, true], seed)[i - 3]
          : shuffle(
              [true, true, true, false, false],
              seed + Math.floor(i / 5) * 34777,
            )[i % 5];
      return show(
        target ? "△ Striped" : ["○ Striped", "△ Plain", "○ Plain"][next(3)],
        ["Accept"],
        target ? "Go" : "Hold",
      );
    }
    case games[2][0]: {
      const shape = next(2) ? "●" : "▲",
        rule = (j: number) =>
          shuffle(
            [0, 0, 1, 1],
            modern
              ? mix(seed + Math.floor(j / 4) * 39133 + 53)
              : seed + Math.floor(j / 4) * 39133,
          )[j % 4];
      const loading = rule(i);
      return show(
        (loading ? "Loading" : "Inspection") + "\n" + shape + "   " + x,
        modern
          ? loading
            ? ["Odd", "Even"]
            : ["Circle", "Triangle"]
          : ["Round / Odd", "Angular / Even"],
        i === 0 ? "First" : rule(i - 1) === loading ? "Repeat" : "Switch",
      );
    }
    case games[3][0]: {
      const letters = order(["A", "B", "C", "D"]),
        perm = shuffle([1, 2, 3, 4], modern ? mix(state + 17) : state + 17),
        s = perm.map((p) => letters[p - 1]);
      if (modern && perm.every((p, j) => p === j + 1)) {
        [perm[0], perm[1]] = [perm[1], perm[0]];
        [s[0], s[1]] = [s[1], s[0]];
      }
      return show(
        letters.join("  ") + "\n" + perm.join(" → "),
        order([
          s.join(""),
          [s[1], s[0], s[2], s[3]].join(""),
          s.slice().reverse().join(""),
        ]),
        "Four slots",
      );
    }
    case games[4][0]:
    case games[10][0]:
    case games[11][0]: {
      if (game === "Code Echo" && version >= 3) {
        const digits = order(Array.from({ length: 10 }, (_, j) => String(j)));
        const preview = Array.from({ length: 3 + wins }, (_, j) =>
          j < 10 ? digits[j] : String(next(10)),
        );
        // Keep the last digit different from the first so no palindrome can be offered.
        if (preview.at(-1) === preview[0])
          preview[preview.length - 1] = digits[1];
        const reversed = preview.slice().reverse();
        const choices = [reversed.join(" ")];
        // All three options use the same digits. Rotate three different
        // positions so no single odd digit gives away a distractor.
        const pool = order([
          ...new Set(reversed.slice(reversed.length === 3 ? 0 : 1)),
        ]).slice(0, 3);
        const slots = pool.map((v) => reversed.lastIndexOf(v));
        for (const shift of [1, 2]) {
          const copy = reversed.slice();
          slots.forEach((pos, j) => {
            copy[pos] = pool[(j + shift) % 3];
          });
          choices.push(copy.join(" "));
        }
        return {
          ...show("Reverse it", order(choices), preview.length + " digits"),
          preview,
        };
      }
      const grid = game === games[4][0],
        queue = game === games[11][0],
        length = queue ? 6 : 3 + Math.floor(i / 4);
      const preview = order(
        Array.from({ length: grid ? 16 : 9 }, (_, k) => String(k + 1)),
      ).slice(0, length);
      const seq = grid ? preview : preview.slice().reverse();
      return {
        ...show(
          queue ? "Second to last?" : grid ? "Which trail?" : "Reverse it",
          order(
            queue
              ? [preview[4], preview[3], preview[5]]
              : [
                  seq.join(" "),
                  [seq[1], seq[0], ...seq.slice(2)].join(" "),
                  seq.slice().reverse().join(" "),
                ],
          ),
          length + " tokens",
        ),
        preview,
        grid,
      };
    }
    case games[5][0]: {
      const distractors = modern
        ? order(
            Array.from({ length: 11 }, (_, j) => String(j + 1)).filter(
              (v) => Number(v) !== y,
            ),
          ).slice(0, 2)
        : [String(y + 2), String(y + 1)];
      return show(
        "● + ● = " + 2 * x + "\n● + ◆ = " + (x + y) + "\n◆ = ?",
        order([String(y), ...distractors]),
        "Two balances",
      );
    }
    case games[6][0]: {
      if (modern) {
        const total = x + y;
        const pattern = shuffle([0, 1, 2, 3], mix(seed + Math.floor(i / 4)))[
          i % 4
        ];
        const a =
          pattern === 1 || pattern === 2 ? total + next(3) : x + next(y);
        const b =
          pattern === 0 || pattern === 2 ? total + next(3) : y + next(x);
        return show(
          "A · " +
            x +
            "h · due by hour " +
            a +
            "\nB · " +
            y +
            "h · due by hour " +
            b,
          ["A then B", "B then A", "Either order", "Neither order"],
          "Deadlines",
        );
      }
      const first = side ? "B" : "A";
      const task = (name: string) =>
        name +
        " · " +
        (name === first ? x : y) +
        "h · due by hour " +
        (name === first ? x : x + y);
      return show(
        task("A") + "\n" + task("B"),
        ["A then B", "B then A"],
        "Deadlines",
      );
    }
    case games[7][0]: {
      const code = String(100000 + next(900000)),
        k = next(6);
      return show(
        code +
          "\n" +
          (side
            ? code.slice(0, k) + ((+code[k] + 1) % 10) + code.slice(k + 1)
            : code),
        ["Same", "Different"],
        side ? "Changed" : "Same",
      );
    }
    case games[8][0]: {
      const conflict = modern ? binary(39) : next(2),
        edge = arrows[side ^ conflict];
      return show(
        edge + " " + arrows[side] + " " + edge,
        arrows,
        conflict ? "Conflict" : "Aligned",
      );
    }
    case games[9][0]:
      return show(
        ((modern ? binary(81) : next(2)) ? "Direct" : "Reverse") +
          "\n" +
          arrows[side],
        arrows,
        "Mapping",
      );
    default:
      if (version >= 3) {
        const maths = sprint(next, side, i);
        return {
          ...show(maths.label, ["True", "False"], maths.condition),
          maths,
        };
      }
      return show(
        x +
          " × " +
          y +
          " = " +
          (x * y + (modern && side ? [1, 2, -1, x][next(4)] : side)),
        ["True", "False"],
        "Products",
      );
  }
}
