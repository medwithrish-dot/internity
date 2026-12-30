import type { Brief } from "./lawBriefs.ts";
const seats: Record<string, [string, string, string, string, string, string]> =
  {
    law: [
      "Contract review",
      "A distributor wants to promise next-day replacements. Draft a short negotiating note for sales.",
      "The supply contract provides replacements within five working days of inspection. Inspection has no time limit.",
      "A local warehouse holds two spare units. The largest customer runs six units.",
      "Do not promise next-day replacement across all customers. Seek an inspection deadline and a matching supply commitment. Offer a limited service backed by reserved stock only after checking demand.",
      "The customer accepts a loan unit. Which costs and return terms need agreement?",
    ],
    disputes: [
      "Authorities and hearing bundle",
      "Prepare a research note and a proposed hearing bundle index for a partner arguing that notice arrived in time.",
      "The contract requires receipt before noon. A server log shows 11:58. The inbox shows 12:04. A draft witness account states 11:55 without a source.",
      "Fictional authorities. Elm treats arrival at the designated server as receipt under identical terms. Lake concerns a clause requiring the recipient to read the message. Both are first-instance decisions.",
      "Lead with Elm as persuasive support and distinguish Lake by wording. Verify the designated server and time zones. Index the signed clause, server log and inbox record with page ranges after pagination. Flag the unverified witness account separately. Keep authorities in their own list.",
      "The server was an external spam filter. What fact now determines whether Elm assists?",
    ],
    "corporate-law": [
      "Cross-border acquisition",
      "Draft an email to overseas counsel and a board minute outline. Highlight the outstanding diligence point before directors vote.",
      "Target’s largest supplier can terminate on a change of control unless it consents in writing. The data room contains an unsigned consent and a local-language side letter.",
      "The client wants to sign tomorrow. The board has authorised negotiations only. The supplier accounts for 45% of input volume.",
      "Ask local counsel for a translation, effect of the side letter and evidence of authority by an agreed time zone. Tell the board how termination affects supply. Record the conflict check, documents considered, decision and any conditions. Do not minute an approval before the vote.",
      "The supplier will consent only for a fee. What commercial comparison should accompany the board paper?",
    ],
    "public-law": [
      "Scoring audit",
      "Prepare a chronology and two questions for the bid review meeting.",
      "Published criteria on 4 May gave 30 points for service. The 12 May panel sheet shows 20. The bidder lost by four points.",
      "An email on 9 May says revised criteria were circulated. There is no recipient list.",
      "Record all three dates. Check which criteria applied and ask for proof of circulation. Recalculate both bids under each method before asserting the change affected the outcome.",
      "The winner scored equally well on service. How does that change the case for a review?",
    ],
    "banking-law": [
      "Drawdown checklist",
      "Tell the lending team which closing items remain open.",
      "A draw requires a signed certificate dated within five days and evidence of £2m equity. Today is 12 May. The signed certificate is dated 3 May.",
      "The account shows £1.8m received and a £0.2m transfer marked pending.",
      "Request a fresh certificate and bank confirmation of the final £0.2m. Mark both items open. Refer any proposed waiver to the authorised credit team.",
      "Equity clears at noon. What still prevents release?",
    ],
    "private-equity-law": [
      "Investment committee note",
      "Explain the liquidity issue to the sponsor and suggest two ways to bridge it.",
      "The purchase requires £30m cash at closing. Equity is £12m and a committed loan is £20m.",
      "The lender holds £4m until a post-closing filing is accepted.",
      "Only £28m is available at closing. Seek £2m temporary equity or renegotiate the release condition. Confirm funding costs and responsibility for the filing.",
      "The seller will defer £2m for interest. Compare this with the equity solution.",
    ],
    "competition-law": [
      "Information protocol",
      "Respond to a request for diligence access from a buyer’s sales director.",
      "The agreed protocol restricts current customer prices to named external reviewers. The sales director wants to see the target’s workbook today.",
      "The reviewers can produce anonymised historical ranges tomorrow, subject to sign-off.",
      "Withhold the workbook under the protocol. Ask what decision needs support and request sign-off for a limited summary. Record access and the reason for the restriction.",
      "One region has just one customer. Would the range still protect its price?",
    ],
    "ip-law": [
      "Rights schedule",
      "Prepare a rights checklist for a marketing launch.",
      "The agency licence covers UK print until June. The campaign includes a French website in July.",
      "A freelance illustrator supplied the main image. The agency cannot locate the underlying agreement.",
      "Separate territory, medium, duration and ownership. Request the illustrator agreement and an extension covering the campaign. Prepare a cleared replacement while waiting.",
      "The client moves launch to May. Which gaps remain?",
    ],
    "employment-law": [
      "Policy comparison",
      "Prepare a manager briefing on a proposed change to shift allocation.",
      "An agreed process requires a week for staff comments. On Monday a manager announced a final rota taking effect Friday.",
      "Two staff have already raised childcare conflicts. The business needs evening cover.",
      "Flag the compressed timetable. Ask whether temporary voluntary cover is possible. Arrange private discussions, record options and revisit the proposed rota after the comment period.",
      "The manager offers swaps but no extra time. What is unresolved?",
    ],
    "property-law": [
      "Lease report",
      "Advise an occupier on its refurbishment timetable.",
      "The lease requires written landlord approval before structural work. The contractor wants to remove a wall on Monday.",
      "A surveyor has not yet confirmed whether the wall is structural. A managing agent replied by phone that it looks fine.",
      "Pause removal. Obtain the surveyor’s view, confirm who can approve and seek written consent if needed. Ask the contractor which unrelated tasks can proceed.",
      "The wall is non-structural. Which other lease restrictions should you check?",
    ],
    "privacy-law": [
      "Data transfer map",
      "Send a short exception report to the project lead.",
      "The client approved a pilot using anonymised totals only. A proposed export includes names and individual spending histories.",
      "A dashboard can use weekly totals. A supplier wants raw data for debugging.",
      "Stop the proposed export. Use totals for the dashboard after checking small groups. Ask the supplier to test on synthetic records. Document any request to expand scope.",
      "One weekly group contains a single sale. How would you change the report?",
    ],
    "restructuring-law": [
      "Cash runway",
      "Prepare a two-week cash note for directors.",
      "Opening cash is £90k. Payroll of £60k is due Friday and rent of £45k next Monday.",
      "A customer promises £30k next Wednesday. The landlord has not agreed any delay.",
      "Cash falls to £30k after payroll and is £15k short on Monday. Escalate the gap today, test earlier collection or agreed deferral and prepare a downside forecast without the receipt.",
      "The receipt slips three weeks. What figures must be refreshed?",
    ],
    arbitration: [
      "Hearing timetable",
      "Draft a procedural note to the hearing team.",
      "A fictional order requires exchange by 16:00 London time. London is one hour ahead of UTC. The witness is seven hours ahead of UTC.",
      "The witness can review at 21:30 local time. Final checks take 45 minutes.",
      "The deadline is 22:00 for the witness. Checks would finish at 22:15. Bring review forward with a buffer, confirm time zones and escalate any need for an extension.",
      "An interpreter is needed for 20 minutes. Propose a new safe start.",
    ],
  };
export function seatTasks(id: string): Brief[] {
  const [title, prompt, a, b, example, challenge] = seats[id];
  return [
    {
      id: "growth",
      group: "Assessment centre",
      title: "CEO memo · expand or partner?",
      minutes: 45,
      limit: 600,
      prompt:
        "Write a decision memo for the CEO of an appliance repair business. Choose a growth route for the next 12 months. Quantify your reasoning, identify the largest uncertainty and set a condition for changing course. Use only the relevant papers.",
      evidence: [
        [
          "Board mandate",
          "Spend no more than £300,000 up front. Keep at least £40,000 of that budget available for emergencies. Target a positive first-year cash contribution after setup.",
        ],
        [
          "Own workshop",
          "Setup £255,000. Capacity 9,000 jobs a year. Expected demand 7,000 jobs. Each completed job contributes £40 before setup. Recruitment could delay opening by three months, cutting first-year jobs by a quarter.",
        ],
        [
          "Partner network",
          "Setup £95,000. At forecast volume of 6,000 jobs the client retains £21 per job before setup. The draft gives the partner exclusive rights in the territory for three years, even if service deteriorates.",
        ],
        [
          "Operations",
          "The customer complaint target is below 3%. The partner’s trial had 19 complaints in 500 jobs. Our trial received 8 in 400.",
        ],
        [
          "Brand team",
          "Staff favour teal vans. The founder’s interview on local radio drew a record audience. No referral figures were collected.",
        ],
      ],
      checks: [
        "I led with a conditional decision for the CEO.",
        "I compared £25,000 with £31,000 after setup and checked both reserves.",
        "I quantified the recruitment delay or tested a demand assumption.",
        "I addressed complaints and exclusivity with a practical safeguard.",
        "I named a decision owner and next action, leaving out distractions.",
      ],
      example:
        "Negotiate a non-exclusive pilot before signing. The partner leaves £205,000 unspent and contributes £31,000 against £25,000 for our workshop. A late opening would turn the workshop result into a £45,000 loss. But partner complaints reached 3.8% against our 2%. Ask operations to agree a trial below 3% and seek an exit right before granting exclusivity. If refused, test whether we can secure the workshop staff before committing.",
      challenge:
        "The partner now wants £3 more per job. Recalculate the two options before your call.",
    },
    {
      id: "neighbour",
      group: "Assessment centre",
      title: "Explain a rule to a neighbour",
      minutes: 25,
      limit: 300,
      prompt:
        "Your neighbour runs a weekend stall. Write a friendly email explaining whether the stall can trade on Saturday and what to do now. The following fictional rule is the only rule that applies.",
      evidence: [
        [
          "Market order · rule 4",
          "A person proposing to trade on more than three days in any calendar month shall obtain prior written clearance, save where all proceeds are remitted to a registered charity.",
        ],
        [
          "Rule 5",
          "For rule 4, part of a day constitutes a day. An application pending determination does not constitute clearance.",
        ],
        [
          "Message",
          "I sold cakes on two Saturdays and for an hour last Tuesday, all this month. This Saturday is still in the same month. I give half my takings to charity and have an email confirming they received my form.",
        ],
      ],
      checks: [
        "I gave the practical answer first.",
        "I counted the short Tuesday session.",
        "I explained why donating half is insufficient.",
        "I distinguished a receipt from permission.",
        "I suggested a clear next step in everyday language.",
      ],
      example:
        "Wait for written permission before opening this Saturday. It would be your fourth trading day this month because even an hour counts. The charity exception only works if you give all the proceeds to a registered charity. The email confirms your form arrived. Ask the market office for its decision today. If it has not arrived by Saturday, postpone the stall.",
      challenge:
        "Your neighbour wants to move to the first Saturday next month. Which facts would you check?",
    },
    {
      id: "seat-file",
      group: "Assessment centre",
      title,
      minutes: 25,
      limit: 350,
      prompt:
        prompt +
        " Use the fictional file below and identify what still needs checking.",
      evidence: [
        ["File note", a],
        ["Update", b],
      ],
      checks: [
        "I produced the requested document for the right reader.",
        "I used evidence from both papers.",
        "I identified the risk to the client.",
        "I distinguished confirmed facts from an open question.",
        "I assigned a next step and explained its urgency.",
      ],
      example,
      challenge,
    },
  ];
}
