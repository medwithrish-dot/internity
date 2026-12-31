import {
  calc,
  randomFor,
  shuffle,
  option,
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
    distractors?: number[],
  ) {
    const decimal = skill === "Route collision" || skill === "Moving support";
    const format = (n: number) => (decimal ? n.toFixed(4) : String(n));
    const correct = format(value);
    const q = distractors
      ? option(
          skill,
          prompt,
          correct,
          [...new Set(distractors.map(format))]
            .filter((s) => s !== correct)
            .slice(0, 3),
          why + " = " + correct + ".",
          table,
        )
      : calc(r, [skill, prompt, value, why], table);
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
  // Choose nearby answers that obey the same bounds and granularity as the key.
  const nearby = (value: number, min: number, max: number, step = 1) =>
    shuffle([-4, -3, -2, -1, 1, 2, 3, 4], r)
      .map((n) => value + n * step)
      .filter((x) => x >= min && x <= max);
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
      // If a grid cuts every route, ask how many paths use the smallest
      // feasible allowance instead of repeatedly giving zero as the answer.
      let crossings = 0;
      let current = ways;
      while (
        crossings < 6 &&
        (!current[3][5] || (alternate && crossings === 0 && closed.length))
      ) {
        const extra = rows.map(() => Array(6).fill(0));
        rows.forEach((row, y) =>
          [...row].forEach((c, x) => {
            const m = c === "×" ? current : extra;
            extra[y][x] = (m[y - 1]?.[x] ?? 0) + (m[y][x - 1] ?? 0);
          }),
        );
        current = extra;
        crossings++;
      }
      const target =
        crossings === 1
          ? "exactly one restricted square"
          : "exactly " + crossings + " restricted squares";
      return finish(
        crossings === 0
          ? "Lattice routes"
          : crossings === 1
            ? "Single clearance"
            : "Multiple clearances",
        "Start at S. Each step moves one square right or down. The restricted squares (×) are " +
          (closed.join(", ") || "none") +
          ". How many paths to T visit " +
          (crossings ? target : "no restricted squares") +
          "?",
        current[3][5],
        (crossings
          ? "Start with one path at S and zero crossings. Track separate totals for each possible number of crossings. At a dot or T, add paths from above and left with the same count. At ×, take paths with one fewer crossing from those two neighbours. "
          : "Start with one path at S. At every open square add the counts from above and left. Write zero on each ×. ") +
          "With " +
          (crossings === 1 ? "one crossing" : crossings + " crossings") +
          ", the last row reads " +
          current[3].join(", ") +
          ". Paths to T",
        undefined,
        rows,
        nearby(current[3][5], 0, 56),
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
          " from left to right (1 is lit). Number the lamps and their switches from 1 to 12. Switch i reverses the state of lamps i, i+1 and i+3 where present. For example, switch 10 affects only 10 and 11. What is the minimum number of presses needed to turn all lamps off?",
        actions.length,
        "Work left to right. Later switches cannot change earlier lamps, so press exactly when the current lamp is lit. Repeated presses cancel in pairs. Press " +
          (actions.join(", ") || "nothing") +
          ". The total",
        undefined,
        [bits.join("")],
        nearby(actions.length, 1, 12),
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
        "Review all six files A–F, one at a time. The only rules are " +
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
        undefined,
        nearby(dp[0], 1, 720),
      );
    }
    case 4: {
      const h = loads();
      const f = h.map((v, i) => v * (i + 1) * (i % 2 ? -1 : 1));
      const sum = f.reduce((a, b) => a + b);
      const weight = h.reduce((a, b) => a + b);
      if (alternate)
        return finish(
          "Moving support",
          "Loads of " +
            h.join(", ") +
            " N act down at −1, +2, −3, +4, −5 and +6 m respectively on a weightless beam. Where should a single support sit for balance? Right of zero is positive. Give the position in metres to four decimal places.",
          -sum / weight,
          "For balance, the support must cancel the moment of all the loads. Multiply each force by its signed position. These products sum to " +
            -sum +
            " N·m. Divide by the total force of " +
            weight +
            " N. Position in metres",
          [
            ["Position (m)", "Force (N)"],
            ...h.map((v, i) => [String((i + 1) * (i % 2 ? 1 : -1)), String(v)]),
          ],
          undefined,
          [
            sum / weight,
            ...shuffle([-2, -1, 1, 2], r).map(
              (delta) => (-sum + delta) / weight,
            ),
          ],
        );
      return finish(
        "Six-load balance",
        "A weightless beam carries downward loads of " +
          h.join(", ") +
          " N at −1, +2, −3, +4, −5 and +6 m from the pivot respectively. Positive positions are to the right. What additional vertical force at +2 m balances the moments about the pivot? Give newtons, positive for up and negative for down.",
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
        undefined,
        [sum / 2, ...nearby(-sum / 2, -12, 20, 0.5)],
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
      // Each client gets two or more candidates. An empty row used to give
      // away the answer before any of the shared advisers mattered.
      const eligible = [3, 5, 6, 7, 9, 10, 11, 12, 13, 14, 15];
      const pattern = (index * 173 + 47) % eligible.length ** 3;
      const rows = Array.from({ length: 3 }, (_, i) => {
        const row =
          eligible[
            Math.floor(pattern / eligible.length ** i) % eligible.length
          ];
        return Array.from({ length: 4 }, (_, j) =>
          row & (1 << j) ? "✓" : "·",
        ).join("");
      });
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
        "Each client (rows A–C) needs one adviser (columns 1–4). Nobody can serve two clients. The eligible advisers (✓) are " +
          rows
            .map(
              (row, i) =>
                "ABC"[i] +
                " — " +
                [...row]
                  .flatMap((c, i) => (c === "✓" ? [i + 1] : []))
                  .join(", "),
            )
            .join(" / ") +
          ". How many different assignments are possible?",
        starts.reduce((n, x) => n + x, 0),
        "Fix the first client’s adviser, exclude that column and try every allowed second choice. Count remaining ticks in the last row. Starting in columns 1–4 gives " +
          starts.join(", ") +
          ". Total assignments",
        undefined,
        rows,
        nearby(
          starts.reduce((n, x) => n + x, 0),
          0,
          24,
        ),
      );
    }
    case 7: {
      const h = count(6, (i) => 1 + bit(2 * i) + 2 * bit(2 * i + 1));
      const d = h.map((v) => v - (alternate ? 2 : 3));
      let pos = 0;
      const path = d.map((v) => (pos += v));
      const min = Math.min(0, ...path);
      if (alternate) {
        const vals = [0, ...path];
        const capacity = Math.max(...vals) - Math.min(...vals);
        return finish(
          "Storage capacity",
          "A tank receives these changes in litres — " +
            show(d) +
            ". You choose the initial volume. What is the smallest capacity in litres that avoids both overflow and a negative balance?",
          capacity,
          "Relative to the initial volume, the levels are " +
            vals.join(", ") +
            ". Start with " +
            -min +
            " litres to bring the lowest level to zero. The capacity in litres is " +
            Math.max(...vals) +
            " − (" +
            min +
            ")",
          undefined,
          undefined,
          nearby(capacity, 0, 12),
        );
      }
      const gaps = path.map((v, i) => (i % 2 ? 2 : 0) - v);
      const required = Math.max(0, ...gaps);
      return finish(
        "Liquidity buffer",
        "A clearing account settles these net movements in order (millions) — " +
          show(d) +
          ". Immediately after settlements 2, 4 and 6 it must hold at least 2 million. At all other times it cannot be negative. What is the smallest starting balance in millions?",
        required,
        "Start at zero. Cumulative balances are " +
          path.join(", ") +
          ". Subtract each balance from the reserve for that row. The gaps are " +
          gaps.join(", ") +
          ". The starting balance must cover the largest gap, with a floor of zero. Minimum in millions",
        [
          ["Settlement", "Movement", "Reserve"],
          ...d.map((v, i) => [String(i + 1), String(v), i % 2 ? "2" : "0"]),
        ],
        undefined,
        nearby(required, 0, 14),
      );
    }
    case 8: {
      const p = count(6, (i) => 1 + bit(i * 2) + 2 * bit(i * 2 + 1));
      const a = p.slice(0, 3),
        b = p.slice(3);
      const ways = a.map((x, i) => x * b[i]);
      if (alternate) {
        const total = ways.reduce((n, x) => n + x);
        const squares = ways.reduce((n, x) => n + x * x, 0);
        const different = 1 - squares / (total * total);
        return finish(
          "Route collision",
          "A route uses one link from S to a middle station and one from there to T. Each link choice makes a distinct route. The six link counts are " +
            p.join(", ") +
            " in table order. Pick two complete routes independently, with every route equally likely on each draw. What is the probability they use different middle stations? Round to four decimal places.",
          different,
          "Through A, B and C there are " +
            ways.join(", ") +
            " routes. There are " +
            total +
            " × " +
            total +
            " ordered pairs including repeats. Pairs using the same station account for " +
            ways.map((x) => x + "²").join(" + ") +
            " = " +
            squares +
            ". Subtract their share from one. 1 − " +
            squares +
            "/" +
            total ** 2,
          [
            ["Link", "A", "B", "C"],
            ["From S", ...a.map(String)],
            ["To T", ...b.map(String)],
          ],
          undefined,
          nearby(different, 0, 2 / 3, 2 / (total * total)),
        );
      }
      return finish(
        "Weighted paths",
        "A route uses one link from S to A, B or C and one from there to T. The six link counts in table order are " +
          p.join(", ") +
          ". Routes are distinct if either link differs. How many pairs of distinct routes share the same middle station? Count each pair only once.",
        ways.reduce((n, w) => n + (w * (w - 1)) / 2, 0),
        "Multiply the two counts through each station to get " +
          ways.join(", ") +
          " routes. In a group of n routes, n(n−1) counts every pair twice. Halve each group’s count and add. " +
          ways.map((w) => (w * (w - 1)) / 2).join(" + "),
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
        nearby(4 * covered - 2 * joined, 4, 24, 2),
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
