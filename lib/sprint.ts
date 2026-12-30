// Equation verification. All incorrect alternatives remain in range.
export function sprint(
  next: (bound: number) => number,
  wrong: number,
  round: number,
) {
  const x = 6 + next(20),
    y = 6 + next(20),
    a = 25 + next(126),
    b = 8 + next(Math.min(92, 193 - a)),
    n = 50 + next(576);
  const root = Math.round(Math.sqrt(n) * 10) / 10;
  const carry = (a % 10) + (b % 10) >= 10;
  const rows = [
    ["Addition", a + " + " + b, a + b, 200, carry ? 0.48 : 0.22],
    ["Subtraction", a + b + " − " + b, a, 200, carry ? 0.58 : 0.36],
    ["Multiplication", x + " × " + y, x * y, 625, Math.min(1, (x + y) / 36)],
    ["Division", x * y + " ÷ " + y, x, 25, Math.min(1, (x + y) / 36)],
    ["Squares", x + "²", x * x, 625, x / 30],
    ["Square roots", "√" + n, root, 25, 1],
  ] as const;
  const [tag, expression, value, max, difficulty] = rows[(round + next(6)) % 6];
  const approx = tag === "Square roots";
  const delta = (approx ? [0.1, 0.2, 0.3] : [1, 2, 3, 5])[next(approx ? 3 : 4)];
  const shown = wrong
    ? value + (value + delta > max || next(2) ? -delta : delta)
    : value;
  const format = (v: number) => (approx ? v.toFixed(1) : String(v));
  const equation = expression + (approx ? " ≈ " : " = ");
  return {
    label: equation + format(shown),
    condition: tag,
    difficulty,
    answer: wrong,
    why:
      equation +
      format(value) +
      (approx ? " to the nearest tenth." : ".") +
      (wrong
        ? " The displayed answer was " + format(shown) + "."
        : " The equation is correct."),
  };
}

export function sprintPoints(ms: number, difficulty: number) {
  if (ms < 100 || ms >= 3500) return 0;
  if (ms <= 220) return 100;
  const target = 350 + 750 * difficulty;
  const speed = Math.min(1, (3500 - ms) / (3500 - target));
  return Math.round(10 + 90 * speed * (0.72 + 0.28 * difficulty));
}
