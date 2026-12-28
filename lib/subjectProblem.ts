import type { Calculation } from "./mockItemsCore.ts";
export function subjectProblem(id: string, v: number): Calculation {
  switch (id) {
    case "naval":
      return [
        "Survey energy",
        `A model launch uses ${v} kW for three hours of travel and 12 kW for two hours surveying. A separate 4 kW auxiliary load runs for all five hours. What is total energy in kWh?`,
        v * 3 + 44,
        `Add the three energy demands. 3 × ${v} + 2 × 12 + 5 × 4`,
      ];
    case "banking-law":
      return [
        "Loan leverage",
        `The draft permits debt of 3 times annual earnings. With £${v}m earnings and £24m debt, how much extra debt fits, in £m?`,
        3 * v - 24,
        `3 × ${v} − 24`,
      ];
    case "private-equity-law":
      return [
        "Sponsor equity",
        `A £${v}m purchase includes £4m rolled into shares. Debt funds £9m and cash fees are £2m. What cash must the fund contribute, in £m?`,
        v - 4 - 9 + 2,
        `${v} − 4 − 9 + 2`,
      ];
    case "competition-law":
      return [
        "Combined share",
        `Two suppliers sell ${v} and 12 thousand units in a market of 200 thousand. What is their combined share in percent?`,
        (v + 12) / 2,
        `(${v} + 12) ÷ 200 × 100`,
      ];
    case "ip-law":
      return [
        "Royalty floor",
        `A licence costs the greater of £500 and £2 per sale after 100 free sales. At ${v}0 sales, what is payable in pounds?`,
        Math.max(500, (v * 10 - 100) * 2),
        `Larger of 500 and (${v}0 − 100) × 2`,
      ];
    case "employment-law":
      return [
        "Benefit allocation",
        `A fictional plan gives £${v}0 a month at 40 hours a week. What does a 30-hour employee receive over four full months in pounds?`,
        v * 30,
        `${v}0 × 30 ÷ 40 × 4`,
      ];
    case "property-law":
      return [
        "Lease incentive",
        `Rent is £${v}k a month for 24 months with three rent-free months. Service costs £2k every month. What is total spend in £k?`,
        v * 21 + 48,
        `21 × ${v} + 24 × 2`,
      ];
    case "privacy-law":
      return [
        "Record inventory",
        `A service has ${v} hundred accounts. Each has three records, and 20% of accounts have a fourth. How many records exist?`,
        v * 320,
        `${v}00 × (3 + 0.2)`,
      ];
    case "restructuring-law":
      return [
        "Recovery model",
        `A fictional deal allocates the first £10m of £${v}m cash to group A. Group B receives the balance against £200m of claims. What percentage does B recover?`,
        (v - 10) / 2,
        `(${v} − 10) ÷ 200 × 100`,
      ];
    case "arbitration":
      return [
        "Hearing time",
        `Four witnesses need ${v} minutes each plus 10 minutes each for questions. A session allows 100 minutes. How many minutes of extra time are needed?`,
        4 * (v + 10) - 100,
        `4 × (${v} + 10) − 100`,
      ];
    case "nuclear":
      return [
        "Evidence coverage",
        `A register contains ${v}0 requirements. 80% have evidence, but 12 of those refer to retired versions. How many have current evidence?`,
        v * 8 - 12,
        `${v}0 × 0.8 − 12`,
      ];
    case "energy":
      return [
        "Delivered energy",
        `A project produces ${v} MW for five hours. 20% is exported directly and storage returns 75% of the remainder. How many MWh come back from storage?`,
        v * 3,
        `${v} × 5 × 0.8 × 0.75`,
      ];
    case "environmental":
      return [
        "Rain capture",
        `Rain falls to a depth of ${v} mm over 500 m². A roof collects 80%. One mm over one m² equals one litre. How many litres are collected?`,
        v * 400,
        `${v} × 500 × 0.8`,
      ];
    case "robotics":
      return [
        "Sampling budget",
        `A controller processes ${v} samples per second for 50 seconds. It rejects 10% and groups valid samples in fives. How many complete groups remain?`,
        v * 9,
        `${v} × 50 × 0.9 ÷ 5`,
      ];
    case "materials":
      return [
        "Material yield",
        `A workshop needs ${v} parts weighing 200 g each. Only 80% of input mass becomes usable parts. How many kilograms of input are needed?`,
        v / 4,
        `${v} × 0.2 ÷ 0.8`,
      ];
    case "automotive":
      return [
        "Range estimate",
        `A simulated vehicle has ${v} kWh usable energy and reserves 20% of it. Consumption is 16 kWh per 100 km. How many km can it cover before reaching the reserve?`,
        v * 5,
        `${v} × 0.8 ÷ 16 × 100`,
      ];
    case "structural":
      return [
        "Model reactions",
        `A weightless classroom beam spans 10 m between two simple supports. A single ${v} kN load acts 4 m from the left. What is the right reaction in kN?`,
        v * 0.4,
        `Take moments about the left support. ${v} × 4 ÷ 10`,
      ];
    case "electronics":
      return [
        "Buffer demand",
        `A logger receives ${v} packets each second. Each carries 12 bytes plus 4 bytes of overhead. How many bytes arrive in 30 seconds?`,
        v * 480,
        `${v} × (12 + 4) × 30`,
      ];
    case "manufacturing":
      return [
        "Good units",
        `A ten-hour shift has a nominal rate of ${v} units per hour. One hour is lost to changeover and one third of the remaining output fails inspection. How many good units remain?`,
        v * 6,
        `${v} × (10 − 1) × 2 ÷ 3`,
      ];
    default:
      throw new RangeError("Unknown specialism");
  }
}
