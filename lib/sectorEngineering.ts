import { calc, type Random, type Calculation } from "./mockItemsCore.ts";

// Fictional classroom models. Every assumption and unit needed is in the brief.
export function engineeringPractice(r: Random, client: string) {
  const a = r(16, 32),
    b = r(4, 9),
    n = r(3, 7),
    pct = r(65, 90),
    t = 10 * r(11, 19);
  const items: Calculation[] = [
    [
      "Loaded drive",
      `A motor draws ${a} kW. Motor efficiency is ${pct}% and the gearbox passes on 90% of its input. Find delivered kW.`,
      a * pct * 0.009,
      `Power is reduced at both stages. ${a} × ${pct}/100 × 0.90`,
    ],
    [
      "Pulley ratios",
      `A ${b} cm driver turns at ${t * 10} rpm. Its belt turns a ${a} cm wheel with 4% speed loss. Find output rpm.`,
      ((t * 10 * b) / a) * 0.96,
      `Equal belt speeds give the inverse diameter ratio. Include the loss with ${t * 10} × ${b}/${a} × 0.96`,
    ],
    [
      "Moment balance",
      `A horizontal beam has downward forces of ${a} N at ${b} cm left of the pivot and ${n} N at 4 cm to its right. Find the extra downward force in N at 8 cm to the right for balance.`,
      (a * b - n * 4) / 8,
      `Subtract existing opposing moment and divide by arm length. (${a} × ${b} − ${n} × 4)/8`,
    ],
    [
      "Thermal expansion",
      `A ${b} metre bar lengthens by 12 micrometres per metre per degree. It warms ${a} degrees. Find the extra length in millimetres.`,
      (12 * a * b) / 1000,
      `Apply the rate to every metre and convert micrometres to mm. 12 × ${b} × ${a}/1000`,
    ],
    [
      "Earthworks",
      `Cross sections ${b} metres apart have areas of ${a} and ${a + n} square metres. Assume linear change. Loose spoil occupies 15% more volume. Find loose cubic metres.`,
      (2 * a + n) * b * 0.575,
      `Use the average section then allow for swelling. (${a} + ${a + n})/2 × ${b} × 1.15`,
    ],
    [
      "Weighted haul",
      `A model assigns ${a} loads a one-way route of ${b} km and ${n} loads a one-way route of 12 km. What is the mean one-way distance per load in km? Give four decimal places where needed.`,
      (a * b + n * 12) / (a + n),
      `Divide total load-distance by the load count. (${a} × ${b} + ${n} × 12)/${a + n}`,
    ],
    [
      "Project float",
      `A survey takes ${b} days. Two independent tasks then take ${a} days and ${n} days in parallel. A final review takes 3 days after both finish. How much slack does the shorter task have in days?`,
      a - n,
      `Common stages affect both paths equally. The waiting time is ${a} − ${n}`,
    ],
    [
      "Runoff model",
      `A ${t} m² surface receives ${a} mm of rain. In this model ${pct}% runs off. One mm on one m² is one litre. Find runoff in litres.`,
      (t * a * pct) / 100,
      `Multiply area by depth and the fraction reaching the outlet. ${t} × ${a} × ${pct}/100`,
    ],
    [
      "Parallel resistance",
      `Two model resistors of ${a} and ${a * 2} ohms are in parallel, then in series with ${b} ohms. Find total resistance in ohms to four decimal places if needed.`,
      (2 * a) / 3 + b,
      `Combine parallel branches by product over sum and add the series element. ${a} × ${a * 2}/${3 * a} + ${b}`,
    ],
    [
      "Battery budget",
      `A simulated store holds ${t} Wh. Reserve 20% of that energy, then deliver the rest at ${pct}% efficiency to a ${b} W load. How many hours can it run? Give four decimals if needed.`,
      (t * 0.8 * pct) / 100 / b,
      `Delivered energy divided by power gives hours. ${t} × 0.8 × ${pct}/100 ÷ ${b}`,
    ],
    [
      "Quantisation",
      `An ideal converter splits a span of ${a} volts into 256 equal bins. Find half a bin in millivolts to four decimals if needed.`,
      (a * 1000) / 512,
      `Convert to mV before dividing by twice the count. ${a} × 1000 / 512`,
    ],
    [
      "RMS power",
      `A model has ${t} V RMS, ${b} A RMS and a power factor of ${pct / 100}. Find real power in watts.`,
      (t * b * pct) / 100,
      `Real power equals apparent power times power factor. ${t} × ${b} × ${pct / 100}`,
    ],
    [
      "Two-stage recovery",
      `A feed of ${t} kg contains ${a}% of a pigment. A separator recovers ${pct}% of that pigment. Find kg recovered.`,
      (t * a * pct) / 10000,
      `Apply recovery to the pigment alone. ${t} × ${a}/100 × ${pct}/100`,
    ],
    [
      "Drying balance",
      `A ${t} kg mix is ${a}% solids by mass. Only water evaporates. Find the final mass in kg when the mix is 40% solids.`,
      (t * a) / 40,
      `The solid mass stays fixed. ${t} × ${a}/100 ÷ 0.40`,
    ],
    [
      "Interrupted output",
      `A line processes ${a} kg per hour for ${b} hours, then half that rate for ${n} hours. Five per cent of total output is rejected. Find accepted kg.`,
      a * (b + n / 2) * 0.95,
      `Combine both periods before removing rejects. ${a} × (${b} + ${n}/2) × 0.95`,
    ],
    [
      "Recycle flow",
      `A process receives ${t} kg per hour of fresh water and recycles 20% of its total inlet. At steady state, what is the total inlet in kg per hour?`,
      t / 0.8,
      `Fresh supply represents 80% of the total inlet. ${t} ÷ 0.8`,
    ],
    [
      "Drag scaling",
      `In a tunnel model drag is ${a} N. Speed rises by 20% and air density falls by 10%. With fixed area and coefficient, drag scales with density times speed squared. Find new drag in N.`,
      a * 1.296,
      `Apply the speed factor twice and density once. ${a} × 1.2² × 0.9`,
    ],
    [
      "Mass moment",
      `A ${a} kg model has its centre of mass at 50 cm. Add ${b} kg at 80 cm on the same scale. Find the new position in cm to four decimals if needed.`,
      (50 * a + 80 * b) / (a + b),
      `Divide total first moment by combined mass. (50 × ${a} + 80 × ${b}) / ${a + b}`,
    ],
    [
      "Test bandwidth",
      `Each of ${a} channels sends ${t} samples per second at 16 bits per sample. Packet overhead adds 25% of payload size. Find the rate in decimal kilobits per second.`,
      a * t * 0.02,
      `Use 1000 bits per kilobit. ${a} × ${t} × 16 × 1.25 / 1000`,
    ],
    [
      "Geometric scaling",
      `A model spans ${a} cm and has area ${t} cm². A similar model has ${n} times the span. Find its area in cm².`,
      t * n * n,
      `Both dimensions scale, so multiply by the square. ${t} × ${n}²`,
    ],
    [
      "Serial reliability",
      `An event needs both independent services. Success rates are ${pct}% and 98%. What percentage of events succeed?`,
      pct * 0.98,
      `For independent events multiply success probabilities. ${pct} × 0.98`,
    ],
    [
      "Latency budget",
      `A request must finish within ${t} ms. After ${b} ms of setup two tasks run concurrently for ${a} and ${a + n} ms. A final step takes 15 ms. Find unused ms.`,
      t - b - a - n - 15,
      `Only the longer parallel task lies on the critical path. ${t} − ${b} − ${a + n} − 15`,
    ],
    [
      "Redundant channels",
      `Two independent channels have failure rates of ${b}% and ${n}%. A message fails only when both fail. Find the success percentage.`,
      100 - (b * n) / 100,
      `Subtract joint failure from 100%. 100 − ${b} × ${n}/100`,
    ],
    [
      "Queue recovery",
      `An outage leaves ${a * b} tasks waiting. After restart, ${b} arrive each second and ${b + n} finish per second. How many whole seconds until the backlog clears?`,
      Math.ceil((a * b) / n),
      `Round up the backlog divided by net service rate. Ceiling of ${a * b} / ${n}`,
    ],
  ];
  return items.map(([skill, question, value, working]) =>
    calc(r, [skill, client + " · " + question, value, working]),
  );
}
