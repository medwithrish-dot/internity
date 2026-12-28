import type { Calculation } from "./mockItemsCore.ts";
export function challenge(id: string, v: number): Calculation | undefined {
  switch (id) {
    case "naval":
      return [
        "Marine energy comparison",
        `A classroom model uses ${v} kW for two hours underway, then half that power for three hours surveying. Instruments add 6 kW throughout. With 80% conversion efficiency, how many kWh does the source supply?`,
        (v * 3.5 + 30) / 0.8,
        `Sum both operating modes and the continuous load before accounting for losses. (2 × ${v} + 3 × ${v} ÷ 2 + 5 × 6) ÷ 0.8`,
      ];
    case "law":
      return [
        "Service cap",
        `A platform charges £${v}k per month. A contract credits 5% of that fee per full hour beyond two hours, capped at 18%. After 6.5 hours offline the customer also receives a separate £2k rebate. What is the total in £k?`,
        v * 0.18 + 2,
        `Four full excess hours give 20%, limited to 18%. Add the separate rebate last. ${v} × 0.18 + 2`,
      ];
    case "corporate-law":
      return [
        "Closing cash bridge",
        `A deal starts at £${v}m enterprise value. Add £8m cash, deduct £20m debt and a £3m working capital shortfall, then retain 10% of the resulting equity price in escrow. What is paid now in £m?`,
        (v - 15) * 0.9,
        `Adjust enterprise value first. Only the remaining 90% reaches the seller today. (${v} + 8 − 20 − 3) × 0.9`,
      ];
    case "disputes":
      return [
        "Settlement alternatives",
        `An immediate settlement pays £${v}k. A hearing pays £200k with a 60% probability and zero otherwise. Hearing costs of £12k apply either way. What is expected hearing value less settlement in £k, allowing negative answers?`,
        108 - v,
        `Deduct the certain cost once from the probability-weighted payment, then compare. 200 × 0.6 − 12 − ${v}`,
      ];
    case "public-law":
      return [
        "Response audit",
        `A consultation gets ${v}00 responses. 10% are duplicates. Of the rest, one fifth lack a postcode and 50 of the others are out of scope. How many distinct in-scope responses with a postcode remain?`,
        v * 72 - 50,
        `Apply each fraction to its remaining pool and remove the separate exclusions. ${v}00 × 0.9 × 0.8 − 50`,
      ];
    case "banking-law":
      return [
        "Covenant stress",
        `A fictional facility limits debt to 2.5 times eligible earnings. Reported earnings of £${v}m include £8m disallowed income. Debt is £90m and a further £10m guarantee counts at half value. What borrowing headroom remains in £m?`,
        (v - 8) * 2.5 - 95,
        `Remove ineligible income before applying the multiple. Count only half the guarantee. (${v} − 8) × 2.5 − 90 − 5`,
      ];
    case "private-equity-law":
      return [
        "Rollover dilution",
        `A sponsor subscribes for ${v}0 shares and management rolls over 100 shares. An option pool must own 20% of the final total. How many new shares must be reserved, allowing fractional shares?`,
        (v * 10 + 100) / 4,
        `Existing shares represent 80% after dilution. Multiply by 20 ÷ 80. (${v}0 + 100) ÷ 4`,
      ];
    case "competition-law":
      return [
        "Market boundaries",
        `A supplier’s ${v}0 unit sales include 80 exports. Domestic sales by all suppliers total 4,000 units including imports of 300. What is its domestic share in percent, including imports in the market?`,
        (v * 10 - 80) / 40,
        `Remove exports from this firm. Imports are already counted in the denominator. (${v}0 − 80) ÷ 4,000 × 100`,
      ];
    case "ip-law":
      return [
        "Royalty reconciliation",
        `A draft licence pays 8% on the first £40k of eligible receipts and 5% above it. Gross receipts of £${v}k include £6k refunds excluded from the base. An advance of £1k offsets royalties. What remains due in £k?`,
        2.2 + (v - 46) * 0.05,
        `Strip out refunds, apply each tier to its own slice and deduct the advance. 40 × 0.08 + (${v} − 6 − 40) × 0.05 − 1`,
      ];
    case "employment-law":
      return [
        "Weighted bonus",
        `A fictional plan awards ${v} pounds a month at full time. A worker spends four months at half time and eight months at 75% time. A performance factor of 1.1 applies to the last eight months only. What annual bonus in pounds follows?`,
        v * 8.6,
        `Calculate each period separately. ${v} × (4 × 0.5 + 8 × 0.75 × 1.1)`,
      ];
    case "property-law":
      return [
        "Rent review",
        `Monthly rent is £${v}k for a two-year lease. The first quarter is rent free. Rent increases by 5% in year two. Service costs of £4k per month apply throughout. What is the two-year total in £k?`,
        v * 21.6 + 96,
        `Charge nine months at the old rent, twelve at the new rent and all service costs. ${v} × (9 + 12 × 1.05) + 24 × 4`,
      ];
    case "privacy-law":
      return [
        "Overlapping exports",
        `A test file contains ${v}00 people. 60% appear in export A, 50% in B and 30% in both. How many people appear in exactly one export?`,
        v * 50,
        `People in both appear twice in the summed counts and must be removed twice. ${v}00 × (0.6 + 0.5 − 2 × 0.3)`,
      ];
    case "restructuring-law":
      return [
        "Distribution waterfall",
        `A fictional plan starts with £${v}m cash, pays £6m fees and reserves 20% of what remains. The first group gets £24m and two other groups split the rest 3 to 2. How much does the smaller group get in £m?`,
        ((v - 6) * 0.8 - 24) * 0.4,
        `Take fees first, set aside the reserve, pay the first group, then allocate two fifths. ((${v} − 6) × 0.8 − 24) × 0.4`,
      ];
    case "arbitration":
      return [
        "Currency and interest",
        `A fictional award is €${v}k less a €10k offset. Simple interest of 6% per year applies to the net amount for 18 months. At £0.8 per euro, what is the payment in £k?`,
        (v - 10) * 1.09 * 0.8,
        `Apply 1.5 years of simple interest to the net award before conversion. (${v} − 10) × 1.09 × 0.8`,
      ];
    case "mechanical":
      return [
        "Coupled drivetrain",
        `A motor delivers ${v} N·m at 1,800 rpm. A reduction drive runs at 450 rpm with 85% efficiency, followed by a same-speed coupling losing 10% of its input power. What torque reaches the output in N·m?`,
        v * 4 * 0.85 * 0.9,
        `Torque scales with the inverse speed ratio at fixed power. Multiply successive efficiencies. ${v} × (1,800 ÷ 450) × 0.85 × 0.9`,
      ];
    case "civil":
      return [
        "Earthworks allowance",
        `A classroom model needs ${v}0 m³ of compacted fill. Each loose cubic metre yields 0.8 compacted m³. After allowing 30 loose m³ already available, how many 12 m³ truckloads are required? Round up.`,
        Math.ceil(((v * 10) / 0.8 - 30) / 12),
        `Convert to loose volume before subtracting stock. Round the last partial load up. Ceiling of (${v}0 ÷ 0.8 − 30) ÷ 12`,
      ];
    case "electrical":
      return [
        "Converter chain",
        `An instrument uses ${v} W for 15 minutes each hour and 10 W otherwise. Two converters in series each return 80% of their input power. What energy must the source deliver in Wh over 16 hours?`,
        (v + 30) * 6.25,
        `Over 16 hours there are four active hours and twelve idle. Divide by both efficiencies. (4 × ${v} + 120) ÷ 0.64`,
      ];
    case "chemical":
      return [
        "Two-stage recovery",
        `A food process receives ${v}0 kg of juice at 20% solids. Filtration recovers 90% of those solids. The final concentrate is 60% solids by mass. What mass of concentrate is produced in kg?`,
        v * 3,
        `Follow the conserved solids through filtration before solving for wet mass. ${v}0 × 0.2 × 0.9 ÷ 0.6`,
      ];
    case "aerospace":
      return [
        "Scaled wind test",
        `In a model exercise drag is proportional to density × speed squared × area. Original drag is ${v} N. Density falls 20%, speed rises 25% and exposed area falls 10%. With the coefficient fixed, what is the new drag in N?`,
        v * 1.125,
        `Only the speed factor is squared. Multiply the three ratios by the original force. ${v} × 0.8 × 1.25² × 0.9`,
      ];
    case "systems":
      return [
        "Redundant modules",
        `Two independent modules each work 90% of the time. At least one is required. A shared independent service works 80% of the time and is essential. Across ${v}00 trials how many successful trials are expected?`,
        v * 79.2,
        `Both modules fail with probability 0.01. Require the shared service too. ${v}00 × (1 − 0.1²) × 0.8`,
      ];
    case "nuclear":
      return [
        "Assurance handover",
        `A project has ${v}0 evidence records. One fifth need revision. Two reviewers can each check 12 revised records per day. The final sign-off takes two whole days after review. With all revisions ready now, how many whole working days are needed?`,
        Math.ceil(v / 12) + 2,
        `Divide the revised subset by combined capacity and round up before adding sign-off. Ceiling of (${v}0 × 0.2 ÷ 24), plus 2`,
      ];
    case "energy":
      return [
        "Storage dispatch",
        `A generator produces ${v} MWh. The site consumes 20 MWh directly and stores the rest with charging efficiency 90% and discharge efficiency 80%. It retains 25% of the stored energy. How many MWh reach users from storage?`,
        (v - 20) * 0.54,
        `Deduct direct use, then apply charging, the usable share and discharge. (${v} − 20) × 0.9 × 0.75 × 0.8`,
      ];
    case "environmental":
      return [
        "Campus water balance",
        `A campus draws ${v}0 m³ a day. A retrofit cuts demand by 20%. Recovered water meets 25% of that new demand. A separate 12 m³ cleaning load uses mains water. What total mains volume is needed in m³?`,
        v * 6 + 12,
        `Calculate remaining demand before applying the recovery share, then add cleaning. ${v}0 × 0.8 × 0.75 + 12`,
      ];
    case "robotics":
      return [
        "End-to-end delay",
        `A simulation runs at 200 frames per second. A command waits three frame periods. Two parallel checks take ${v} ms and 85 ms. A final sequential step takes 9 ms. How many ms elapse before output?`,
        Math.max(v, 85) + 24,
        `Each frame takes five milliseconds. Wait for the slower parallel branch only. 3 × 5 + max(${v}, 85) + 9`,
      ];
    case "materials":
      return [
        "Composite density",
        `A classroom sample mixes ${v} cm³ at 2 g/cm³ with 50 cm³ at 4 g/cm³. Process losses remove 10% of the first material by volume only. Assuming additive volumes, what is the final mass in grams?`,
        v * 1.8 + 200,
        `Apply the loss to the first component alone, then sum the component masses. ${v} × 0.9 × 2 + 50 × 4`,
      ];
    case "automotive":
      return [
        "Route energy",
        `A vehicle travels ${v} km in town at 12 kWh per 100 km and 80 km at 20 kWh per 100 km. Charging efficiency is 80%. How many kWh must be drawn to replace this energy?`,
        (v * 0.12 + 16) / 0.8,
        `Weight the rates by segment length and account for charging losses. (${v} × 0.12 + 80 × 0.2) ÷ 0.8`,
      ];
    case "structural":
      return [
        "Distributed load",
        `A weightless ideal beam has simple supports 8 m apart. A uniform load of ${v} kN per metre covers the left 4 m. A separate 12 kN force acts 6 m from the left. What is the right support reaction in kN?`,
        v + 9,
        `Replace the distributed load by its resultant at the midpoint of its loaded length. (4 × ${v} × 2 + 12 × 6) ÷ 8`,
      ];
    case "electronics":
      return [
        "Blocked messages",
        `A device samples ${v} sensors at 50 Hz. Each sample uses two bytes. For each sensor every 10 samples share a four-byte header. What is the total byte count over 30 seconds?`,
        v * 3600,
        `Each sensor sends 150 blocks of 24 bytes. ${v} × (50 × 30 ÷ 10) × (20 + 4)`,
      ];
    case "manufacturing":
      return [
        "Rework capacity",
        `A line makes ${v}0 units a day. 20% require rework. At most 200 units enter rework daily and 75% of those pass. If no other units are recovered, what is expected good output for that day?`,
        v * 8 + Math.min(v * 2, 200) * 0.75,
        `Add first-pass output to the successful part of the capped rework queue. ${v}0 × 0.8 + min(${v}0 × 0.2, 200) × 0.75`,
      ];
  }
}
