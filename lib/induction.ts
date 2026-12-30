import { calc, shuffle, randomFor, type Calculation } from "./mockItemsCore.ts";

// The 12 parameter sets vary which constraints bind and the size of the search.
export function induction(topic: number, index: number) {
  const r = randomFor("reasoning-" + topic, index + 1);
  const n = index + 4;
  let task: Calculation, table: string[][] | undefined;
  switch (topic) {
    case 0: {
      const days = n + 5,
        capacity = 2 * days - 3,
        possible = Math.ceil(days / 2);
      task = [
        "Constrained rota",
        `A lab must complete ${capacity} inspections in ${days} days. Its own team can do one daily. A contractor can do two on a booked day but cannot work on consecutive days. What is the fewest contractor days needed?`,
        Math.ceil((days - 3) / 2),
        `The team covers ${days} inspections. The remaining ${days - 3} need two slots per booking. Round up and use alternating days, which allow up to ${possible} bookings. Required days`,
      ];
      break;
    }
    case 1: {
      const first = n + 3,
        final = first + 3 * n;
      task = [
        "Reverse a recurrence",
        `A records queue starts with ${first} files. Each evening a machine creates two new files for every existing file, then staff archive a fixed number. After two evenings there are ${final + ((4 - ((3 * n) % 4)) % 4)} files. How many are archived each evening?`,
        (9 * first - final - ((4 - ((3 * n) % 4)) % 4)) / 4,
        `With a fixed removal of k, the first evening leaves 3 × ${first} − k. The next leaves 9 × ${first} − 4k. Subtract the final count from ${9 * first} and divide by four`,
      ];
      break;
    }
    case 2: {
      const a = n + 6,
        b = n + 1,
        all = 3 * n + 15;
      table = [
        ["Intake", "Total", "Escalated"],
        ["Branch", String(all), String(a)],
        ["Remote", String(2 * all), String(b)],
      ];
      task = [
        "Stratified audit",
        `An auditor flips a fair coin to choose one of two intakes, then samples uniformly within it. The selected file was escalated. What is the probability it came from the branch, as a percentage to two decimals? The two intakes contain ${3 * all} files in total.`,
        Number(((200 * a) / (2 * a + b)).toFixed(2)),
        `A branch file is twice as likely to be sampled. Weight the escalated counts accordingly. 100 × ${2 * a} ÷ ${2 * a + b}, rounded to two decimals`,
      ];
      break;
    }
    case 3: {
      const base = n * 125,
        cost = 4 * n;
      task = [
        "Delayed salvage",
        `A workshop pays £${cost} now for a part. It can recover £${base} in two years only if the part passes two successive inspections. Each inspection has an 80% chance of passing given it is reached. Use a 10% annual discount rate. What is the expected net value today, to the nearest pound?`,
        Math.round((base * 0.64) / 1.21 - cost),
        `Both checks must pass. Discount the conditional proceeds for two years and leave the immediate cost unchanged. Round (${base} × 0.8² ÷ 1.1²) − ${cost}`,
      ];
      break;
    }
    case 4: {
      const jobs = n * 3 + 2;
      const ways = [1, 1, 1];
      for (let i = 3; i <= n; i++) ways.push(ways[i - 1] + ways[i - 3]);
      task = [
        "Counting by last step",
        `A controller must advance exactly ${n} positions. Each command moves one or three positions forward. It can store ${jobs} commands and must stop on arrival. How many different command sequences work?`,
        ways[n],
        `Memory is ample. A valid sequence ends with either a one-step or a three-step move. Add the counts three and one positions back. Starting at position zero, counts run ${ways.slice(0, -1).join(", ")}. The next is ${ways[n - 1]} + ${ways[n - 3]}`,
      ];
      break;
    }
    case 5: {
      const x = 3 * n + 1,
        y = 2 * n + 3,
        z = n + 2;
      table = [
        ["Sensor", "Events"],
        ["Heat", String(x)],
        ["Smoke", String(y)],
        ["Both", String(z)],
      ];
      task = [
        "Exclusive signals",
        `Across ${8 * n} events, both sensors can trigger on the same event. The Heat and Smoke totals include these overlaps. Three events that triggered neither were reclassified as heat only. After correction, how many triggered exactly one sensor?`,
        x + y - 2 * z + 3,
        `Remove the overlap from each total and add the three corrected events. ${x} + ${y} − 2 × ${z} + 3`,
      ];
      break;
    }
    case 6: {
      const low = 10 * n,
        high = low + 10,
        order = 2 * n + 3;
      task = [
        "Guaranteed cover",
        `A warehouse holds ${order} sealed trays. Every tray contains either ${low} or ${high} clips. At least ${n} trays have the larger count. Clips can be pooled. How many complete packs of 24 can the warehouse guarantee?`,
        Math.floor((low * order + n * 10) / 24),
        `Take the least possible stock. Count all trays at the lower quantity and add ten for each guaranteed large tray. Round down (${order} × ${low} + ${10 * n}) ÷ 24`,
      ];
      break;
    }
    case 7: {
      const start = n * 16,
        repair = n + 3;
      task = [
        "Repeated recovery",
        `A calibration starts with an error of ${start} units. Each pass halves the current error, then adds a bias of ${repair} units. How many units above the long-run stable error is the result after three passes?`,
        (start - 2 * repair) / 8,
        `At equilibrium the bias replaces the lost half, so the stable error is ${2 * repair}. The gap halves on each pass. (${start} − ${2 * repair}) ÷ 8`,
      ];
      break;
    }
    case 8: {
      const qty = 12 * n,
        pass = 8 * n;
      task = [
        "Blind retest",
        `Exactly ${pass} of ${qty} identical-looking tiles meet a standard. Two are sampled uniformly without replacement. Given that at least one passes, what is the chance both pass, as a percentage to two decimals?`,
        Number(
          (
            (100 * pass * (pass - 1)) /
            (qty * (qty - 1) - 4 * n * (4 * n - 1))
          ).toFixed(2),
        ),
        `Count ordered pairs. Exclude pairs of failures, then divide pairs of passes by the eligible count. 100 × ${pass} × ${pass - 1} ÷ (${qty} × ${qty - 1} − ${4 * n} × ${4 * n - 1}), rounded to two decimals`,
      ];
      break;
    }
    default: {
      const capacity = 7 * n + 5;
      const totals = Array.from(
        { length: Math.floor(capacity / 7) + 1 },
        (_, i) => i * 11 + Math.floor((capacity - 7 * i) / 5) * 8,
      );
      const best = Math.max(...totals),
        long = totals.indexOf(best),
        short = Math.floor((capacity - 7 * long) / 5);
      task = [
        "Discrete production",
        `A cutter has ${capacity} minutes. Each short run takes five minutes and yields eight pieces. Each long run takes seven minutes and yields eleven. Runs cannot overlap or be split. What is the maximum number of pieces?`,
        best,
        `For each possible long-run count fill the spare time with short runs. Five long runs take as long as seven short runs and yield one fewer piece, so only test zero to four long runs. The best mix gives ${long} × 11 + ${short} × 8`,
      ];
    }
  }
  const q = calc(r, task, table),
    choices = shuffle(q.choices, r);
  return { ...q, choices, answer: choices.indexOf(q.choices[q.answer]) };
}
export function inductionSheet(index: number) {
  return shuffle(
    Array.from({ length: 10 }, (_, i) => induction(i, index)),
    randomFor("induction", index + 1),
  );
}
