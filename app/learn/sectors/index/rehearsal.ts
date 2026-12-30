import { routes, type Track } from "./catalogue.ts";
export function rehearsal(t: Track, focus: string) {
  const parts = [
    routes[t.route][2],
    "Connect your answer to " +
      focus +
      ". Identify a decision you could help with and one you would refer to a supervisor.",
  ];
  const materials = t.needs?.split(" ") ?? [];
  if (materials.includes("CV"))
    parts.push(
      "CV · Pick a requirement in this advert. Write a bullet giving the scale of a task, your contribution and a result you can substantiate.",
    );
  if (materials.includes("CL"))
    parts.push(
      "Cover letter · Find a project from this office. Explain why its constraints interest you and how your experience would help the team.",
    );
  if (materials.includes("WA"))
    parts.push(
      "Written answer · Describe a time your first approach failed. Explain the evidence that changed your mind and the improvement you measured.",
    );
  if (t.test === "Watson Glaser")
    parts.push(
      "Critical thinking · A client says a supplier was late twice, so a new supplier would be faster. Name the missing comparison and a fact that could reverse the decision.",
    );
  else if (t.test === "Pymetrics")
    parts.push(
      "Games · Practise switching rules under time pressure. Compare errors just after a switch with errors later in the round.",
    );
  else if (t.test)
    parts.push(
      "Reasoning · Check the modules in your invitation. Practise one under time pressure, then identify the step behind each incorrect answer.",
    );
  return parts;
}
export const briefings: Record<string, [string, string, string]> = {
  "goldman sachs": [
    "A buyer offers £90m for the operations of a business with £10m annual EBITDA and £21m of debt. Cash is £6m. Explain the offer to the shareholders.",
    "That is 9 times EBITDA. Subtract £15m of net debt from £90m to reach £75m for equity, assuming all cash is available and there are no other adjustments.",
    "If £4m of cash has to stay in the business, only £2m is available. The equity payment falls to £71m.",
  ],
  blackrock: [
    "A portfolio has £60m in equities and £40m in bonds. Equities fall 20% and bonds gain 5%. How much would you trade to restore the original weights?",
    "Holdings are now £48m and £42m. The equity target is 60% of £90m, or £54m. Sell £6m of bonds to buy equities, ignoring costs.",
    "A £10m inflow arrives before trading. You now need £60m in equities. Use the inflow and sell just £2m of bonds.",
  ],
  optiver: [
    "You pay 47 tokens for a contract that returns 100 on a win and zero otherwise. You judge a win 49% likely. A fee of one token applies to each trade. Would you buy on expected value alone?",
    "Expected receipts are 49 tokens against 48 spent. The expected gain is one token per contract. A single loss still costs 48.",
    "If the win rate could be two percentage points lower, expected receipts could be 47. The trade then loses one token on average.",
  ],
  "rolls-royce": [
    "Explain a weight reduction to a non-specialist. A casing falls from 12 kg to 10.8 kg, but its manufacturing rejection rate rises from 2% to 8%. Does material use fall per accepted casing? Assume rejected parts use the same mass and cannot be recycled.",
    "Divide mass by yield. The original uses 12 ÷ 0.98 ≈ 12.24 kg per accepted part. The new design uses 10.8 ÷ 0.92 ≈ 11.74 kg. The saving is about 4%, well below the 10% reduction in finished mass.",
    "At 11.8% rejection the saving disappears because 10.8 ÷ 0.882 equals 12 ÷ 0.98. Explain why mass alone cannot establish reliability.",
  ],
  arup: [
    "A paved site covers 2,000 m². During a 30-minute storm 18 mm of rain falls uniformly. Three quarters runs off immediately. A drain removes 10 litres per second. Estimate the minimum empty storage required.",
    "Rain supplies 36 m³. Runoff is 27 m³ and the drain removes 18 m³ over 1,800 seconds. The simplified model needs 9 m³ of storage.",
    "If the same rain falls in the first ten minutes, the drain only removes 6 m³ by the peak. Storage must reach 21 m³. Ask for a rainfall profile before sizing the system.",
  ],
};
