export const drills = {
  maths: {
    title: "Mental maths",
    limit: 10,
    tip: "Work out the exact value. Give fractions as decimals.",
    example: "⅜ of 160",
  },
  series: {
    title: "Number sequences",
    limit: 15,
    tip: "Find the next number. Look for gaps, alternating rules or two interleaved sequences.",
    example: "3, 6, 11, 18, ?",
  },
  market: {
    title: "Market judgement",
    limit: 6,
    tip: "Is the average payout higher or lower than the quote? Weight each outcome by its chance.",
    example: "70% × 50 + 30% × 10",
  },
} as const;

export type Mode = keyof typeof drills;
export const count = 12;
export type Question = {
  prompt: string;
  answer: number | "Higher" | "Lower";
  reason: string;
  terms?: number[];
  contract?: { chance: number; high: number; low: number; quote: number };
};
type Roll = (min: number, max: number) => number;
const fixed = (x: number) => Math.round(x * 100) / 100;

function maths(index: number, roll: Roll): Question {
  const a = roll(12, 89),
    b = roll(2, 12);
  switch (index) {
    case 0: {
      const plus = roll(13, 96),
        minus = roll(3, 22);
      return {
        prompt: `${a} + ${plus} − ${minus}`,
        answer: a + plus - minus,
        reason: `Add the first two to get ${a + plus}, then subtract ${minus}.`,
      };
    }
    case 1: {
      const multiplier = roll(4, 13);
      return {
        prompt: `${a} × ${multiplier}`,
        answer: a * multiplier,
        reason: `Split ${a} into ${a - (a % 10)} and ${a % 10}. The two products are ${(a - (a % 10)) * multiplier} and ${(a % 10) * multiplier}.`,
      };
    }
    case 2: {
      const divisor = roll(4, 11),
        value = roll(7, 32) + 0.5;
      return {
        prompt: `${value * divisor} ÷ ${divisor}`,
        answer: value,
        reason: `After ${Math.floor(value)} whole groups of ${divisor}, the remaining ${divisor / 2} is half a group.`,
      };
    }
    case 3: {
      const price = roll(6, 32) * 10,
        pct = roll(2, 7) * 5;
      return {
        prompt: `${pct}% of ${price}`,
        answer: (price * pct) / 100,
        reason: `5% is ${price / 20}. Multiply that by ${pct / 5} to get ${pct}%.`,
      };
    }
    case 4: {
      const n = 2 * roll(1, 3) + 1,
        unit = roll(4, 23);
      return {
        prompt: `${n}/8 of ${unit * 8}`,
        answer: n * unit,
        reason: `Divide by 8 to get ${unit}, then multiply by ${n}.`,
      };
    }
    case 5: {
      const x = roll(11, 79),
        y = roll(2, 9);
      return {
        prompt: `${x / 10} × ${y / 10}`,
        answer: (x * y) / 100,
        reason: `${x} × ${y} = ${x * y}. Divide by 100 for the two decimal places.`,
      };
    }
    case 6: {
      const n = 2 * roll(1, 5) + 1;
      return {
        prompt: `${n}/8 + ${b}/4`,
        answer: (n + 2 * b) / 8,
        reason: `${b}/4 is ${2 * b}/8. Convert the total of ${n + 2 * b} eighths to a decimal.`,
      };
    }
    case 7: {
      const price = roll(11, 28) * 20,
        pct = roll(2, 7) * 5;
      return {
        prompt: `${price} less ${pct}%`,
        answer: (price * (100 - pct)) / 100,
        reason: `${pct}% of ${price} is ${(price * pct) / 100}. Subtract it from the original value.`,
      };
    }
    case 8: {
      const denominator = roll(2, 9),
        value = roll(5, 28);
      return {
        prompt: `${(value * denominator) / 10} ÷ ${denominator / 10}`,
        answer: value,
        reason: `Scale both numbers by ten, then calculate ${value * denominator} ÷ ${denominator}.`,
      };
    }
    case 9: {
      const n = roll(18, 52),
        offset = roll(2, 8);
      return {
        prompt: `${n + offset} × ${n - offset}`,
        answer: n * n - offset * offset,
        reason: `Use the difference of two squares. ${n}² − ${offset}² = ${n * n} − ${offset * offset}.`,
      };
    }
    case 10: {
      const x = roll(2, 8),
        y = roll(4, 12);
      return {
        prompt: `(${x * y} ÷ ${x} + ${b})²`,
        answer: (y + b) ** 2,
        reason: `First divide to get ${y}. Add ${b}, then square ${y + b}.`,
      };
    }
    default: {
      const price = roll(3, 15) * 100,
        pct = roll(1, 5) * 10;
      return {
        prompt: `${price} up ${pct}%, then down ${pct}%`,
        answer: (price * (10000 - pct * pct)) / 10000,
        reason: `The rise takes you to ${(price * (100 + pct)) / 100}. Apply the fall to that higher value by multiplying by ${(100 - pct) / 100}.`,
      };
    }
  }
}

function series(index: number, roll: Roll): Question {
  const a = roll(2, 9),
    step = roll(2, 7),
    extra = roll(1, 4);
  const terms = [a];
  let rule: string;
  const next = (f: (last: number, i: number) => number) => {
    while (terms.length < 7)
      terms.push(f(terms[terms.length - 1], terms.length));
  };
  switch (index) {
    case 0:
      next((x) => x + step);
      rule = `Add ${step} each time.`;
      break;
    case 1: {
      const factor = roll(2, 3);
      next((x) => x * factor);
      rule = `Multiply each term by ${factor}.`;
      break;
    }
    case 2:
    case 7: {
      const inc = index === 2 ? 1 : roll(2, 5);
      next((x, i) => x + step + (i - 1) * inc);
      rule = `Each gap grows by ${inc}. Add ${step + 5 * inc} to ${terms[5]}.`;
      break;
    }
    case 3:
    case 8: {
      const delta = index === 3 ? step + extra : -Math.min(step - 1, extra);
      next((x, i) => x + (i % 2 ? step : delta));
      rule = `Alternate adding ${step} and ${delta < 0 ? "subtracting" : "adding"} ${Math.abs(delta)}. The second operation comes next.`;
      break;
    }
    case 4:
    case 9: {
      const second = roll(2, 9),
        add = index === 4 ? 0 : extra;
      terms.push(second);
      next((x, i) => x + terms[i - 2] + add);
      rule = `Sum the last two numbers${add ? " and add " + add : ""}. Use ${terms[4]} and ${terms[5]}.`;
      break;
    }
    case 5:
    case 10: {
      const change = index === 5 ? step : -Math.min(step, a - 1);
      next((x) => 2 * x + change);
      rule = `Double the previous value, then ${change > 0 ? "add" : "subtract"} ${Math.abs(change)}.`;
      break;
    }
    case 6: {
      const second = roll(35, 50),
        gap = step + extra;
      terms.push(second);
      next((_, i) => terms[i - 2] + (i % 2 ? gap : step));
      rule = `The odd positions add ${step} and the even positions add ${gap}. The next odd term follows ${terms[4]}.`;
      break;
    }
    default:
      next((x, i) => (i % 2 ? x * 2 : x + step));
      rule = `Alternate doubling and adding ${step}. Add ${step} to the last term.`;
  }
  const answer = terms.pop()!;
  return { prompt: terms.join(", ") + ", ?", terms, answer, reason: rule };
}

// Work in hundredths so the quote and the fair value can never tie from rounding.
function market(index: number, roll: Roll): Question {
  const chance = index < 4 ? roll(2, 8) * 10 : roll(2, 18) * 5;
  const low = index < 4 ? 0 : roll(1, 5) * 5;
  const high = low + roll(4, 16) * 5;
  const fair = chance * high + (100 - chance) * low;
  const gap =
    index < 4
      ? roll(2, 5) * 100
      : index < 8
        ? roll(2, 6) * 50
        : roll(1, 4) * 25;
  const quote = (fair + (roll(0, 1) && fair > gap ? -gap : gap)) / 100;
  const answer = fair > quote * 100 ? "Higher" : "Lower";
  return {
    prompt: `${chance}% for ${high}, otherwise ${low}. Quote ${quote}.`,
    answer,
    contract: { chance, high, low, quote },
    reason: `${chance}% × ${high} + ${100 - chance}% × ${low} = ${fixed((chance * high) / 100)} + ${fixed(((100 - chance) * low) / 100)} = ${fair / 100}. That is ${answer.toLowerCase()} than ${quote}.`,
  };
}

export function makeSet(mode: Mode, random = Math.random): Question[] {
  const roll: Roll = (min, max) => Math.floor(random() * (max - min + 1)) + min;
  const make = { maths, series, market }[mode];
  const used = new Set<string>();
  return Array.from({ length: count }, (_, i) => {
    let q = make(i, roll);
    for (let tries = 0; tries < 12 && used.has(q.prompt); tries++)
      q = make(i, roll);
    used.add(q.prompt);
    return q;
  });
}

export function points(correct: boolean, elapsed: number, limit: number) {
  if (!correct || elapsed >= limit) return 0;
  return 60 + Math.round(40 * (1 - Math.max(0, elapsed) / limit));
}
