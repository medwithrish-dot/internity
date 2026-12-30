import { firmCases } from "./firmCases.ts";
import { lawFirm } from "./lawRoutes.ts";
import type { Brief } from "./lawBriefs.ts";
export const profiles = [
  ...firmCases.map((p) => {
    const route = lawFirm(p.name)!.routes[0];
    return {
      ...p,
      url: route.sources[0],
      guide: route.label + " · " + route.application,
    };
  }),
  {
    name: "Clifford Chance",
    revision:
      "Cap the extra payment at £2.5m. This respects the £9.5m ceiling even if the disputed order counts. Ask the deal lead to confirm acceptance before recommending the contingent offer.",
    url: "https://jobs.cliffordchance.com/how-we-hire-london",
    guide:
      "Prepare for a written task linked to a case interview. Keep a record of the assumptions you may have to defend.",
    title: "Purchase price note",
    facts:
      "A buyer can pay £9m now or £7m plus £3m if sales exceed £6m next year. The seller forecasts £6.2m including a cancellable £500k order.",
    task: "Write to the investment committee. Compare both prices under both sales outcomes and propose a check before signing.",
    example:
      "The order moves sales from £5.7m to £6.2m. It could trigger £3m extra consideration. Agree how cancellations affect the test and request customer confirmation.",
    challenge:
      "The buyer can spend at most £9.5m in total. What term would you change?",
  },
  {
    name: "Slaughter and May",
    revision:
      "Track first-time customers separately and compare their later gross profit with the initial sales shortfall and extra wages. Ask analytics to report repeat purchases after 90 days before expanding.",
    url: "https://www.slaughterandmay.com/careers/early-careers/apply/the-interview/",
    guide:
      "Practise written analysis and prepare to discuss an article from more than one perspective.",
    title: "Challenge an editorial",
    facts:
      "An editorial credits longer trading hours for a 12% rise in footfall. The pilot covered six tourist sites in July. Across the same six sites, spending per visitor fell by 15%.",
    task: "Write a briefing for a retailer considering a national rollout. Separate the headline from its financial implications and propose a fair test.",
    example:
      "Revenue fell to 1.12 × 0.85 = 95.2% of baseline, before extra staffing costs. Compare matched stores in the same weeks and measure profit per opening hour.",
    challenge:
      "How would you respond if the board values customer acquisition over immediate sales?",
  },
  {
    name: "Linklaters",
    revision:
      "Only seven months now generate savings of £126,000. The deficit grows to £54,000. Ask procurement to renegotiate the overlap or secure a longer project before switching.",
    url: "https://www.linklaters.com/en/careers/early-careers/your-application",
    guide:
      "For a written case followed by interviews, prepare both a business recommendation and an example of your own judgement.",
    title: "Supplier transition",
    facts:
      "A replacement supplier saves £18,000 per month. Switching costs £120,000. A two-month overlap adds £30,000 per month. Only nine months remain on the project.",
    task: "Draft a decision email for procurement. Savings start immediately. State a break-even point and one reason to switch anyway.",
    example:
      "Nine months save £162,000 against £180,000 of costs. Ten months would break even. A demonstrable fall in expected disruption costs above £18,000 could justify switching.",
    challenge: "What if the overlap also delays savings for two months?",
  },
  {
    name: "A&O Shearman",
    revision:
      "Alert the finance director immediately to the £80,000 gap. Ask the lender to defer its fee and confirm the transfer time in writing. Escalate to the board if funding remains uncertain before the payment cut-off.",
    url: "https://careers.aoshearman.com/en-gb/london-training-contract",
    guide:
      "Use a written outline to rehearse a short commercial case presentation for the London training contract.",
    title: "Funding presentation",
    facts:
      "A cinema group needs £4m on Friday. A lender offers £4m less a 2% fee withheld upfront. A shareholder offers £4.2m for a board seat with a veto over new sites.",
    task: "Prepare speaking notes comparing available cash, control and execution risk. Give the board a fallback.",
    example:
      "The loan delivers £3.92m, leaving an £80,000 gap. Seek a fee deferral or bridge. Limit the veto by time or size before accepting equity.",
    challenge:
      "The shareholder withdraws on Thursday. Who needs an update first and why?",
  },
  {
    name: "Freshfields",
    revision:
      "Record the four calls separately. Ask operations for written confirmation and check the remaining conditions. Until then retain the figure of 30 documented certificates.",
    url: "https://ssl.freshfields.com/uktrainees/ebrochure/files/assets/basic-html/page21.html",
    guide:
      "An earlier trainee brochure describes a short writing exercise. Check the current invitation before choosing a practice format.",
    title: "Correct a client update",
    facts:
      "A draft says all 48 stores can reopen. Thirty have inspection certificates, 12 await inspection and six failed. Marketing has scheduled a national announcement for noon.",
    task: "Replace the draft with a concise internal correction and a separate public sentence. Distinguish evidence from expectation.",
    example:
      "Pause the national claim. Only 30 stores have certificates. Confirm other reopening conditions before naming them publicly. Give operations an owner and time for the next update.",
    challenge:
      "Four more stores pass by phone. What would you need before publishing?",
  },
  {
    name: "Weil",
    revision:
      "Separate the completion and failure outcomes. Count a retained deposit only once on failure and deduct extra delay costs. Ask the deal team whether a failed sale would leave the cash bid available.",
    url: "https://ukrecruiting.weil.com/application-process",
    guide:
      "Use the case study to practise weighing an opportunity against execution risk.",
    title: "Bid comparison",
    facts:
      "An administrator has a £12m cash offer closing in a week and a £14m conditional offer closing in six weeks. Trading costs £350,000 each week. The second buyer still needs financing.",
    task: "Write a comparison for the deal lead, including the maximum value of waiting and a protection to request.",
    example:
      "After trading costs the offers yield £11.65m and £11.9m. The extra £250,000 could disappear with one week of delay. Request proof of funds and a firm deadline.",
    challenge:
      "How would you value a non-refundable deposit if completion fails?",
  },
  {
    name: "Willkie",
    revision:
      "Keep the original 200-account measure and present a separate customer measure. Ask sales to map the merged records across both dates and recalculate both the numerator and denominator consistently.",
    url: "https://www.lawcareers.net/Solicitors/Willkie-Farr-Gallagher-UK-LLP",
    guide:
      "Practise concise written analysis. Check the firm’s latest recruitment information alongside this third-party profile.",
    title: "Reconcile evidence",
    facts:
      "A prospectus draft claims 95% retention. Of 200 starting accounts, 170 renewed, 20 are negotiating and ten left. Sales counted every open negotiation as retained.",
    task: "Write an editorial note explaining which claim the figures support. Offer a replacement sentence and a verification step.",
    example:
      "Confirmed renewals are 85%. The 95% figure assumes all negotiations close. Date the claim and reconcile signed renewals against the original cohort.",
    challenge:
      "Five accounts merged into one customer. How should the denominator be explained?",
  },
  {
    name: "Herbert Smith Freehills Kramer",
    revision:
      "Preserve our footage regardless. Ask the distributor to retain the full recording and confirm time settings. Compare the two timelines before revisiting any settlement figure with the account lead.",
    url: "https://careers.hsfkramer.com/global/en/uk/early-careers/faqs",
    guide:
      "Plan for case and scenario questions by rehearsing how new information changes a decision.",
    title: "Evidence triage",
    facts:
      "A distributor disputes a delivery worth £240,000. Gate footage is overwritten at 16:00. The account manager wants to offer £30,000 today to retain the relationship. A witness is unavailable until tomorrow.",
    task: "Write a timed plan for the supervising associate. Separate preserving records from deciding a commercial response.",
    example:
      "Request preservation and confirmation before 16:00. Keep a log of the source and time. Ask who can approve an offer and what evidence could change its size.",
    challenge:
      "The distributor says it has its own footage. How does that change your priorities?",
  },
];
const normal = (s: string) =>
  s
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]/g, "");
export function writingProfile(company: string) {
  const key = normal(lawFirm(company)?.name ?? company);
  return profiles.find(
    (p) =>
      key.startsWith(normal(p.name)) ||
      (p.name === "Herbert Smith Freehills Kramer" &&
        /^(hsfkramer|herbertsmithfreehills)/.test(key)) ||
      (p.name === "A&O Shearman" && key.startsWith("aoshearman")),
  );
}
export function firmTasks(
  company: string,
  area: string,
  scenario: string,
  reference: string,
): Brief[] {
  const p = writingProfile(company);
  if (!p) return [];
  return [
    {
      id: "firm-case",
      title: p.title,
      group: "Assessment centre",
      limit: 280,
      minutes: 25,
      prompt:
        p.task +
        " Include one question for a colleague specialising in " +
        area +
        ".",
      evidence: [["Case file", p.facts]],
      checks: [
        "Lead with the decision and its immediate consequence.",
        "Use evidence from the file to test the strongest alternative.",
        "Explain how the answer from your specialist could change your advice.",
      ],
      example: p.example,
      challenge: p.challenge,
    },
    {
      id: "firm-update",
      title: "When the facts change",
      group: "Technical",
      limit: 160,
      minutes: 12,
      prompt:
        p.challenge +
        " Write a revised recommendation to the project lead. Explain what still holds, what changes and who should act next.",
      evidence: [
        ["Original file", p.facts],
        ["First assessment", p.example],
      ],
      checks: [
        "Address the new fact in the opening line.",
        "Revisit a specific assumption from the original assessment.",
        "Assign a next step and identify a point to escalate.",
      ],
      example: p.revision,
      challenge:
        "What single missing fact would most change your revised recommendation?",
    },
    {
      id: "firm-analysis",
      title: p.title + " · Extended analysis",
      group: "Technical",
      limit: 900,
      minutes: 55,
      prompt:
        "Write a board paper for the fictional client. Compare the strongest two courses of action before and after the update. Explain where your recommendation depends on an assumption. Include the first question you would put to a " +
        area +
        " specialist and a short action plan. The 900-word budget is for practice.",
      evidence: [
        ["Original instructions", p.facts],
        ["Later development", p.challenge],
      ],
      checks: [
        "Give the board a decision in the opening paragraph.",
        "Compare both options using facts from the file.",
        "Explain the effect of the update and the point at which you would change course.",
        "Give each action an owner and a deadline.",
      ],
      example: p.example + " " + p.revision,
      challenge:
        "Which sentence would you change if this paper were going directly to the counterparty?",
    },
    {
      id: "firm-handover",
      title: "Two matters, one handover",
      group: "Assessment centre",
      limit: 220,
      minutes: 18,
      prompt:
        "A colleague can take one file. Both clients expect an update in an hour. Allocate the work, justify your priority and draft the first line of each update. Keep client details separate.",
      evidence: [
        ["File one", p.facts],
        ["File two · " + area, scenario],
      ],
      checks: [
        "Compare urgency and the cost of delay.",
        "Distinguish the two clients and identify an owner for each action.",
        "Explain what must be checked before committing to an outcome.",
      ],
      example:
        "Points to carry into the two separate updates — " +
        p.example +
        " On the second file, " +
        reference[0].toLowerCase() +
        reference.slice(1),
      challenge:
        "The colleague becomes unavailable. What do you escalate and what can you safely send now?",
    },
  ];
}
