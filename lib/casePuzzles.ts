import {
  randomFor,
  shuffle,
  option,
  type MockQuestion,
} from "./mockItemsCore.ts";
import { mix } from "./logicPuzzles.ts";

const total = (xs: number[]) => xs.reduce((x, y) => x + y, 0);
const high = (a: number[]) => Math.max(...a);
const low = (a: number[]) => Math.min(...a);
function permutations(s: string): string[] {
  return !s
    ? [""]
    : [...s].flatMap((c) => permutations(s.replace(c, "")).map((t) => c + t));
}
const orders = permutations("ABCDE");
const pairs = permutations("ABC");

// One scenario per topic per sheet. Objectives cycle separately from the data.
// Enumerate small feasible sets so explanations can show actual alternatives.
export function casePuzzle(topic: number, index: number): MockQuestion {
  const seed = topic * 125 + index,
    r = randomFor("case-file", seed);
  const m = (index + topic) % 5;
  const five = () => Array.from({ length: 5 }, () => r(2, 12));
  const table = (headers: string[], rows: (number | string)[][]) => [
    headers,
    ...rows.map((row) => row.map(String)),
  ];
  type Task = [string, string, number, string?];
  function ask(
    context: string,
    tasks: Task[],
    why: string,
    exhibit?: string[][],
  ) {
    const [skill, question, value, extra] = tasks[m];
    const offsets = shuffle([1, -1, 2, -2, 3, -3, 4, -4], r);
    const choices = offsets
      .map((n) => value + n)
      .filter((n) => n >= 0)
      .slice(0, 3)
      .map(String);
    return mix(
      option(
        skill,
        context + " " + question,
        String(value),
        choices,
        why + " " + (extra ?? "") + " The answer is " + value + ".",
        exhibit,
      ),
      seed,
    );
  }
  switch (topic) {
    case 0: {
      const [a, b, c, d, e] = [...orders[(index * 7) % orders.length]];
      const before = 1 + Math.floor(index / 25),
        unavailable = before === 1 ? 5 : 1 + (Math.floor(index / 5) % 5);
      const valid = orders.filter(
        (s) =>
          s.indexOf(d) + 1 !== unavailable &&
          s.indexOf(a) < before &&
          s.indexOf(a) < s.indexOf(b) &&
          s.indexOf(c) + 1 === s.indexOf(d) &&
          Math.abs(s.indexOf(e) - s.indexOf(b)) > 1,
      );
      const positions = valid.map((s) => s.indexOf(e) + 1);
      return ask(
        "Five witnesses A–E speak once each. " +
          a +
          (before === 1
            ? " must speak first"
            : " must speak by slot " + before) +
          " and precede " +
          b +
          ". " +
          d +
          " cannot use slot " +
          unavailable +
          ". " +
          d +
          " speaks immediately after " +
          c +
          ". " +
          e +
          " may not speak next to " +
          b +
          ".",
        [
          ["Witness orders", "How many schedules are possible?", valid.length],
          [
            "Opening witness",
            "How many valid schedules start with " + a + "?",
            valid.filter((s) => s[0] === a).length,
          ],
          [
            "Closing witness",
            "How many valid schedules end with " + b + "?",
            valid.filter((s) => s.endsWith(b)).length,
          ],
          [
            "Middle slot",
            "How many different witnesses can speak third?",
            new Set(valid.map((s) => s[2])).size,
          ],
          [
            "Placement flexibility",
            "How many different slots can " + e + " occupy?",
            new Set(positions).size,
          ],
        ],
        "Limit " +
          a +
          " to the first " +
          before +
          " slots and exclude slot " +
          unavailable +
          " for " +
          d +
          ". Treat " +
          c +
          d +
          " as one block. Keep " +
          a +
          " before " +
          b +
          ", then remove orders containing " +
          b +
          e +
          " or " +
          e +
          b +
          ". The surviving orders are " +
          valid.join(", ") +
          ".",
      );
    }
    case 1: {
      const weights = five(),
        values = five().map((v, i) => v + weights[i]),
        cap = r(13, 21);
      const options = Array.from({ length: 31 }, (_, i) =>
        [0, 1, 2, 3, 4].filter((j) => (i + 1) & (1 << j)),
      ).map((ids) => ({
        ids,
        w: total(ids.map((j) => weights[j])),
        v: total(ids.map((j) => values[j])),
      }));
      const room = cap + (m === 2 ? 3 : 0);
      const feasible = options.filter(
        (o) =>
          o.w <= room &&
          (m !== 1 || o.ids.includes(0)) &&
          (m !== 3 || o.ids.length <= 2) &&
          (m !== 4 || !o.ids.includes(2) || !o.ids.includes(3)),
      );
      const best = feasible.sort((a, b) => b.v - a.v)[0];
      return ask(
        "A lab has " +
          cap +
          " hours for tests with credits " +
          values.join(", ") +
          " respectively. Each test can run once and earns credit only if completed. Tests run one at a time.",
        [
          ["Test allocation", "What is the highest total credit?", best.v],
          [
            "Compulsory inspection",
            "Test A must run. What is the highest total credit?",
            best.v,
          ],
          [
            "Overtime budget",
            "What is the highest total credit with three extra hours?",
            best.v,
          ],
          [
            "Limited fixtures",
            "Only two tests can be mounted. What is the highest credit from at most two tests?",
            best.v,
          ],
          [
            "Incompatible trials",
            "C and D cannot both run. What is the highest total credit?",
            best.v,
          ],
        ],
        "List the combinations within " +
          room +
          " hours, then discard any that break the extra condition. The best credit at each feasible test count is " +
          [1, 2, 3, 4, 5]
            .filter((k) => feasible.some((o) => o.ids.length === k))
            .map((k) => k + " → " + feasible.find((o) => o.ids.length === k)!.v)
            .join(", ") +
          ". One optimum uses " +
          best.ids.map((i) => "ABCDE"[i]).join(" + ") +
          " in " +
          best.w +
          " hours.",
        table(
          ["Test", "Hours", "Credit"],
          values.map((v, i) => ["ABCDE"[i], weights[i], v]),
        ),
      );
    }
    case 2: {
      const a = r(1, 8),
        b = r(2, 8),
        c = r(1, 9),
        d = r(2, 9),
        x = a + b,
        y = c + d;
      const den = [x + y, x, y, x + y, x + y][m],
        num = [
          a * d,
          a * (a - 1),
          c * d * 2,
          (a + c) * (a + c - 1),
          a * d + b * c,
        ][m];
      const sizes = [x * y, x * (x - 1), y * (y - 1), den * (den - 1), x * y];
      const work = [
        a + " × " + d,
        a + " × " + (a - 1),
        "2 × " + c + " × " + d,
        a + c + " × " + (a + c - 1),
        a + " × " + d + " + " + b + " × " + c,
      ];
      const v = Math.round((100 * num) / sizes[m]);
      return ask(
        "Box X has " +
          a +
          " red and " +
          b +
          " blue tokens. Box Y has " +
          c +
          " red and " +
          d +
          " blue. Draw uniformly without replacement. Give the probability as a percentage to the nearest whole number.",
        [
          [
            "Independent boxes",
            "Take one per box. What is the chance of red from X and blue from Y?",
            v,
          ],
          [
            "Depletion",
            "Draw twice from X. What is the chance both are red?",
            v,
          ],
          [
            "Two possible orders",
            "Draw twice from Y. What is the chance of one of each colour?",
            v,
          ],
          [
            "Pooled draws",
            "Mix both boxes and draw twice. What is the chance of two reds?",
            v,
          ],
          [
            "Opposite colours",
            "Take one per box. What is the chance of different colours?",
            v,
          ],
        ],
        "Count ordered pairs of individual tokens. There are " +
          sizes[m] +
          " possible pairs. The favourable count is " +
          work[m] +
          " = " +
          num +
          ". Divide by " +
          sizes[m] +
          " and multiply by 100 before rounding.",
      );
    }
    case 3: {
      const [a, b, c, d, e] = five(),
        left = a + c,
        right = b + d,
        finish = high([left, right]) + e;
      return ask(
        "At time zero two crews start A and B. One continues straight to C, the other to D. E needs both crews. A and B take " +
          a +
          " and " +
          b +
          " hours respectively and E takes " +
          e +
          ". Durations are in hours.",
        [
          ["Parallel paths", "How many hours until E finishes?", finish],
          [
            "Schedule slack",
            "How many hours could A start late without delaying E?",
            Math.max(0, right - left),
          ],
          [
            "Crew savings",
            "How many hours would running every task in sequence add?",
            low([left, right]),
          ],
          [
            "Shortening a branch",
            "If B takes half as long, rounded up to a whole hour, how much sooner can E finish?",
            finish - high([left, Math.ceil(b / 2) + d]) - e,
            "Recompute the second branch with " +
              Math.ceil(b / 2) +
              " hours for B.",
          ],
          [
            "Crew utilisation",
            "Counting each worker team as one crew, how many crew-hours are spent working, including E?",
            left + right + 2 * e,
            "Both teams work throughout E, so count E twice.",
          ],
        ],
        "The two branches take " +
          left +
          " and " +
          right +
          " hours. E can start after " +
          high([left, right]) +
          " hours and needs another " +
          e +
          ".",
        table(
          ["First", "Then", "Joint finish"],
          [
            ["A · " + a, "C · " + c, "E · " + e],
            ["B · " + b, "D · " + d, "same E"],
          ],
        ),
      );
    }
    case 4: {
      const start = r(6, 18),
        flows = five().map((v, i) => (i % 2 ? v : -v - 3)),
        cash = flows.map((_, i) => start + total(flows.slice(0, i + 1)));
      const delayed = flows.map((_, i) => cash[i] - (i === 1 ? flows[1] : 0));
      return ask(
        "An account opens with £" +
          start +
          "k. Apply the signed flows of " +
          flows.join(", ") +
          " thousand pounds in order. Ignore interest and allow overdrafts.",
        [
          [
            "Bridge facility",
            "What overdraft limit in £k covers every closing balance?",
            Math.max(0, -low(cash)),
          ],
          [
            "Liquidity buffer",
            "What minimum opening cash in £k would keep each closing balance at £5k or more?",
            Math.max(0, start + 5 - low(cash)),
            "Shift the lowest closing balance to £5k.",
          ],
          [
            "Delayed receipt",
            "Move Tuesday’s inflow to Wednesday’s close alongside that day’s payment. What overdraft in £k is needed?",
            Math.max(0, -low(delayed)),
            "Only Tuesday changes, to " + delayed[1] + ".",
          ],
          [
            "Drawdown",
            "What is the biggest drop in £k from any earlier balance, including opening cash, to a later close?",
            high(cash.map((v, i) => high([start, ...cash.slice(0, i)]) - v)),
            "Subtract each close from the highest balance reached before it.",
          ],
          [
            "Interest days",
            "How many days close below zero?",
            cash.filter((x) => x < 0).length,
          ],
        ],
        "Add each flow to the previous balance. The original closing balances in £k are " +
          cash.join(", ") +
          ".",
        table(
          ["Day", "Change (£k)"],
          flows.map((v, i) => [["Mon", "Tue", "Wed", "Thu", "Fri"][i], v]),
        ),
      );
    }
    case 5: {
      const t = five(),
        q = five(),
        w = five();
      const sums = pairs.map((s) =>
        [...s].map((c, i) => [t, q, w][i]["ABC".indexOf(c)]),
      );
      const scores = sums.map(total),
        times = sums.map(high);
      const idx = [0, 1, 2, 3, 4, 5].filter((i) => !pairs[i].startsWith("A"));
      return ask(
        "Allocate analysts A, B and C to three files, one distinct analyst per file. File 1 takes A " +
          t[0] +
          ", B " +
          t[1] +
          " or C " +
          t[2] +
          " hours. A needs " +
          q[0] +
          " hours for file 2. All files start together.",
        [
          [
            "Minimum labour",
            "What is the least total labour in hours?",
            low(scores),
          ],
          [
            "Bottleneck assignment",
            "How soon can all three files be finished, in hours?",
            low(times),
          ],
          [
            "Conflict check",
            "A cannot handle file 1. What is the least total labour in hours?",
            low(idx.map((i) => scores[i])),
          ],
          [
            "Fixed assignment",
            "C must handle file 3. How soon can all work finish, in hours?",
            low(times.filter((_, i) => pairs[i].endsWith("C"))),
          ],
          [
            "Staffing spread",
            "What is the difference in total hours between the slowest and fastest allocations by total labour?",
            high(scores) - low(scores),
          ],
        ],
        "Write analysts in file order. Each entry shows total hours / last finish. " +
          pairs.map((s, i) => s + " " + scores[i] + "/" + times[i]).join(", ") +
          ".",
        table(
          ["File", "A", "B", "C"],
          [t, q, w].map((row, i) => [i + 1, ...row.slice(0, 3)]),
        ),
      );
    }
    case 6: {
      const x = 2 + Math.floor(index / 25),
        y = 7 + (Math.floor(index / 5) % 5),
        a = r(1, x - 1),
        b = r(1, y - 1);
      const visits = Array.from({ length: 61 }, (_, i) => i);
      const X = visits.filter((i) => i % x === a),
        Y = visits.filter((i) => i % y === b),
        joint = X.filter((i) => Y.includes(i));
      return ask(
        "A sensor fires first at minute " +
          a +
          " then every " +
          x +
          " minutes. A second fires first at minute " +
          b +
          " then every " +
          y +
          ". Observe minutes 0 through 60 inclusive.",
        [
          [
            "Coincidences",
            "How many times do they fire together?",
            joint.length,
          ],
          [
            "Merged signals",
            "If simultaneous pulses count once, how many events are logged?",
            X.length + Y.length - joint.length,
          ],
          [
            "Unpaired pulses",
            "At how many minutes does exactly one sensor fire?",
            X.length + Y.length - 2 * joint.length,
          ],
          [
            "First arrival",
            "How many first-sensor pulses occur strictly before the second sensor’s first pulse?",
            X.filter((i) => i < b).length,
          ],
          [
            "Near misses",
            "How often does a second-sensor pulse follow a first-sensor pulse by exactly one minute?",
            Y.filter((i) => X.includes(i - 1)).length,
            "Check each second-sensor time minus one.",
          ],
        ],
        "The first sensor fires " +
          X.length +
          " times. The second fires at " +
          Y.join(", ") +
          ". Compare these with " +
          a +
          " plus multiples of " +
          x +
          ". Shared times are " +
          (joint.join(", ") || "absent") +
          ".",
      );
    }
    case 7: {
      const w = five(),
        limit = Math.floor(total(w) * 0.6) + 1;
      const groups = Array.from({ length: 31 }, (_, i) =>
        [0, 1, 2, 3, 4].filter((j) => ((i + 1) >> j) & 1),
      );
      const tally = (g: number[]) => total(g.map((i) => w[i]));
      const ok = groups.filter((g) => tally(g) >= limit);
      const withA = ok.filter((g) => g.includes(0));
      const small = ok.filter((g) => g.every((i) => tally(g) - w[i] < limit));
      return ask(
        "Five partners hold " +
          w.join(", ") +
          " votes respectively, in order A–E. Each casts all their votes together. A motion requires at least " +
          limit +
          " votes.",
        [
          [
            "Minimum coalition",
            "What is the fewest partners needed?",
            low(ok.map((g) => g.length)),
            "Take the largest blocks first.",
          ],
          [
            "Winning trios",
            "How many three-partner groups can pass it?",
            ok.filter((g) => g.length === 3).length,
          ],
          [
            "Casting influence",
            "How many winning groups would lose if A alone withdrew?",
            withA.filter((g) => tally(g) - w[0] < limit).length,
            "Count winning groups containing A with less than " +
              (limit + w[0]) +
              " votes.",
          ],
          [
            "Minimal majorities",
            "How many winning groups lose if any one member withdraws?",
            small.length,
            "These groups are " +
              small.map((g) => g.map((i) => "ABCDE"[i]).join("")).join(", ") +
              ".",
          ],
          [
            "Abstention",
            "With A abstaining, how many different sets of yes voters pass the motion?",
            ok.length - withA.length,
            "Remove all " + withA.length + " winning groups containing A.",
          ],
        ],
        "Sum each subset once. " +
          ok.length +
          " subsets reach the threshold. Winning counts for groups of one through five are " +
          [1, 2, 3, 4, 5]
            .map((n) => ok.filter((g) => g.length === n).length)
            .join(", ") +
          ".",
      );
    }
    case 8: {
      const a = 3 + Math.floor(index / 25),
        b = 3 + (Math.floor(index / 5) % 5);
      const x = r(1, a - 1),
        y = r(1, b - 1);
      function count(block: boolean, via: boolean, remove: boolean) {
        const dp = Array.from(
          { length: b + 1 },
          () => Array(a + 1).fill(0) as number[],
        );
        for (let j = 0; j <= b; j++)
          for (let i = 0; i <= a; i++) {
            dp[j][i] =
              !i && !j
                ? 1
                : block && i === x && j === y
                  ? 0
                  : (remove && i === x && j === y ? 0 : (dp[j][i - 1] ?? 0)) +
                    (dp[j - 1]?.[i] ?? 0);
          }
        return via ? dp[y][x] : dp[b][a];
      }
      const all = count(false, false, false),
        safe = count(true, false, false),
        west = count(false, false, true);
      return {
        ...ask(
          "Move from (0,0) to (" +
            a +
            "," +
            b +
            ") by unit steps east or north only. The checkpoint is (" +
            x +
            "," +
            y +
            ").",
          [
            ["Blocked crossing", "How many routes avoid the checkpoint?", safe],
            [
              "Required crossing",
              "How many routes visit the checkpoint?",
              all - safe,
            ],
            [
              "Approach direction",
              "How many routes reach the checkpoint from its west neighbour and then finish?",
              all - west,
            ],
            [
              "Closed link",
              "How many routes remain if only the link into the checkpoint from the west closes?",
              west,
            ],
            [
              "First stage paths",
              "How many distinct routes lead from the start to the checkpoint, ignoring everything beyond it?",
              count(false, true, false),
            ],
          ],
          "Write 1 at the start. At each junction add counts from the left and below. The checkpoint receives " +
            count(false, true, false) +
            " paths. The finish receives " +
            all +
            " normally, " +
            safe +
            " if the checkpoint is zeroed, or " +
            west +
            " if only its left input is removed.",
        ),
        lattice: [a, b, x, y] as [number, number, number, number],
      };
    }
    default: {
      const x = 5 + (index % 5),
        y = 2 + (Math.floor(index / 5) % 5);
      const goods = five().map((v) => v + x),
        defects = five().map((v) => v % y);
      const accepted = goods.map((v, i) => v - defects[i]);
      const due = total(goods) - r(3, 10);
      const best = low(goods.map((_, i) => defects[i] / goods[i]));
      const ids = goods
        .map((_, i) => i)
        .filter((i) => defects[i] / goods[i] === best);
      return ask(
        "A plant made batches of " +
          goods.join(", ") +
          " parts. Rejects cannot ship. An order needs " +
          due +
          " good parts.",
        [
          [
            "Yield shortfall",
            "How many more good parts must be obtained?",
            Math.max(0, due - total(accepted)),
          ],
          [
            "Pooling stock",
            "Pool all good parts into boxes of six. How many boxes can ship full?",
            Math.floor(total(accepted) / 6),
          ],
          [
            "Traceable boxes",
            "If a box of six must come from a single batch, how many full boxes can ship?",
            total(accepted.map((v) => Math.floor(v / 6))),
            "Round down separately for each batch.",
          ],
          [
            "Quality ranking",
            "Which batch number has the lowest rejection rate? Break ties by earliest batch.",
            ids[0] + 1,
            "Compare rejects divided by output for each batch.",
          ],
          [
            "Quarantine",
            "If the batch with most good parts is withheld, how many good parts remain?",
            total(accepted) - high(accepted),
          ],
        ],
        "Subtract rejected parts batch by batch to get " +
          accepted.join(", ") +
          ". Together these give " +
          total(accepted) +
          " good parts.",
        table(
          ["Batch", "Made", "Rejected"],
          goods.map((v, i) => [i + 1, v, defects[i]]),
        ),
      );
    }
  }
}
export function caseSheet(index: number) {
  return shuffle(
    Array.from({ length: 10 }, (_, i) => casePuzzle(i, index)),
    randomFor("case-order", index),
  );
}
