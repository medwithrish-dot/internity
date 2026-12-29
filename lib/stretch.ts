import type { Career } from "./careerPaths.ts";
import type { Calculation, Random } from "./mockItemsCore.ts";
import { challenge } from "./challenge.ts";

// Original extension tasks. Each model states its own assumptions.
export function stretch(
  { id, role }: Pick<Career, "id" | "role">,
  r: Random,
): Calculation[] {
  const k = r(3, 9),
    v = r(51, 150);
  const focus = challenge(id, v);
  if (role === "engineering" && focus) {
    const power: Calculation = [
      "Maximum transfer",
      `A source of ${6 * k} V has internal resistance 2 Ω. A variable load R is in series. A lead adds 1 Ω. Two different load settings dissipate the same power in R. One is 1.5 Ω. To four decimal places, how many watts would the load dissipate if set to the arithmetic mean of those two resistances?`,
      (36 * k * k * 3.75) / 6.75 ** 2,
      `The load power is V²R/(3+R)². Equating the two expressions and cancelling the difference gives R₁R₂ = 9. So R₂ = 6 Ω. The mean is 3.75 Ω and current is ${6 * k}/6.75 A. Square the current and multiply by 3.75`,
    ];
    const mass: Calculation = [
      "Moving boundary",
      `An upright cylindrical vessel of cross-section ${k * 4} cm² holds water. A vertical, uniform floating block of area ${k} cm² and height 24 cm has density 0.75 times that of water. It is pushed down slowly until its top is level with the new water surface. Take water density as 1,000 kg/m³ and g as 10 m/s². Ignore losses. How much work does the pushing force do in millijoules?`,
      1.35 * k,
      `Initially 18 cm is submerged by flotation. The additional displaced volume raises the water by 6 × ${k} ÷ ${4 * k} = 1.5 cm, so the block travels only 4.5 cm. The extra buoyancy rises linearly from zero to 1,000 × 10 × ${k * 6} × 10⁻⁶ N. Use half the final force times 0.045 m, then multiply joules by 1,000`,
    ];
    const reliability: Calculation = [
      "Diagnosing a common failure",
      `A shared supply fails on ${k}% of trials, forcing both monitors offline. Otherwise each monitor independently fails with probability 1/5. You observe at least one offline monitor. What is the probability, in percent, that both are offline? Round to four decimal places.`,
      (100 * (k + (100 - k) * 0.04)) / (k + (100 - k) * 0.36),
      `With supply working, both fail with probability 0.04 and at least one fails with probability 1 − 0.8² = 0.36. Supply failure guarantees both events. Compute 100 × [${k} + ${100 - k} × 0.04] ÷ [${k} + ${100 - k} × 0.36]`,
    ];
    const thermal: Calculation = [
      "Thermal losses",
      `A well-mixed vessel starts at room temperature. With a constant heater, its temperature rises ${4 * k} °C in the first minute and another ${2 * k} °C in the second. Each minute it retains a constant fraction of its initial excess temperature plus a term proportional to heater power. Power doubles for minute three, then returns to normal for minute four. How far below the original steady-state temperature is it at the end of minute four? Give a negative answer if above, in °C.`,
      -1.5 * k,
      `Successive increments halve, so each step retains half the previous excess. The normal equilibrium satisfies T = T/2 + ${4 * k}, giving ${8 * k}. After two minutes the excess is ${6 * k}. Minute three gives ${3 * k} + ${8 * k} and minute four gives ${5.5 * k} + ${4 * k}. Subtract from ${8 * k}`,
    ];
    const orbit: Calculation = [
      "Speed against resistance",
      `A model vehicle has resistive force A + Bv². At speed u the two terms are equal. Power at the wheels is ${2 * k} kW at u. Motor efficiency changes from 80% at u to 60% at 2u. On the same flat journey at steady speed, how many times as much input energy is needed at 2u? Round to four decimals.`,
      10 / 3,
      "At u the force is 2A. At 2u it is 5A. Work over equal distance scales with force, so the input energy ratio is (5/2) × (0.8/0.6). The power figure cancels",
    ];
    const digital = [
      "systems",
      "nuclear",
      "electronics",
      "robotics",
      "electrical",
    ].includes(id);
    const process = [
      "chemical",
      "environmental",
      "materials",
      "energy",
      "manufacturing",
    ].includes(id);
    if (id === "mechanical") {
      const drive: Calculation = [
        "Drum acceleration",
        `A motor supplies ${v} N·m at 1,800 rpm. A gearbox reduces speed to 450 rpm at 85% efficiency. A coupling then loses 10% of transmitted power. The output drives a drum of radius 0.2 m lifting a ${v} kg mass from rest. The same motor torque and transmission ratios apply throughout acceleration. The drum has moment of inertia ${((v * (k - 2)) / 100).toFixed(2)} kg·m². Ignore all other inertia, take g = 10 m/s² and assume no slip. What is the initial upward acceleration in m/s²? Round to four decimal places where needed.`,
        21.2 / (k + 2),
        `Output torque is ${v} × 4 × 0.85 × 0.9 = 3.06m, where m is the mass. Subtract gravity’s torque 0.2mg = 2m. The total inertia about the axle is I + mr² = ${(k + 2) / 100}m, including the moving load. Angular acceleration is 1.06/${(k + 2) / 100}. Multiply by 0.2 for linear acceleration`,
      ];
      return [focus, mass, drive, orbit, thermal, reliability, power];
    }
    return [
      focus,
      reliability,
      thermal,
      ...(digital ? [power] : process ? [mass] : [mass, orbit]),
    ];
  }
  if (role === "law" && focus)
    return [
      focus,
      [
        "Conditional voting",
        `A fictional board has four independent directors and three sponsor directors. Each director votes yes or no. Approval needs at least four yes votes, including at least two independents. Exactly one sponsor director has already voted yes and the other two have not voted yet. How many different sets of yes voters can still secure approval?`,
        38,
        `Fix the known yes vote. If neither remaining sponsor agrees, at least three independents must agree (5 subsets). With one extra sponsor there are 2 × 11 subsets. With both, 11 subsets still meet the independence rule. Add 5 + 22 + 11`,
      ],
      [
        "Overlapping claims",
        `Of ${100 * k} files, 60% have a signed draft, 55% have a fee note and 50% have a review. Exactly 10% have none. What is the smallest possible number with all three if exactly ${25 * k} files have only one item?`,
        10 * k,
        `There are ${90 * k} non-empty files and ${165 * k} entries. After assigning ${25 * k} singles and two entries to each of the remaining ${65 * k} files, ${10 * k} entries force triples. A feasible split per hundred files is 25 draft-only, 15 draft and fee, 10 draft and review, 30 fee and review, 10 triples, 10 empty. Multiply 10 by ${k}`,
      ],
    ];
  const tech = [
    "software",
    "cloud",
    "data",
    "product",
    "ai",
    "security",
  ].includes(role);
  const conditional: Calculation = [
    "Conditional inference",
    `A batch comes from team A with probability 1/3, otherwise B. A has ${k} defective items out of 20, B has 2 out of 20. Two items drawn without replacement are both defective. In percent, how likely is team A? Round to four decimal places.`,
    (100 * k * (k - 1)) / (k * (k - 1) + 4),
    `The likelihoods have a common denominator 20 × 19. Multiply each numerator by its prior weight. The odds are ${k} × ${k - 1} to 2 × 2 × 1. Convert to a percentage`,
  ];
  if (tech)
    return [
      conditional,
      [
        "Capacity under retries",
        `A service permits ${k * 100} attempts per second. Each attempt fails independently 20% of the time. Each new request gets at most two retries. In the long-run mean, how many whole new requests per second fit? Round down.`,
        Math.floor((k * 100) / 1.24),
        `Each request needs one attempt, plus a second with probability 0.2 and a third with probability 0.04. Divide ${k * 100} by 1.24 and round down`,
      ],
      [
        "Constrained scheduling",
        `A pipeline runs six distinct jobs once each in serial. A precedes B and C, both precede D, and E precedes F. E and F cannot be adjacent. How many valid schedules exist?`,
        20,
        "Choose two positions for E and F from six. Five of the 15 pairs are adjacent. E must come first. The other positions admit A B C D or A C B D. Multiply 10 by 2",
      ],
    ];
  return [
    [
      "Cash flow timing",
      `A fund opens at £${k * 10}m. It rises 20%, receives £${k * 4}m, then falls 25%. What percentage gain on the remaining assets would bring the closing balance to the amount required for a zero time-weighted return across all three periods? Give four decimals.`,
      100 / 9,
      "Chain investment returns while excluding external flows. Solve 1.2 × 0.75 × (1 + r) = 1. The last period needs 1/0.9 − 1, expressed as a percentage",
    ],
    conditional,
    [
      "Break-even dilution",
      `A buyer earns £${k * 10}m on ${k * 5}m shares and buys a business earning £${k * 3}m. Recurring synergies are £${k}m before 25% tax. Half the price is funded by issuing shares at £20, half by debt at 8% with full interest deductibility. Both earnings figures are after tax. Ignoring other effects, what maximum price in £m keeps earnings per share unchanged?`,
      (3.75 * k) / 0.08,
      `Existing EPS is £2. Incremental earnings before financing equal £${k * 3.75}m. Price P creates P/40 million shares requiring 0.05P earnings and costs 0.03P after-tax interest. Solve 0.08P = ${k * 3.75}`,
    ],
  ];
}
