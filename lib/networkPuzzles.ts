import {
  calc,
  randomFor,
  shuffle,
  type MockQuestion,
} from "./mockItemsCore.ts";
import { mix } from "./logicPuzzles.ts";

// A permutation of bit masks assigns a distinct arrangement to each set.
// No bank-sized arrays or search over earlier sheets on a page request.
export function networkPuzzle(kind: number, index: number): MockQuestion {
  const mask = ((index + 1) * (173 + kind * 94) + 137 * kind) % 4096;
  const bit = (i: number) => (mask >> i) & 1;
  const r = randomFor("reason/" + kind, index);
  function finish(
    skill: string,
    prompt: string,
    value: number,
    why: string,
    table?: string[][],
    grid?: string[],
  ) {
    const q = calc(r, [skill, prompt, value, why], table);
    return mix(
      {
        ...q,
        ...(kind === 4 ? { beamLoads: loads() } : {}),
        technical: true,
        difficulty: "Hard",
        grid,
      },
      index * 13 + kind,
    );
  }
  const show = (a: number[]) => a.join(" → ");
  const count = (n: number, fn: (i: number) => number) =>
    Array.from({ length: n }, (_, i) => fn(i));
  const loads = () => count(6, (i) => 1 + 2 * bit(2 * i) + bit(2 * i + 1));
  const bits = count(12, bit);
  const alternate = r(0, 1) === 1;
  switch (kind) {
    case 0: {
      const rows = count(4, (y) => y).map((y) =>
        ["S", "B", "C", "D", "E", "T"]
          .map((_, x) =>
            x === 0
              ? y === 0
                ? "S"
                : "·"
              : x === 5
                ? y === 3
                  ? "T"
                  : "·"
                : x === 4
                  ? "·"
                  : bit(y * 3 + x - 1)
                    ? "×"
                    : "·",
          )
          .join(""),
      );
      const ways = rows.map(() => Array(6).fill(0));
      rows.forEach((row, y) =>
        [...row].forEach(
          (c, x) =>
            (ways[y][x] =
              c === "×"
                ? 0
                : x + y === 0
                  ? 1
                  : (ways[y - 1]?.[x] ?? 0) + (ways[y][x - 1] ?? 0)),
        ),
      );
      const closed = rows.flatMap((row, y) =>
        [...row].flatMap((c, x) => (c === "×" ? ["ABCD"[y] + (x + 1)] : [])),
      );
      if (alternate) {
        const extra = rows.map(() => Array(6).fill(0));
        rows.forEach((row, y) =>
          [...row].forEach((c, x) => {
            const m = c === "×" ? ways : extra;
            extra[y][x] = (m[y - 1]?.[x] ?? 0) + (m[y][x - 1] ?? 0);
          }),
        );
        return finish(
          "Single clearance",
          "Move right or down one step at a time from S to T. How many routes cross exactly one restricted square (" +
            (closed.join(", ") || "none") +
            ")?",
          extra[3][5],
          "Keep two counts per cell for zero and one crossing. On a restricted square only paths with no earlier crossing may enter. Else add from above and left within each count. The last row with one crossing reads " +
            extra[3].join(", ") +
            ". The total",
          undefined,
          rows,
        );
      }
      return finish(
        "Lattice routes",
        "Start at S and reach T using only single steps right or down. How many paths avoid the closed cells (" +
          (closed.join(", ") || "none") +
          ")?",
        ways[3][5],
        "Start with one path at S. At every open cell add the counts from above and left. Put zero on a closure. The final row reads " +
          ways[3].join(", ") +
          " so the count at T",
        undefined,
        rows,
      );
    }
    case 1: {
      const ops = ["+2", "×2", "−3", "×3"];
      const codes = count(6, (i) => 2 * bit(2 * i) + bit(2 * i + 1));
      const apply = (x: number, k: number) => [x + 2, x * 2, x - 3, x * 3][k];
      const values = codes.map((_, i) =>
        codes.reduce((a, k, j) => (i === j ? a : apply(a, k)), 7),
      );
      if (alternate) {
        const swaps = codes.slice(1).map((_, i) => {
          const a = codes.slice();
          [a[i], a[i + 1]] = [a[i + 1], a[i]];
          return a.reduce(apply, 7);
        });
        return finish(
          "Instruction swap",
          "Starting from 7 execute " +
            codes.map((k) => ops[k]).join(" → ") +
            ". You must exchange one adjacent pair, even if identical. Find the smallest possible output.",
          Math.min(...swaps),
          "Try each adjacent pair from left to right. Replaying all six instructions gives " +
            swaps.join(", ") +
            ". Select the smallest",
        );
      }
      return finish(
        "Bypass optimisation",
        "A controller starts at 7 and executes " +
          codes.map((k) => ops[k]).join(" → ") +
          ". Exactly one instruction must be bypassed. What is the maximum output?",
        Math.max(...values),
        "Keep the original order. Skipping steps 1 through 6 in turn produces " +
          values.join(", ") +
          ". Take the largest",
        [
          ["Step", ...codes.map((_, i) => String(i + 1))],
          ["Operation", ...codes.map((k) => ops[k])],
        ],
      );
    }
    case 2: {
      const lights = bits.slice();
      const actions: number[] = [];
      for (let i = 0; i < 12; i++)
        if (lights[i]) {
          actions.push(i + 1);
          for (const j of [i, i + 1, i + 3]) if (j < 12) lights[j] ^= 1;
        }
      return finish(
        "Switch cascade",
        "Twelve lamps read " +
          bits.join("") +
          " from left to right (1 is lit). Pressing switch i toggles i, i+1 and i+3 where present. How many presses are needed at minimum to turn everything off?",
        actions.length,
        "Work left to right. Later switches cannot change earlier lamps, so press exactly when the current lamp is lit. Repeated presses cancel in pairs. Press " +
          (actions.join(", ") || "nothing") +
          ". The total",
        undefined,
        [bits.join("")],
      );
    }
    case 3: {
      const labels = ["A", "B", "C", "D", "E", "F"];
      const arrows: string[] = [];
      const req = count(6, () => 0);
      let k = 0;
      for (let j = 1; j < 6; j++)
        for (let i = 0; i < j; i++)
          if (j - i <= 3 && bit(k++)) {
            req[j] |= 1 << i;
            arrows.push(labels[i] + "→" + labels[j]);
          }
      const dp = count(64, () => 0);
      dp[63] = 1;
      for (let s = 62; s >= 0; s--)
        for (let i = 0; i < 6; i++)
          if (!(s & (1 << i)) && (s & req[i]) === req[i])
            dp[s] += dp[s | (1 << i)];
      return finish(
        "Approval order",
        "Six files A–F need one review each. The only rules are " +
          (arrows.join(", ") || "none") +
          " (X→Y means X before Y). How many complete review orders work?",
        dp[0],
        "At each step branch only to files whose prerequisites are complete. Count a finished list once. Grouping the valid lists by first file gives " +
          labels.map((l, i) => l + " " + (req[i] ? 0 : dp[1 << i])).join(", ") +
          ". Sum these branches",
        [
          ["File", "Required first"],
          ...labels.map((l, i) => [
            l,
            labels.filter((_, j) => req[i] & (1 << j)).join(", ") || "None",
          ]),
        ],
      );
    }
    case 4: {
      const h = loads();
      const f = h.map((v, i) => v * (i + 1) * (i % 2 ? -1 : 1));
      const sum = f.reduce((a, b) => a + b);
      if (alternate)
        return finish(
          "Moving support",
          "Loads of " +
            h.join(", ") +
            " N act down at −1, +2, −3, +4, −5 and +6 m respectively on a weightless beam. Where should a single support sit for balance? Give a signed coordinate in metres to four decimal places.",
          -sum / h.reduce((a, b) => a + b),
          "Take the force-weighted mean of positions. The signed products sum to " +
            -sum +
            " N·m. Divide by the total force " +
            h.reduce((a, b) => a + b) +
            " N",
          [
            ["Position (m)", "Force (N)"],
            ...h.map((v, i) => [String((i + 1) * (i % 2 ? 1 : -1)), String(v)]),
          ],
        );
      return finish(
        "Six-load balance",
        "A weightless beam carries downward loads of " +
          h.join(", ") +
          " N at −1, +2, −3, +4, −5 and +6 m from the pivot respectively. What upward force in N at 2 m right of the pivot balances it? Enter a negative value for a downward force.",
        -sum / 2,
        "Take anticlockwise moments as positive. The signed moments in N·m are " +
          f.join(", ") +
          ". Their sum is " +
          sum +
          ". The extra moment is 2F, so F = −(" +
          sum +
          ") ÷ 2",
        [
          ["Left of pivot", "Right of pivot"],
          ...["1", "3", "5"].map((d, i) => [
            h[2 * i] + " N at " + d + " m",
            h[2 * i + 1] + " N at " + (2 * i + 2) + " m",
          ]),
        ],
      );
    }
    case 5: {
      const scores = bits.map((x) => (x ? 3 : -2));
      const best: number[] = [];
      let max = 0;
      scores.forEach((x, i) => {
        best[i] = Math.max(0, (best[i - 1] ?? 0) + x);
        max = Math.max(max, best[i]);
      });
      return finish(
        "Peak draw-up",
        "A desk gains 3 on + and loses 2 on −. For the sequence " +
          bits.map((x) => (x ? "+" : "−")).join(" ") +
          " what is the largest gain from one uninterrupted block? You may stay out for zero.",
        max,
        "Track the best block ending today. Add the next return and reset negative totals to zero because starting fresh is better. The running values are " +
          best.join(", ") +
          ". Their peak",
        undefined,
        [bits.map((x) => (x ? "+" : "−")).join("")],
      );
    }
    case 6: {
      const rows = Array.from({ length: 3 }, (_, i) =>
        bits
          .slice(4 * i, 4 * i + 4)
          .map((x) => (x ? "✓" : "·"))
          .join(""),
      );
      const starts = [...rows[0]].map((c, i) =>
        c === "✓"
          ? [...rows[1]].reduce(
              (n, d, j) =>
                n +
                (i !== j && d === "✓"
                  ? [...rows[2]].filter(
                      (e, k) => e === "✓" && k !== i && k !== j,
                    ).length
                  : 0),
              0,
            )
          : 0,
      );
      return finish(
        "Conflict-free teams",
        "Each row is a client. Each column is a different adviser. Only ticks are eligible (" +
          rows
            .map(
              (row) =>
                [...row]
                  .flatMap((c, i) => (c === "✓" ? [i + 1] : []))
                  .join("") || "none",
            )
            .join(" / ") +
          "). How many ways can each client get one adviser if nobody works twice?",
        starts.reduce((n, x) => n + x, 0),
        "Fix the first client’s adviser, exclude that column and try every allowed second choice. Count remaining ticks in the last row. Starting in columns 1–4 gives " +
          starts.join(", ") +
          ". Add them",
        undefined,
        rows,
      );
    }
    case 7: {
      const h = count(6, (i) => 1 + bit(2 * i) + 2 * bit(2 * i + 1));
      const d = h.map((v) => v - 2);
      let pos = 0;
      const path = d.map((v) => (pos += v));
      const min = Math.min(0, ...path);
      if (alternate) {
        const vals = [0, ...path];
        return finish(
          "Storage capacity",
          "A tank receives these changes in litres — " +
            show(d) +
            ". You choose the initial volume. What is the smallest capacity in litres that avoids both overflow and a negative balance?",
          Math.max(...vals) - Math.min(...vals),
          "Relative to the initial volume, the levels are " +
            vals.join(", ") +
            ". Shift the lowest to zero. The required capacity is the peak minus the trough",
        );
      }
      return finish(
        "Liquidity buffer",
        "A clearing account settles these net movements in order (millions) — " +
          show(d) +
          ". Immediately after each even-numbered settlement it must hold at least 2 million. At all other times it cannot be negative. Minimum starting balance in millions?",
        Math.max(-min, ...path.filter((_, i) => i % 2).map((v) => 2 - v)),
        "Start at zero. Cumulative balances are " +
          path.join(", ") +
          ". At each checkpoint subtract that balance from the reserve required. Cover the largest gap, with a floor of zero",
        [
          ["Settlement", "Movement", "Reserve"],
          ...d.map((v, i) => [String(i + 1), String(v), i % 2 ? "2" : "0"]),
        ],
      );
    }
    case 8: {
      const p = count(6, (i) => 1 + bit(i * 2) + 2 * bit(i * 2 + 1));
      const a = p.slice(0, 3),
        b = p.slice(3);
      const ways = a.map((x, i) => x * b[i]);
      if (alternate) {
        const total = ways.reduce((n, x) => n + x);
        return finish(
          "Route collision",
          "Pick two complete routes independently and uniformly with replacement. Each goes S → one middle station → T. Link counts are " +
            p.join(", ") +
            " as shown. Give the probability of different middle stations as a decimal to four places.",
          1 - ways.reduce((n, x) => n + x * x, 0) / (total * total),
          "Through A, B and C there are " +
            ways.join(", ") +
            " routes respectively. Divide each by " +
            total +
            ", square each probability and subtract their sum from one",
          [
            ["Link", "A", "B", "C"],
            ["From S", ...a.map(String)],
            ["To T", ...b.map(String)],
          ],
        );
      }
      return finish(
        "Weighted paths",
        "A token travels from S through one of A, B, C to T. The six link multiplicities in the table read " +
          p.join(", ") +
          ". Two distinct complete routes are sampled uniformly without replacement. How many unordered pairs share the same middle station?",
        ways.reduce((n, w) => n + (w * (w - 1)) / 2, 0),
        "Multiply the two counts through each station to get " +
          ways.join(", ") +
          " routes. For each group of n routes, choose two in n(n−1)/2 ways. Add the three counts",
        [
          ["Link", "A", "B", "C"],
          ["From S", ...a.map(String)],
          ["To T", ...b.map(String)],
        ],
      );
    }
    default: {
      const rows = Array.from({ length: 3 }, (_, i) =>
        bits
          .slice(4 * i, 4 * i + 4)
          .map((x) => (x ? "■" : "·"))
          .join(""),
      );
      const covered = bits.reduce((a, b) => a + b);
      const joined = bits.reduce(
        (a, b, i) =>
          a + b * ((i % 4 ? bits[i - 1] : 0) + (i >= 4 ? bits[i - 4] : 0)),
        0,
      );
      return finish(
        "Exposed edges",
        "A plate is made of unit squares. Its occupied columns by row are " +
          rows
            .map(
              (row) =>
                [...row]
                  .flatMap((c, i) => (c === "■" ? [i + 1] : []))
                  .join(",") || "empty",
            )
            .join(" / ") +
          ". How many unit edges face empty space, including holes and the outside?",
        4 * covered - 2 * joined,
        "Each of " +
          covered +
          " squares starts with four edges. Count shared edges once by looking only up and left. There are " +
          joined +
          " joins. Each hides two edges, giving 4 × " +
          covered +
          " − 2 × " +
          joined,
        undefined,
        rows,
      );
    }
  }
}
export function challengeSheet(set: number) {
  const r = randomFor("logic/order", set);
  return shuffle(
    Array.from({ length: 10 }, (_, kind) =>
      networkPuzzle(kind, (set * 173 + kind * 41) % 500),
    ),
    r,
  );
}
