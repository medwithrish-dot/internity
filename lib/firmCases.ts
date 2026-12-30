// Independent practice cases. The recruitment pages describe routes, not these fictional facts.
export const firmCases = [
  {
    name: "Addleshaw Goddard",
    title: "Warehouse handover",
    facts:
      "A retailer needs a depot in six weeks. The seller offers completion on time without roof repairs or four weeks late with repairs. Temporary storage costs £18k a week. Repairs are estimated at £55k.",
    task: "Compare both routes in a note to the property director. Explain who should carry the overrun risk.",
    example:
      "The delay costs £72k. Early completion has £17k headroom before repair overruns. Obtain a fixed quote and check that work can proceed around staff.",
    challenge: "The contractor now needs the building empty for two weeks.",
    revision:
      "Two weeks of storage takes early completion to £91k. Ask the seller for a price reduction of at least £19k or prefer the repaired depot.",
  },
  {
    name: "Akin",
    title: "Rescue loan",
    facts:
      "A lender expects £4m in a sale today. A £1m rescue advance would return £8m in total on recovery or £2m on failure. Management estimates a 60% recovery chance. Ignore discounting.",
    task: "Advise the credit committee. Show the break-even probability and challenge the forecast.",
    example:
      "Net expected recovery is £4.6m after funding. Solve 2 + 6p − 1 = 4. Half is the break-even chance. Ask for independent order confirmations.",
    challenge: "Two buyers withdraw and management cuts the estimate to 40%.",
    revision:
      "Net recovery falls to £3.4m. Keep the sale available and release funding only against evidence that changes the odds.",
  },
  {
    name: "Baker McKenzie",
    title: "Regional launch",
    facts:
      "A distributor wants simultaneous launches in three countries. Two have signed off labels. The third needs a translation review lasting ten days. Packaging is shared across the region.",
    task: "Write a recommendation for the launch meeting. Identify what local teams must confirm and where the group can share work.",
    example:
      "Separate the approval of text from the ability to isolate stock. A partial launch works only if the two approved markets can receive the correct packs.",
    challenge: "The warehouse cannot separate destinations until next month.",
    revision:
      "Pause shared dispatch. Ask logistics for a costed alternative using a separate packing line for the approved markets.",
  },
  {
    name: "Burges Salmon",
    title: "Cable corridor",
    facts:
      "A wind project needs a cable through farmland. A direct route costs £300k plus £40k for access. A detour costs £375k. The direct route crosses a field with a four-week harvest restriction.",
    task: "Explain how timing could outweigh the saving. Propose a condition for choosing the direct route.",
    example:
      "The direct route saves £35k before delay. Check the works calendar, restoration terms and the cost of missing the grid slot.",
    challenge:
      "A missed grid slot costs £60k and the detour would preserve it.",
    revision:
      "Use the detour if delay is unavoidable. The direct route would cost £400k including the missed slot. Seek a written alternative access window.",
  },
  {
    name: "Cleary Gottlieb Steen & Hamilton",
    title: "Split completion",
    facts:
      "A group wants to sell two subsidiaries together for £80m. The buyer can pay £55m now for the first. The second needs a consent due in 90 days. Both use one payroll system.",
    task: "Draft an options paper comparing a split closing with a single delayed closing. Identify which obligations must survive the first sale.",
    example:
      "Specify the £25m balance, long-stop date and remedy for missing consent. Separate payroll access, costs and data responsibilities before the first closing.",
    challenge: "The payroll supplier bars use by businesses outside the group.",
    revision:
      "Obtain supplier consent or migrate payroll before separation. A promise between buyer and seller cannot supply the missing permission.",
  },
  {
    name: "CMS",
    title: "Platform migration",
    facts:
      "A service contract renews for a year unless notice arrives 60 days before expiry. Today is 65 days before expiry. The replacement takes 80 days to install. An annual renewal costs £120k.",
    task: "Prepare a client email covering notice, service continuity and bargaining leverage.",
    example:
      "There are five days to secure receipt. The replacement leaves a 15-day gap. Negotiate a short bridge while checking how notice must be served.",
    challenge: "A 30-day extension costs £20k but has no data export support.",
    revision:
      "Secure export before expiry or price independent extraction. Do not recommend the bridge without a migration owner and a tested transfer.",
  },
  {
    name: "Davis Polk & Wardwell",
    title: "Bond timetable",
    facts:
      "A company needs £98m net cash. Its proposed £100m bond sells at 99% of face value and fees are £1.5m. The board dislikes increasing debt.",
    task: "Send a funding note showing the gap and two ways to close it without assuming investors will accept new terms.",
    example:
      "The issue raises £97.5m net. Compare using £500k cash with negotiating fees or repricing. Ask treasury what cash must remain available.",
    challenge: "Treasury can release only £200k.",
    revision:
      "At least £300k remains to find. Confirm revised fees or seek approval for extra face value before marketing a fully funded plan.",
  },
  {
    name: "Dentons",
    title: "Conflicting instructions",
    facts:
      "A tenant asks for the return of a £45k deposit. The landlord claims £19k of damage but supplies invoices for £11k. Your client authorises release of undisputed funds only.",
    task: "Draft a neutral update to the tenant and a separate instruction request for your supervisor. Keep disputed facts distinct from authority.",
    example:
      "The claim leaves £26k outside the dispute. Invoices evidence some spending but do not establish liability. Check release mechanics with the supervisor.",
    challenge: "The landlord withdraws £4k of the unsupported claim.",
    revision:
      "The disputed amount falls to £15k. Confirm that £30k can now be released and ask for evidence of the remaining £4k beyond the invoices.",
  },
  {
    name: "DLA Piper",
    title: "Staged rollout",
    facts:
      "A retailer has 80 stores. A ten-store pilot improved sales at six stores but two lost payment connectivity. Rolling out nationally this month earns a £90k rebate.",
    task: "Write a short board briefing on whether to proceed. Explain what the pilot cannot establish and suggest a measurable stop rule.",
    example:
      "A sales uplift at six sites says little about total margin. Establish the outage cause and require a clean payment test before expansion.",
    challenge: "Both failures were on one network used by 30 stores.",
    revision:
      "Segment by network and test those sites separately. Confirm whether a partial rollout keeps the rebate before counting it.",
  },
  {
    name: "Gibson Dunn",
    title: "Internal investigation",
    facts:
      "A supplier alleges a procurement manager changed scores after tenders closed. A spreadsheet shows a late edit by a shared account. Messages expire in 48 hours.",
    task: "Draft an internal investigation plan. Separate preservation, attribution and the question of whether a change mattered.",
    example:
      "Preserve messages and versions now. The account alone identifies no individual. Compare the original ranking with the final award before drawing conclusions.",
    challenge: "Version history shows a formatting change only.",
    revision:
      "Narrow the spreadsheet allegation. Preserve the remaining records and check for offline changes before closing the inquiry.",
  },
  {
    name: "Government Legal Profession",
    title: "Public consultation",
    facts:
      "A department receives 900 submissions. One campaign generated 650 identical letters. Twenty responses identify a barrier to rural access. A minister asks for the most popular option by noon.",
    task: "Draft a balanced submission explaining how to report the evidence, handle duplicate wording and flag implementation risks.",
    example:
      "Report volumes separately from the range of arguments. A coordinated campaign is still evidence. Ask operations to test rural access before recommending a route.",
    challenge:
      "The rural barrier affects the only local service in two districts.",
    revision:
      "Escalate the unequal impact and cost an alternative channel. State clearly which recommendation depends on that work.",
  },
  {
    name: "Jones Day",
    title: "Competing workstreams",
    facts:
      "Two partners ask for help. One needs a signature checklist in 40 minutes for a closing. Another needs research for a call in an hour. Each job takes 35 minutes.",
    task: "Write the two internal replies and a plan for managing the clash. Show what you can deliver without compromising review.",
    example:
      "The tasks exceed the available hour by ten minutes before review. Protect the closing and agree a narrower research question or find cover immediately.",
    challenge:
      "The signing has moved to tomorrow but the client call is now in 25 minutes.",
    revision:
      "Confirm the new closing timetable. Offer a limited preliminary response on the urgent issue and identify what cannot yet be checked.",
  },
  {
    name: "Kirkland & Ellis",
    title: "Buyout headroom",
    facts:
      "A fund plans to borrow £120m against £25m annual earnings. Its draft limit is five times earnings. The lender may exclude £3m of forecast savings from that figure.",
    task: "Explain both debt capacities and the effect on the equity cheque. Identify the evidence needed before signing.",
    example:
      "Capacity is £125m or £110m. The stricter calculation leaves a £10m gap. Get written confirmation of eligible savings before relying on them.",
    challenge: "The seller agrees to defer £8m of price.",
    revision:
      "Even if deferral is outside debt, £2m remains. Check the lender’s treatment of deferred consideration before reducing the equity request.",
  },
  {
    name: "Latham & Watkins",
    title: "Funding a closing",
    facts:
      "The buyer must pay £70m on Friday. Its lender releases £50m only after receiving signed security documents. Equity of £20m is ready. One director is overseas.",
    task: "Prepare a briefing for a short presentation. Map the release sequence, identify the critical dependency and recommend a fallback.",
    example:
      "Equity plus debt exactly covers price. Agree signing logistics, evidence and cut-off times with the lender. Ask for an extension before a failed payment.",
    challenge: "The bank requires originals on Thursday.",
    revision:
      "Replace the Friday signing plan with verified delivery on Thursday or obtain an express waiver. Check who can sign and who can approve an extension.",
  },
  {
    name: "Macfarlanes",
    title: "Family succession",
    facts:
      "A founder holds 70 of 100 votes and wants three children to share economic benefits equally. Only one works in the business. Important decisions require 75 votes.",
    task: "Prepare a meeting agenda that separates control, income and family expectations. Explain what the founder cannot currently decide alone.",
    example:
      "The founder needs five additional votes for a reserved decision. Ask whether equality means dividends, sale proceeds or both, and who should appoint management.",
    challenge: "An outside investor requests a veto over dividends.",
    revision:
      "Model the effect on family income. Negotiate the scope, duration and exceptions before recommending a new control structure.",
  },
  {
    name: "Milbank",
    title: "Construction drawdown",
    facts:
      "A solar project needs £12m for the next stage. Banks will release 80% of certified work. £10m is certified and sponsors have £3m available.",
    task: "Explain the funding gap and the evidence needed before asking the lender for an exception.",
    example:
      "£8m can be drawn. Sponsors bring the total to £11m. Ask what remains uncertified and whether contractor payments can be staged.",
    challenge: "A further £1m of work is certified.",
    revision:
      "The extra £800k still leaves £200k. Seek a short deferral or additional sponsor cash and confirm payment timing.",
  },
  {
    name: "Mishcon de Reya",
    title: "Brand ownership",
    facts:
      "A designer created a logo before incorporation. The company paid for later edits. A buyer wants evidence that all rights to the brand can transfer next week.",
    task: "Write a founder-friendly note identifying the gaps and a practical sequence of checks.",
    example:
      "Trace the original design and later edits separately. Collect agreements and obtain any missing permissions or transfers before making assurances.",
    challenge: "The original designer will grant only a two-year licence.",
    revision:
      "Explain the expiry and renewal risk to the buyer. Explore a longer transferable licence or a funded rebrand with a transition period.",
  },
  {
    name: "Norton Rose Fulbright",
    title: "Fleet replacement",
    facts:
      "A carrier can lease an aircraft for £180k monthly or £150k plus £500 per flight hour. Expected use is 70 hours a month and routes are seasonal.",
    task: "Compare costs and explain two contract terms that could change the choice.",
    example:
      "The crossover is 60 hours. At 70 hours the variable plan costs £185k. Check minimum hours and whether maintenance periods are billed.",
    challenge:
      "Use falls to 40 hours but the variable proposal has a 65-hour minimum.",
    revision:
      "The minimum makes the variable cost £182.5k. Confirm whether hours can be averaged across months before choosing the fixed price.",
  },
  {
    name: "Osborne Clarke",
    title: "Pilot data",
    facts:
      "A city offers a mobility start-up six months of journey records for a pilot. The draft permits route planning only. Sales wants to demonstrate individual journeys to investors.",
    task: "Write a practical launch checklist. Distinguish the pilot from the demonstration and suggest a way to proceed.",
    example:
      "Keep source data within the permitted project. Use invented journeys for the demonstration unless the city confirms a wider use.",
    challenge:
      "The city allows aggregate maps but one route serves a single home.",
    revision:
      "Suppress sparse routes and check whether people can be singled out. Keep the demonstration synthetic until the city approves the revised map.",
  },
  {
    name: "Paul, Weiss",
    title: "Exit timing",
    facts:
      "A fund can sell today for £96m or wait a year for an expected £108m and spend £4m now. Its hurdle is 10%. Assume no other cash flows.",
    task: "Write a recommendation that distinguishes value today from uncertainty in the exit price.",
    example:
      "Waiting is worth about £94.18m today after spending. To match an immediate sale, the later price must reach £110m.",
    challenge:
      "The buyer offers £92m now and £6m next year if a target is met.",
    revision:
      "Discount the contingent payment. Compare £92m guaranteed with a maximum present value near £97.45m. Request evidence on the target.",
  },
  {
    name: "Pinsent Masons",
    title: "Delayed works",
    facts:
      "A build is six days late. The draft charges £12k per day up to £60k. Three days may qualify for relief if written notice was timely.",
    task: "Brief the project director on exposure and what records to obtain before negotiating.",
    example:
      "Without relief the cap limits charges to £60k. With three days excused they fall to £36k. Find delivery records and the agreed notice channel.",
    challenge: "Only two days qualify.",
    revision:
      "Four chargeable days cost £48k. Revise the reserve and identify why the third day failed before accepting the calculation.",
  },
  {
    name: "RPC",
    title: "Insurance response",
    facts:
      "A fictional policy pays losses above a £50k excess up to £300k per event. Two losses of £180k and £210k may share a cause.",
    task: "Compare treatment as one event or two. Identify the wording and facts needed to support either position.",
    example:
      "One event gives £300k after the cap. Two give £130k plus £160k. Check how the policy groups related causes.",
    challenge: "The annual payout limit has only £270k remaining.",
    revision:
      "Both routes now hit £270k. Preserve the event analysis because it may affect how the insurer allocates recoveries.",
  },
  {
    name: "Skadden",
    title: "Shareholder vote",
    facts:
      "A transaction needs 75% of votes cast. Investors holding 62 votes support it and 18 oppose. The remaining 20 are undecided. Abstentions are excluded.",
    task: "Draft a decision note on turnout risk, including one numerical threshold for the deal team.",
    example:
      "If all undecided investors abstain, support is 77.5%. At full turnout the deal needs 13 more votes in favour.",
    challenge:
      "Ten undecided investors now oppose and the other ten will vote.",
    revision:
      "At full turnout even ten new supporters leave 72 votes. Identify existing opponents willing to reconsider before relying on approval.",
  },
  {
    name: "Travers Smith",
    title: "Employee ownership",
    facts:
      "An employee trust is offered 55% of a business for £11m. It has £3m cash and proposes four equal annual payments of the balance. Expected annual cash available is £2.4m.",
    task: "Write to the trustees about affordability and which assumptions to test. Assume no interest.",
    example:
      "Annual payments are £2m with £400k headroom. Stress-test seasonality and the timing of distributions before agreeing dates.",
    challenge: "A new equipment programme consumes £600k each year.",
    revision:
      "Annual cash falls to £1.8m. Seek a longer schedule or a lower initial price and confirm the equipment budget.",
  },
  {
    name: "White & Case",
    title: "Port concession",
    facts:
      "A port earns local currency but owes US$5m each year. At 10 local units per dollar it generates 65m local units before debt service.",
    task: "Explain the currency exposure to the board and calculate the exchange rate at which cash just covers debt.",
    example:
      "Coverage is 1.3 times today. The break-even rate is 13 local units per dollar. Ask whether tariffs can adjust with the currency.",
    challenge: "The tariff can reset annually but debt falls due quarterly.",
    revision:
      "Timing gaps remain even if annual revenue recovers. Request quarterly cash projections and cost a reserve for the next payment.",
  },
  {
    name: "Hogan Lovells",
    title: "Product withdrawal",
    facts:
      "A distributor holds 20,000 units. An alert covers one batch of 4,000. Half that batch has already shipped. Records link each unit to a consignment.",
    task: "Prepare a decision note for operations. Separate immediate stock controls, customer contact and the evidence still needed.",
    example:
      "Isolate the remaining 2,000 affected units. Trace the shipped units and verify the alert scope with the product team before extending the hold.",
    challenge:
      "The warehouse reports missing batch labels on 600 additional units.",
    revision:
      "Hold the unverified units separately and reconcile dispatch records. Update the count only when overlap with the original batch is known.",
  },
];
