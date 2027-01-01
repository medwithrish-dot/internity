import {
  calc,
  shuffle,
  type Random,
  type Calculation,
  type MockQuestion,
} from "./mockItemsCore.ts";
import { rotation } from "./questionRotation.ts";

// These exercises use invented numbers. Keep the transferable tasks separate
// from discipline marks, even when the selected role changes their frequency.
export function reasoningBank(
  k: number,
): Record<"data" | "logic" | "probability", Calculation[]> {
  const n = k + 4,
    t = (k % 6) + 2,
    p = ((k % 8) + 1) * 10;
  return {
    data: [
      [
        "Weighted turnaround",
        "What was the mean handling time in minutes across all completed cases?",
        (3 * n + t) / 4,
        "Weight the two times by completed cases. Divide the total minutes by all cases. (" +
          3 * k +
          " × " +
          n +
          " + " +
          k +
          " × " +
          t +
          ") ÷ " +
          4 * k,
        [(n + t) / 2, n, t],
        [
          ["Team", "Cases", "Mean minutes"],
          ["East", String(3 * k), String(n)],
          ["West", String(k), String(t)],
        ],
      ],
      [
        "Output per hour",
        "Which percentage increase in orders per staff hour did the second shift achieve?",
        5 * k,
        "The first shift handles 20 per hour. The second handles " +
          (20 + k) +
          ". Divide the increase by 20 before multiplying by 100. 100 × " +
          k +
          " ÷ 20",
        [k, 100 + 5 * k, 4 * k],
        [
          ["Shift", "Orders", "Staff hours"],
          ["First", "160", "8"],
          ["Second", String((20 + k) * 6), "6"],
        ],
      ],
      [
        "Budget reconciliation",
        `A team has £${50 * n} left after spending 60% of its budget. An extra £${5 * n} is then approved. What is the revised total budget in pounds?`,
        130 * n,
        `The balance was 40% of the original allocation. Restore the full amount before adding the increase. ${50 * n} ÷ 0.4 + ${5 * n}`,
        [125 * n, 55 * n, 120 * n],
      ],
      [
        "Double counting",
        `Of ${8 * n} visitors, ${5 * n} used the map and ${4 * n} asked for directions. Exactly ${t} did neither. How many did both?`,
        n + t,
        `The number who did either is ${8 * n - t}. Subtract this from the two counts added together. ${9 * n} − ${8 * n - t}`,
        [n, n - t, 2 * n + t],
      ],
      [
        "Revised deadline",
        `A review takes ${4 * n} hours with 6 equally productive staff. They work together for ${n} hours, then 3 more join. How many hours does the whole review take?`,
        3 * n,
        `After the first stage, ${18 * n} staff hours remain. Divide by nine and add the time already spent. ${n} + ${18 * n} ÷ 9`,
        [2 * n, 4 * n, (8 * n) / 3],
      ],
      [
        "Discount reversal",
        `An invoice after a 20% discount and a fixed £${t} handling fee totals £${8 * n + t}. The fee is added last. What was the price in pounds before both adjustments?`,
        10 * n,
        `Remove the fee, then divide the discounted amount by 0.8. (${8 * n + t} − ${t}) ÷ 0.8`,
        [9.6 * n, 10 * n + t, 8 * n],
      ],
    ],
    logic: [
      [
        "Linked queues",
        "A desk serves one person at a time in arrival order. Nobody leaves except as described. At opening, " +
          (n + t) +
          " people are ahead of you and " +
          2 * n +
          " are behind. While you wait, " +
          t +
          " people ahead leave and " +
          3 * t +
          " join the back. How many people remain in the queue just before you are served, including you?",
        2 * n + 3 * t + 1,
        "Everyone ahead of you has gone by then. Count the original queue behind you, the arrivals and yourself. " +
          2 * n +
          " + " +
          3 * t +
          " + 1",
        [2 * n + 3 * t, 2 * n + 2 * t + 1, 3 * n + 3 * t + 1],
      ],
      [
        "Competing schedules",
        `Two displays refresh every ${2 * n} and ${3 * n} seconds. They refresh together now. How many seconds until the next simultaneous refresh strictly after ${6 * n + t} seconds from now?`,
        12 * n,
        `Shared refreshes occur at multiples of ${6 * n}. The first is too early. Count from now. 2 × ${6 * n}`,
        [6 * n, 6 * n - t, 18 * n],
      ],
      [
        "Worst-case draw",
        `A bag contains ${n} counters of each of four colours. Drawing blind without replacement, how many draws guarantee ${t} counters of one colour?`,
        4 * (t - 1) + 1,
        `You could draw ${t - 1} of each colour before completing a set. One more draw forces it. 4 × ${t - 1} + 1`,
        [4 * t, 4 * (t - 1), t],
      ],
      [
        "Hidden weights",
        `Two sealed boxes together weigh ${4 * n} kg. The heavier weighs ${2 * t} kg more than the lighter. What is the lighter box’s mass in kg?`,
        2 * n - t,
        `Remove the excess, then halve what remains. (${4 * n} − ${2 * t}) ÷ 2`,
        [2 * n, 2 * n + t, 2 * n - 2 * t],
      ],
      [
        "One weighing",
        `Of ${n} trays, one holds 11 g discs and the rest hold 10 g discs. Take one disc from tray 1, two from tray 2 and so on. The sample weighs ${5 * n * (n + 1) + t} g. Which tray holds the heavier discs?`,
        t,
        `The sample contains ${(n * (n + 1)) / 2} discs. Each heavier disc adds one gram, so the excess reveals the tray number. ${5 * n * (n + 1) + t} − ${5 * n * (n + 1)}`,
        [t - 1, t + 1, 1],
      ],
      [
        "Restricted order",
        `A run of ${n} tests contains two named checks. The first named check must precede the second, with at least one test between them. How many pairs of positions are possible for those checks?`,
        ((n - 1) * (n - 2)) / 2,
        `Each pair of distinct positions has a single valid order before the spacing rule. Remove the ${n - 1} adjacent pairs. ${n} × ${n - 1} ÷ 2 − ${n - 1}`,
        [(n * (n - 1)) / 2, (n - 1) * (n - 2), n - 2],
      ],
    ],
    probability: [
      [
        "Probability · At least one",
        `Each of two independent bookings has a ${p}% cancellation chance. What is the percentage chance that at least one is cancelled?`,
        100 - (100 - p) ** 2 / 100,
        `Both must survive for no cancellations. Subtract their joint probability from one. 100 − ${100 - p}² ÷ 100`,
        [p, (p * p) / 100, (100 - p) ** 2 / 100],
      ],
      [
        "Probability · Exclusive outcomes",
        `Two independent sensors each fire with probability ${p}%. What is the percentage chance that exactly one fires?`,
        (2 * p * (100 - p)) / 100,
        `Either sensor can be the one to fire. Add the two disjoint cases. 2 × ${p} × ${100 - p} ÷ 100`,
        [(p * (100 - p)) / 100, (p * p) / 100, 100 - (100 - p) ** 2 / 100],
      ],
      [
        "Probability · Conditional sample",
        "A late order is chosen uniformly from all late orders. What is the percentage chance that it was sent by rail?",
        (100 * k) / (k + 8),
        `Only late orders qualify. Rail accounts for ${k} of ${k + 8} such orders. 100 × ${k} ÷ ${k + 8}`,
        [k, (100 * k) / (100 + k), (100 * 8) / (k + 8)],
        [
          ["Mode", "On time", "Late"],
          ["Rail", "100", String(k)],
          ["Road", "92", "8"],
        ],
      ],
      [
        "Probability · Second draw",
        `There are ${n} white and ${t} black counters in a bag. Two are drawn uniformly without replacement. Given that the first was black, what is the percentage chance the second is white?`,
        (100 * n) / (n + t - 1),
        `All white counters remain while the total falls by one. 100 × ${n} ÷ ${n + t - 1}`,
        [
          (100 * n) / (n + t),
          (100 * (n - 1)) / (n + t - 1),
          (100 * t) / (n + t),
        ],
      ],
      [
        "Probability · Shared exposure",
        `A single disruption cancels all ${n} deliveries with probability ${p}%. Otherwise all succeed. At £5 per cancellation, what is the expected total cost in pounds?`,
        (n * p) / 20,
        `A single event drives every loss. Weight the full loss by its probability. ${n} × 5 × ${p} ÷ 100`,
        [5 * n, p / 20, 5 * n * (1 - p / 100)],
      ],
      [
        "Probability · Stop or retry",
        `You can take ${n} points or draw once for a ${p}% chance of ${3 * n} points and otherwise zero. A free preview reveals the draw before you choose. How many expected points does the preview add over the better choice without it?`,
        (n * (100 - p) + 3 * n * p) / 100 - Math.max(n, (3 * n * p) / 100),
        `Without information choose the larger of ${n} and ${(3 * n * p) / 100}. With information take the larger award on a win and the guaranteed amount otherwise. ${(n * (100 - p) + 3 * n * p) / 100} − ${Math.max(n, (3 * n * p) / 100)}`,
        [n, (3 * n * p) / 100, (n * (100 + 2 * p)) / 100],
      ],
      [
        "Probability · Paired ranks",
        `Two equally skilled players independently draw uniform integers from 1 to ${n} inclusive. What is the percentage chance the first draws a strictly higher number?`,
        (50 * (n - 1)) / n,
        `The chance of matching is 1/${n}. Split the remaining probability equally between the two players. 50 × ${n - 1} ÷ ${n}`,
        [50, 100 / n, (100 * (n - 1)) / n],
      ],
      [
        "Probability · Adjacent matches",
        `A shuffled line has ${n} green and ${n} purple tokens. Count every neighbouring pair of different colours, allowing overlaps. What is the expected count?`,
        n,
        `Each of the ${2 * n - 1} gaps changes colour with probability ${n}/${2 * n - 1}. Add the probabilities without assuming independence. ${2 * n - 1} × ${n} ÷ ${2 * n - 1}`,
        [n - 0.5, n / 2, 2 * n - 1],
      ],
      [
        "Probability · Repeated attempts",
        `A task succeeds with probability ${p}% on each independent try. Work stops at the first success or after three attempts. What is the expected number of attempts?`,
        1 + (100 - p) / 100 + ((100 - p) / 100) ** 2,
        `Count each attempt by the probability of reaching it. Sum 1 + ${(100 - p) / 100} + (${(100 - p) / 100})²`,
        [100 / p, 1 + (100 - p) / 100, 3],
      ],
      [
        "Probability · Hidden source",
        `Pick one of two machines with equal probability. One rejects ${t}% of parts and the other rejects ${n}%. A single part is rejected. What is the percentage chance it came from the first machine?`,
        (100 * t) / (n + t),
        `The two machines start equally likely. Among rejects the relative weights are ${t} and ${n}. 100 × ${t} ÷ ${t + n}`,
        [t, 50, (100 * n) / (n + t)],
      ],
      [
        "Probability · Two distinct hits",
        `From ${n} entries exactly two win. Every pair is equally likely. If you hold ${t} distinct entries, what is the percentage chance you win both prizes?`,
        (100 * t * (t - 1)) / (n * (n - 1)),
        `After the first winning entry the pool shrinks. Multiply the two shares. 100 × ${t} ÷ ${n} × ${t - 1} ÷ ${n - 1}`,
        [(100 * t) / n, 100 * (t / n) ** 2, (100 * (t - 1)) / n],
      ],
      [
        "Probability · Expected pairs",
        `Each of ${n} people independently picks one of ${t} tables uniformly. What is the expected number of unordered pairs sharing a table?`,
        (n * (n - 1)) / (2 * t),
        `There are ${(n * (n - 1)) / 2} pairs. Each pair shares a table with probability 1/${t}. ${(n * (n - 1)) / 2} ÷ ${t}`,
        [n / t, (n * (n - 1)) / t, (n * (n - 1)) / (2 * t * t)],
      ],
    ],
  };
}
export function reasoningDraw(
  role: string,
  r: Random,
  history: readonly string[],
  short = false,
) {
  const weighted = ["quant", "markets", "risk", "insurance"].includes(role);
  const { order } = rotation(history);
  const used = new Set<string>();
  const start = r(4, 23);
  const banks = Array.from({ length: history.length ? 4 : 1 }, (_, i) =>
    reasoningBank(4 + ((start - 4 + i * 9) % 20)),
  );
  function pick(kind: keyof ReturnType<typeof reasoningBank>, count: number) {
    if (!count) return [];
    const variants = banks.flatMap((bank) =>
      bank[kind].map((item) => calc(r, item)),
    );
    const selected: MockQuestion[] = [];
    for (const q of order(shuffle(variants, r))) {
      if (used.has(q.skill)) continue;
      used.add(q.skill);
      const choices = shuffle(q.choices, r);
      selected.push({
        ...q,
        technical: false,
        choices,
        answer: choices.indexOf(q.choices[q.answer]),
      });
      if (selected.length === count) break;
    }
    return selected;
  }
  const odds = pick(
    "probability",
    short ? (weighted ? 2 : 0) : weighted ? 4 : 1,
  );
  const logic = pick("logic", short ? 1 : weighted ? 1 : 2);
  const data = pick("data", short ? 0 : weighted ? 1 : 3);
  return [...data, ...logic, ...odds].sort(
    (a, b) => a.prompt.length - b.prompt.length,
  );
}
