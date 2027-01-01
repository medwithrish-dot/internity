// Surface revision prompts, never infer correctness from a word match.
// In reasoningInterview order. These are cues, not the only valid approach.
type Cue = [RegExp, string];
const prompts: [Cue, Cue, Cue][] = [
  [
    [
      /accounts?|households?|subscribers?|subscriptions?/i,
      "Define the paying unit. How many people could watch on one account?",
    ],
    [
      /12|twelve|annualis|months? per year/i,
      "Show how a monthly fee becomes a yearly total.",
    ],
    [
      /range|higher|lower|vary|increase|decrease|between|sensitiv/i,
      "Give a low and a high estimate by changing your least certain input.",
    ],
  ],
  [
    [
      /perfect|dilut|mix|pool|detect/i,
      "Explain what the test must detect when several samples are mixed.",
    ],
    [
      /binary|pattern|digit|bits?|code|power[s]? of two/i,
      "Demonstrate your labelling method on just four bottles.",
    ],
    [
      /512|nine|9 strips|minimum/i,
      "Justify why one fewer strip would be insufficient.",
    ],
  ],
  [
    [
      /worst|guarantee|maximum|at most/i,
      "State what you are minimising, including the case where neither egg breaks.",
    ],
    [
      /shrink|decreas|reduc|one less|13|thirteen|triang/i,
      "Explain how the remaining budget changes after a safe drop.",
    ],
    [
      /91|ninety.one|lower bound|impossible/i,
      "Show why a strategy with one fewer attempt cannot cover every floor.",
    ],
  ],
  [
    [
      /storm|together|correlat|dependen/i,
      "Contrast a shared storm with separate claims.",
    ],
    [
      /expect|average|mean|1,?000|thousand/i,
      "Compute the average loss for each model.",
    ],
    [
      /spread|variance|extreme|tail|all or|no claims|volatil/i,
      "Describe one outcome that becomes more likely despite the same average.",
    ],
  ],
  [
    [
      /base rate|prevalence|1%|one per cent|one percent|10,?000/i,
      "Start with a concrete group of claims and split it by actual error status.",
    ],
    [
      /false|correct claims|495/i,
      "Count the correct claims that would also be flagged.",
    ],
    [
      /585|15%|denominator|all (the )?flag|total flag/i,
      "Name the population in the denominator of your final fraction.",
    ],
  ],
  [
    [
      /incident|one loss|per loss|single|once|frequency/i,
      "Explain how many losses you allow per year.",
    ],
    [
      /cap|limit|minimum|400|four hundred/i,
      "Apply the cap before averaging the payments.",
    ],
    [
      /example|half|50%|chance|sometimes/i,
      "Give two loss patterns with the same mean but different payouts.",
    ],
  ],
  [
    [
      /population|students|people|residents/i,
      "Define the population of the town and the relevant period.",
    ],
    [
      /insured|market share|cover|claim rate/i,
      "Separate screen damage from claims that this insurer would actually pay.",
    ],
    [
      /repair|shop|season|term|bound/i,
      "Check whether local repair shops could handle that volume.",
    ],
  ],
  [
    [
      /quotes?|offers?|80%|four fifths/i,
      "Start with a fixed number of quotes and split them by risk.",
    ],
    [
      /accept|24|fifteen|15/i,
      "Apply the acceptance rate within each risk group.",
    ],
    [
      /mix|forecast|composition|proportion|selection/i,
      "Explain what changes if the forecast uses the mix of quotes instead of policies.",
    ],
  ],

  [
    [
      /told|report|filter|given|condition/i,
      "Specify when the person giving the clue would speak.",
    ],
    [
      /11|eleven|ordered|pairs/i,
      "Count the ordered outcomes consistent with the clue.",
    ],
    [
      /first|specified|particular|one die/i,
      "Compare the clue with seeing one specified die.",
    ],
  ],
  [
    [/stop|head|three|3 toss/i, "Describe exactly when the game ends."],
    [
      /probability|half|0\.5|1\/2|50%/i,
      "Give the chance that a second toss is needed.",
    ],
    [
      /profit|net|cost|fee|25p/i,
      "Turn the expected payout into a gain or loss after entry.",
    ],
  ],
  [
    [
      /inform|independen|know|outcome/i,
      "Say what the customer might know when they trade.",
    ],
    [
      /50|fifty|midpoint|fair value/i,
      "Start with the ticket’s expected value before an order arrives.",
    ],
    [
      /cost|fees|adverse|limit|inventory/i,
      "Identify one way the apparent edge could disappear.",
    ],
  ],
  [
    [
      /gate|shop|boundary|retail/i,
      "Specify whether you include shops, gates or both.",
    ],
    [
      /passenger|footfall|traveller|commuter/i,
      "Convert passenger traffic into transactions, accounting for repeat payments.",
    ],
    [
      /capacity|peak|throughput|per (second|minute)|terminals?/i,
      "Check your busiest hour against the number of terminals.",
    ],
  ],
  [
    [
      /heavy|heavier|weight/i,
      "State what an imbalance tells you about the heavier parcel.",
    ],
    [
      /three|3/i,
      "Explain how to leave at most three candidates after the first comparison.",
    ],
    [
      /balance|equal|tie|level/i,
      "Explain what you learn if both sides weigh the same.",
    ],
  ],
  [
    [
      /region|mix|weight|composition/i,
      "Name what could change between regions even if both improve.",
    ],
    [/\d|one|two|nine/i, "Build a small numerical example with two groups."],
    [
      /fixed|constant|report|separate|both/i,
      "Explain which comparison you would include in a management report.",
    ],
  ],
  [
    [
      /rush|busy|peak|representative/i,
      "Explain why the sample hour might be misleading.",
    ],
    [
      /fare|ticket|paying|price/i,
      "Connect passenger volume to the average fare actually paid.",
    ],
    [
      /capacity|weekend|holiday|season|maximum/i,
      "Test your estimate against bus capacity or a quieter weekend.",
    ],
  ],
  [
    [
      /independent|independence|unrelated/i,
      "State the assumption that lets you combine the risks.",
    ],
    [
      /0\.99|99%|power|exponen|multiply|compound/i,
      "Start with a single policy having no claim, then combine all 100.",
    ],
    [
      /expect|average|guarantee|mean/i,
      "Explain how the average can be one without guaranteeing a claim.",
    ],
  ],
];
export function revisionNotes(id: string, answer: string) {
  const checks = prompts[Number(id.split("-")[1])];
  if (!checks) return [];
  const labels = ["Assumptions", "Reasoning", "Check"];
  const notes = checks.flatMap(([pattern, tip], i) =>
    pattern.test(answer) ? [] : [{ label: labels[i], tip }],
  );
  const sentences = answer.trim().split(/[.!?]+(?:\s|$)/);
  if (sentences.some((s) => s.trim().split(/\s+/).length > 36))
    notes.push({
      label: "Clarity",
      tip: "Try a pause between the calculation and its meaning. Check the punctuation if this is a transcript.",
    });
  else if (
    !/\b(so|therefore|conclude|overall|means|estimate|answer|because|result|hence)\b/i.test(
      answer,
    )
  )
    notes.push({
      label: "Clarity",
      tip: "Finish with one plain sentence giving your conclusion and the main reason for it.",
    });
  return notes;
}
