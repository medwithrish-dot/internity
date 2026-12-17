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
    "Inspection uses shape. Loading uses parity. Read the current rule before choosing.",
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
    "One desk does both tasks back to back. Select the feasible order. Deadlines include the stated hour.",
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
    "Memorise the number. When hidden, choose its digits in reverse order.",
    12,
    8000,
  ],
  [
    "Update Queue",
    "Working memory",
    "Read the stream of six codes. When hidden, identify the second to last code.",
    16,
    5300,
  ],
  [
    "Effort Sprint",
    "Mental arithmetic",
    "Check whether each equation is correct. Keep a comfortable pace.",
    24,
    3900,
  ],
] as const;
export const freeGames = 3;
export type Stim = {
  label: string;
  options: string[];
  condition: string;
  delay: number;
  preview?: string[];
  grid?: boolean;
};
export function stimulus(game: string, seed: number, i: number): Stim {
  let state = (seed + Math.imul(i + 1, 2654435761)) >>> 0;
  function next(n: number) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return Math.floor((n * state) / 4294967296);
  }
  const binary = (offset: number) =>
    shuffle([0, 0, 1, 1], (seed + Math.floor(i / 4) * 99991 + offset) >>> 0)[
      i % 4
    ];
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
  const order = (arr: string[]) => shuffle(arr, state);
  switch (game) {
    case games[0][0]:
      return {
        ...show(arrows[side], arrows, "Choice"),
        delay: 700 + next(1501),
      };
    case games[1][0]: {
      const target = shuffle(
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
          shuffle([0, 0, 1, 1], seed + Math.floor(j / 4) * 39133)[j % 4];
      const loading = rule(i);
      return show(
        (loading ? "Loading" : "Inspection") + "\n" + shape + "   " + x,
        ["Round / Odd", "Angular / Even"],
        i === 0 ? "First" : rule(i - 1) === loading ? "Repeat" : "Switch",
      );
    }
    case games[3][0]: {
      const letters = order(["A", "B", "C", "D"]),
        perm = shuffle([1, 2, 3, 4], state + 17),
        s = perm.map((p) => letters[p - 1]);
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
    case games[5][0]:
      return show(
        "● + ● = " + 2 * x + "\n● + ◆ = " + (x + y) + "\n◆ = ?",
        order([y, y + 2, y + 1].map(String)),
        "Two balances",
      );
    case games[6][0]: {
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
      const conflict = next(2),
        edge = arrows[side ^ conflict];
      return show(
        edge + " " + arrows[side] + " " + edge,
        arrows,
        conflict ? "Conflict" : "Aligned",
      );
    }
    case games[9][0]:
      return show(
        (next(2) ? "Direct" : "Reverse") + "\n" + arrows[side],
        arrows,
        "Mapping",
      );
    default:
      return show(
        x + " × " + y + " = " + (x * y + side),
        ["True", "False"],
        "Products",
      );
  }
}
