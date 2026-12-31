import { randomFor, shuffle, type MockQuestion } from "./mockItemsCore.ts";
const matters =
  `Bakery acquisition|transfer the brand|a signed trade mark assignment|release the stock payment|a joint inventory certificate|a photograph of the shop sign|the buyer may be unable to use the trading name
Solar farm purchase|draw the acquisition loan|a lender clearance letter|connect to the grid|a network operator permit|a draft credit paper|completion funds may be unavailable
Hotel share sale|release the escrow balance|a joint release instruction|move the hotel bookings|a data migration sign-off|an unsigned funds flow|the seller may dispute the retention
Pharmacy merger|combine buying teams|a competition clearance notice|merge the payrolls|a payroll reconciliation|a filing receipt|the parties may coordinate purchasing too soon
Founder exit|cancel the founder options|a signed surrender deed|release the founder guarantee|a bank discharge letter|an option schedule|the option rights may survive closing
Retail refinancing|close the old facility|a zero balance statement|use the replacement line|a utilisation approval|a repayment forecast|the old lender may still claim interest
Warehouse finance|include stock as collateral|a verified stock report|increase the loan limit|a credit committee resolution|a supplier quote|the borrowing base may be overstated
Project lending|pay the builder|an engineer’s completion certificate|start cash distributions|a reserve account confirmation|a progress photograph|funds may leave before the works qualify
Fleet security|remove a vehicle from security|a lender release|lease a replacement vehicle|a fleet committee approval|a dealer valuation|the buyer may take a vehicle still subject to security
Bond restructuring|extend the maturity|a certified holder vote|pay the consent fee|a verified holder register|a broker’s voting estimate|the original repayment date may still apply
Museum image licence|print the catalogue|a print licence|publish the digital archive|a web rights grant|a scan of the artwork|printed copies may exceed the rights granted
Music festival sponsorship|display the sponsor logo|a brand approval|stream the performance|a broadcast consent|a colour palette|the sponsor may reject the printed banners
Game studio investment|use the contractor code|a signed code licence|ship the console edition|a platform certificate|a repository invitation|the studio may lack rights to the software
Research collaboration|publish the results|a publication clearance|share prototype drawings|a confidentiality undertaking|a conference invitation|publication may disclose confidential findings
Fashion distribution|sell in a new territory|a territorial extension|change the packaging|a packaging approval|a distributor forecast|local sales may breach exclusivity
Logistics outsourcing|move the night team|a signed transfer schedule|start the new rota|a shift consultation record|a headcount estimate|staff may be allocated to the wrong employer
Executive departure|pay the exit sum|a countersigned settlement|publish the departure statement|an agreed press notice|a proposed severance figure|the company may pay before agreement
Factory consultation|announce the final structure|a consultation closure record|recruit for new roles|a staffing budget approval|a provisional organisation chart|the outcome may appear predetermined
Bonus dispute|include deferred awards|a remuneration panel decision|use the corrected targets|an audited performance sheet|a manager’s estimate|the payout may include unauthorised awards
Workplace investigation|interview the complainant|an investigator appointment|circulate the findings|a redaction review|a list of possible investigators|the interview may lack an authorised lead
Office letting|hand over the keys|a completed lease|release the fit-out deposit|a condition survey|an estate agent brochure|occupation may start before terms bind
Brownfield development|start excavation|a remediation sign-off|open the access road|a highways consent|a soil sampling proposal|workers may encounter unresolved contamination
Shopping centre sale|include rental arrears|a certified arrears ledger|transfer tenant deposits|a deposit trustee direction|an occupancy chart|the buyer may overpay for unverified debts
Hotel refurbishment|remove the staircase|a structural approval|reopen the west wing|a safety inspection certificate|an architect’s sketch|the works may damage the structure
Wind farm lease|install the turbines|a landowner works consent|run the export cable|a cable easement|a site visit note|the operator may have to remove installed equipment
Insurance arbitration|add the reinsurer|a joinder order|use the expert report|an expert evidence direction|an invitation to the reinsurer|the award may omit a necessary participant
Shipping dispute|release the cargo|a tribunal release order|sell the damaged goods|a disposal authorisation|a port arrival log|the goods may leave custody too early
Construction claim|add delay damages|an order permitting amendment|rely on the site diary|an authenticity certificate|a proposed revised claim|the tribunal may disregard the new claim
Supply mediation|make a binding offer|a board mandate|circulate the joint note|a mediator clearance|a negotiation range marked draft|the negotiator may exceed their authority
Patent hearing|use the laboratory footage|an admissibility direction|close the hearing to observers|a confidentiality order|a laboratory booking|the panel may exclude the demonstration
Cloud migration|export customer records|a transfer assessment approval|delete the local backup|a restore test report|a hosting invoice|data may cross an unapproved boundary
Loyalty programme|send promotional texts|a verified permission log|merge duplicate accounts|an identity match report|a purchase receipt|customers may receive unwanted promotions
School technology pilot|open pupil accounts|a school authorisation|activate usage tracking|a privacy review sign-off|a list of class sizes|accounts may be created outside the pilot
Incident response|restore public access|a security clearance|issue the incident update|a communications approval|an initial incident alert|the service may reopen with a fault
Archive digitisation|scan restricted files|a records officer permit|publish the index|a disclosure review|a storage manifest|the scan may capture restricted material
Rescue financing|draw emergency cash|a priority agreement|sell surplus machinery|a disposal committee minute|a cash request|the rescue lender may lack agreed priority
Retail administration|honour gift cards|an administrator instruction|reopen the online shop|a payment processor clearance|a customer complaint|cash available to creditors may fall
Supplier workout|extend credit terms|a creditor consent|release a blocked shipment|a payment confirmation|a draft repayment plan|the supplier may still demand immediate payment
Debt conversion|issue replacement shares|a shareholder resolution|cancel the debt notes|a trustee confirmation|a pro forma ownership table|the new shares may lack approval
Factory wind-down|appoint an auctioneer|a signed engagement|distribute the proceeds|a verified distribution schedule|a marketing proposal|the auctioneer may dispute the fee basis
Bus route procurement|shortlist bidders|a signed evaluation record|award the contract|a procurement panel decision|a bidder attendance sheet|a rejected bidder may challenge the ranking
Library outsourcing|transfer equipment|a council asset resolution|close the reading room|a public access plan approval|a draft library budget|public assets may move without authority
Housing grant review|release the grant|an eligibility certificate|approve the final accounts|an independent audit opinion|a grant enquiry|funds may reach an ineligible scheme
Water tariff review|apply new prices|a regulator determination|refund historic charges|a billing correction mandate|a consultation response|the operator may charge an unapproved tariff
Port concession|extend the operating term|a concession variation|introduce overnight fees|a tariff board consent|a visitor survey|operations may continue beyond expiry
Franchise renewal|extend the franchise|a signed renewal|open a second branch|a site allocation letter|a renewal reminder|the right to trade may lapse
Aircraft maintenance|return the aircraft to service|a maintenance release|bill for replacement parts|a parts acceptance record|a repair quotation|the aircraft may return before checks finish
Sports sponsorship|announce the partnership|a launch clearance|sell branded clothing|a merchandising licence|a proposed launch date|the announcement may break an embargo
Charity fundraising|spend restricted donations|a trustee allocation minute|publish donor names|a donor permission register|a fundraising total|the charity may divert ring-fenced funds
Cross-border distribution|appoint a local agent|a diligence clearance|ship controlled goods|an export authorisation|a business card|the distributor may appoint an unvetted intermediary`
    .split("\n")
    .map((row) => row.split("|"));

export function matterQuestion(i: number, k: number): MockQuestion {
  const [name, a, x, b, y, weak, risk] = matters[i];
  const r = randomFor("matter-" + i, k);
  const n = r(4, 12),
    m = r(2, 6),
    start = r(2, 10);
  const branch = r(0, 3);
  function item(
    skill: string,
    prompt: string,
    correct: string,
    others: string[],
    why: string,
    table?: string[][],
  ) {
    const choices = shuffle([correct, ...others], r);
    return {
      skill,
      prompt: name + ". " + prompt,
      choices,
      answer: choices.indexOf(correct),
      explanation: why,
      table,
      technical: true,
    };
  }
  function amount(
    skill: string,
    prompt: string,
    value: number,
    why: string,
    errors: number[],
    table?: string[][],
  ) {
    const wrong = [...new Set([...errors, value + 1, value + 2, value + 3])]
      .filter((v) => v !== value && v >= 0)
      .slice(0, 3);
    return item(skill, prompt, String(value), wrong.map(String), why, table);
  }
  const rules =
    "Under this client’s instructions, you need " +
    x +
    " to " +
    a +
    " and " +
    y +
    " to " +
    b +
    ". ";
  const ledger = [
    ["Proposed step", "Required record"],
    [a, x],
    [b, y],
  ];
  const both = [
    "Neither step",
    "Only the first step",
    "Only the second step",
    "Both steps",
  ];
  const pick = (
    skill: string,
    prompt: string,
    index: number,
    why: string,
    table = ledger,
  ) =>
    item(
      skill,
      prompt,
      both[index],
      both.filter((_, j) => j !== index),
      why,
      table,
    );
  const yesA = !!(branch & 1),
    yesB = !!(branch & 2);
  const who = [
    "the director",
    "the project lead",
    "the client contact",
    "the case manager",
  ][branch];
  const other = ["the analyst", "the assistant", "the supplier", "the trainee"][
    branch
  ];
  switch (k) {
    case 0:
      return pick(
        "Document checks",
        "The records in the table are necessary and sufficient. You hold " +
          (yesA ? x : weak) +
          " and " +
          (yesB ? y : "an unsigned checklist") +
          ". Nothing else is on file. Which steps are cleared?",
        branch,
        (yesA ? "You have " : "You still need ") +
          x +
          ". " +
          (yesB ? "You have " : "You still need ") +
          y +
          ".",
      );
    case 1:
      return item(
        "Client warning",
        rules +
          "The team wants to " +
          a +
          " on the strength of " +
          weak +
          ". Which risk should lead your note?",
        risk,
        [
          matters[(i + 7) % 50][6],
          matters[(i + 17) % 50][6],
          matters[(i + 33) % 50][6],
        ],
        "The proposed evidence is " +
          weak +
          ", whereas the client requires " +
          x +
          ". Without it, " +
          risk +
          ".",
      );
    case 2: {
      const clauses = [
        "Require each document solely for its own step.",
        "Make both documents prerequisites for either step.",
        "Make the first record sufficient for step one and require both for step two.",
        "Require both records for step one but only the second record for step two.",
      ];
      const goal = [
        "Each step must be able to proceed on its own evidence.",
        "Neither step may proceed until the entire file is ready.",
        "The second step alone also needs the first record.",
        "The first step alone also needs the second record.",
      ][branch];
      const one = branch === 0 || branch === 2;
      const two = branch === 0 || branch === 3;
      return item(
        "Drafting scope",
        "The table lists the minimum safeguards. The client adds this instruction. “" +
          goal +
          "” Which clause implements it without extra restrictions?",
        clauses[branch],
        clauses.filter((_, j) => j !== branch),
        "To " +
          a +
          ", require " +
          x +
          (one ? " alone" : " and " + y) +
          ". To " +
          b +
          ", require " +
          y +
          (two ? " alone" : " and " + x) +
          ".",
        ledger,
      );
    }
    case 3:
      return item(
        "Missing evidence",
        rules +
          "The deal room contains " +
          weak +
          " and " +
          y +
          ". Which single request would resolve the outstanding condition?",
        x,
        [weak, y, "a copy of the deal room index"],
        "The second record already lets the team " +
          b +
          ". To " +
          a +
          ", obtain " +
          x +
          ".",
      );
    case 4: {
      const c = start + n,
        d = start + m;
      return amount(
        "Closing sequence",
        "The team can " +
          a +
          " on day " +
          c +
          " and " +
          b +
          " on day " +
          d +
          ". These steps run independently. A joint report is due " +
          m +
          " calendar days after the later step. What is the deadline day number?",
        Math.max(c, d) + m,
        "Use the later of days " +
          c +
          " and " +
          d +
          ", then add " +
          m +
          " days. The deadline is day " +
          (Math.max(c, d) + m) +
          ".",
        [Math.min(c, d) + m, Math.max(c, d), c + d],
      );
    }
    case 5:
      return item(
        "Inference",
        rules +
          "A compliant team has obtained " +
          y +
          ". Nothing tells you whether either action happened. What must be true?",
        "The team has the required evidence to " + b + ".",
        [
          "The team has already taken the second action.",
          "The first action is prohibited.",
          "The first document is missing.",
        ],
        "Possession of " +
          y +
          " satisfies that condition. It cannot establish that the team acted or tell you whether it also holds " +
          x +
          ".",
      );
    case 6:
      return pick(
        "Waiver limits",
        "The client accepts only the exact records listed. A written waiver removes only the " +
          (yesA ? "first" : "second") +
          " requirement. The file contains " +
          (yesB ? (yesA ? y : x) : weak) +
          ". Which steps can proceed if these are the only conditions?",
        yesB ? 3 : yesA ? 1 : 2,
        "The waiver lets you " +
          (yesA ? a : b) +
          ". The other action " +
          (yesB ? "is covered by " : "still requires ") +
          (yesA ? y : x) +
          ".",
      );
    case 7:
      return item(
        "Authority",
        rules +
          "Only " +
          who +
          " can approve a substitute. " +
          other +
          " says " +
          weak +
          " is enough to " +
          a +
          ". What is the best next message?",
        "Ask " + who + " to confirm the substitution before acting.",
        [
          "Tell " + other + " the change has already taken effect.",
          "Proceed and record the change at the end of the matter.",
          "Ask for " + y + " instead.",
        ],
        "Authority to change this condition belongs to " +
          who +
          ". A suggestion alone does not replace " +
          x +
          ".",
      );
    case 8: {
      const delay = r(1, 4),
        end = start + n;
      return amount(
        "Notice period",
        "To " +
          b +
          ", notice must be received by day " +
          end +
          ". Dispatch before noon takes " +
          delay +
          " days. Later dispatch takes one extra day. What is the latest day to send at 15:00?",
        end - delay - 1,
        "15:00 misses the cutoff. Count back " +
          (delay + 1) +
          " days from day " +
          end +
          " to day " +
          (end - delay - 1) +
          ".",
        [end - delay, end, end - delay - 2],
      );
    }
    case 9: {
      const cut = r(1, 5);
      return pick(
        "Document expiry",
        "The team holds both records and checks them on day " +
          n +
          ". Each is valid through its expiry day inclusive. The first expires on day " +
          (yesA ? n : n - cut) +
          " and the second on day " +
          (yesB ? n + cut : n - 1) +
          ". Which actions are supported?",
        branch,
        "For " +
          x +
          " the expiry " +
          (yesA ? "includes" : "precedes") +
          " day " +
          n +
          ". For " +
          y +
          " it " +
          (yesB ? "follows" : "precedes") +
          " that day.",
      );
    }
    case 10: {
      const u = n + m;
      return amount(
        "Review budget",
        "The budget to check " +
          x +
          " is £" +
          u * 100 +
          ". A partner spends " +
          m +
          " hours at £100 per hour. How many complete hours at £60 can a trainee still spend within budget?",
        Math.floor((n * 100) / 60),
        "Subtract £" +
          m * 100 +
          " and divide the remaining £" +
          n * 100 +
          " by £60. Round down to " +
          Math.floor((n * 100) / 60) +
          " complete hours.",
        [Math.ceil((n * 100) / 60), Math.floor((u * 100) / 60), n],
      );
    }
    case 11:
      return item(
        "Conflicting versions",
        "The original brief required " +
          x +
          " to " +
          a +
          ". An unsigned draft permits " +
          weak +
          ". Only amendments signed by both sides are effective. What should the closing checklist show?",
        x,
        [weak, y, "No document required"],
        "An unsigned proposal cannot displace the original requirement. Keep " +
          x +
          " on the checklist until both sides sign a change.",
      );
    case 12: {
      const t = r(1, 3);
      return amount(
        "Parallel work",
        "Obtaining " +
          x +
          " takes " +
          n +
          " days. Obtaining " +
          y +
          " takes " +
          m +
          " days and starts " +
          t +
          " days after the first workstream starts. Both must finish before a two-day review. How many days elapse in total?",
        Math.max(n, m + t) + 2,
        "The workstreams finish after " +
          n +
          " and " +
          (m + t) +
          " days. Add two days to the later finish for " +
          (Math.max(n, m + t) + 2) +
          " days overall.",
        [n + m + t + 2, Math.max(n, m + t), Math.min(n, m + t) + 2],
      );
    }
    case 13: {
      const cutoff = 10 + m;
      const logs = shuffle(["Verified", "Pending", "Verified", "Verified"], r);
      const good = logs
        .map((v, j) => (v === "Verified" && j < 2 ? 1 : 0))
        .reduce<number>((sum, q) => sum + q, 0);
      const rows = logs.map((v, j) => [
        "File " + (j + 1),
        cutoff + j - 2 + ":00",
        v,
      ]);
      return amount(
        "Audit trail",
        "Before the decision to " +
          a +
          " at " +
          cutoff +
          ":00, each branch had to upload " +
          x +
          ". The audit now checks whether the correct document was uploaded strictly before the decision. How many files prove compliance?",
        good,
        "Only files 1 and 2 arrived before " +
          cutoff +
          ":00. Exclude any whose identity is still pending. That leaves " +
          good +
          " verified on-time uploads.",
        [0, 1, 2, 3, 4],
        [["Branch file", "Upload", "Document identity"], ...rows],
      );
    }
    case 14: {
      const overlap = r(1, m - 1),
        total = n + 2 * m;
      return amount(
        "Exception register",
        "Across " +
          total +
          " sites, " +
          n +
          " lack the first record and " +
          m +
          " lack the second. " +
          overlap +
          " lack both. How many sites have both records?",
        m + overlap,
        "The number missing at least one is " +
          n +
          " + " +
          m +
          " − " +
          overlap +
          ". Subtract that union from " +
          total +
          " to leave " +
          (m + overlap) +
          " compliant sites.",
        [m, m - overlap, n + m - overlap],
        ledger,
      );
    }
    case 15:
      return pick(
        "Order of precedence",
        "The signed schedule overrides conflicting checklist entries. It swaps the two required documents in the table. Only " +
          (yesA ? x : y) +
          " has arrived. Which action is now cleared?",
        yesA ? 2 : 1,
        "After the swap, " +
          (yesA ? x : y) +
          " allows the team to " +
          (yesA ? b : a) +
          ". The checklist is subordinate.",
      );
    case 16: {
      const fee = n * 100,
        ret = m * 20;
      return amount(
        "Retention",
        "A £" +
          fee +
          " fee to " +
          b +
          " is subject to a 10% holdback on the full fee. The client already paid £" +
          ret +
          " on account. How many pounds remain payable now, excluding the holdback?",
        fee * 0.9 - ret,
        "Reserve £" +
          fee / 10 +
          " before crediting the £" +
          ret +
          " payment. The amount now due is £" +
          (fee * 0.9 - ret) +
          ".",
        [fee - ret, fee * 0.9, (fee - ret) * 0.9],
      );
    }
    case 17:
      return item(
        "Counterexample",
        "A supervisor claims that every file containing " +
          y +
          " also contains " +
          x +
          ". Which finding disproves that claim?",
        "A file with " + y + " but missing " + x + ".",
        [
          "A file with " + x + " but missing " + y + ".",
          "A file with both records.",
          "A file with neither record.",
        ],
        "To refute the claim, the starting condition must hold while the predicted result fails. The reverse implication is a separate question.",
      );
    case 18: {
      const size = n + m,
        cap = n + 1;
      return amount(
        "Liability cap",
        "Failure to obtain " +
          x +
          " caused two covered losses of £" +
          n +
          "k and £" +
          m +
          "k. Deduct £1k per loss, then apply a single £" +
          cap +
          "k aggregate cap. What is recoverable in £k?",
        Math.min(cap, size - 2),
        "After two deductions the losses total £" +
          (size - 2) +
          "k. Take the lower of this and £" +
          cap +
          "k, giving £" +
          Math.min(cap, size - 2) +
          "k.",
        [size, size - 1, size - 2, cap - 2],
      );
    }
    default:
      return pick(
        "Conditional consent",
        "The records listed are on file. The first step also needs a vote of at least two thirds of all " +
          3 * m +
          " members. The second needs a strict majority of " +
          2 * n +
          " votes cast. The first receives " +
          (2 * m - (yesA ? 0 : 1)) +
          " votes in favour and the second receives " +
          (n + (yesB ? 1 : 0)) +
          ". Which steps pass?",
        branch,
        "To " +
          a +
          " needs at least " +
          2 * m +
          " votes. To " +
          b +
          " needs more than " +
          n +
          ". Equality suffices only on the first test.",
      );
  }
}
export function matterSheet(sheet: number) {
  const offset = sheet - 51;
  const rows = Array.from({ length: 10 }, (_, j) => {
    const skill = (offset + 2 * j) % 20;
    const file = (Math.floor(offset / 2) + 4 * j + 25 * (offset % 2)) % 50;
    return matterQuestion(file, skill);
  });
  return shuffle(rows, randomFor("matter-order", sheet));
}
