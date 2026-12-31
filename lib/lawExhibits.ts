import { shuffle, type Random } from "./mockItemsCore.ts";
import type { Case, Brief } from "./lawFinals.ts";

// Each exercise is governed entirely by the fictional file shown in the question.
type Row = [string[], string];
function shortlist(
  r: Random,
  skill: string,
  prompt: string,
  headings: string[],
  rows: [Row, Row, Row, Row],
): Brief {
  // Assign neutral file references after shuffling so no reference hints at the result.
  const ordered = shuffle(rows, r);
  const refs: [string, string, string, string] = ["K", "L", "M", "N"];
  return [
    skill,
    prompt,
    refs,
    ordered.indexOf(rows[0]),
    ordered.map(([, why], i) => refs[i] + " — " + why).join(" "),
    [headings, ...ordered.map(([cells], i) => [refs[i], ...cells])],
  ];
}
function cash(values: [number, number, number, number]) {
  return values.map((x) => "£" + x + "k") as [string, string, string, string];
}
export const serviceCredits: Case = (r) => {
  const threshold = r(15, 25),
    cap = r(7, 12),
    extra = r(2, 4),
    free = r(5, 10);
  const net = cap + extra;
  return [
    "Outage credits",
    `A hosting contract pays £1k per chargeable minute above ${threshold} minutes in each separate outage. Remove planned work first. The credit is capped at £${cap}k per outage. How much should the client claim in total?`,
    cash([cap + extra, cap, net + extra, cap + free + extra]),
    0,
    `North has ${threshold + net} chargeable minutes. Its £${net}k credit is capped at £${cap}k. South has ${threshold + extra}, earning £${extra}k. East hits the threshold exactly. The cap applies separately, so the total is £${cap + extra}k.`,
    [
      ["Outage", "Minutes", "Planned minutes"],
      ["North", String(threshold + net + free), String(free)],
      ["South", String(threshold + extra + free), String(free)],
      ["East", String(threshold + free), String(free)],
    ],
  ];
};
export const evidence: Case = (r) => {
  const day = r(11, 24),
    late = day + 1;
  return shortlist(
    r,
    "Source tracing",
    `A buyer disputes when an order arrived. Accept a date only if two independent first-hand sources place delivery on it. A copy and its original count once. Which file proves delivery on day ${day}?`,
    ["File", "First source", "Second source"],
    [
      [
        [`Gate scan, day ${day}`, `Driver’s own notes, day ${day}`],
        "The gate reader and the driver recorded the same delivery independently.",
      ],
      [
        [`Delivery photo, day ${day}`, "Date copied from that photo"],
        "Both entries trace back to one image.",
      ],
      [
        [`Courier log, day ${day}`, `Invoice issued day ${day}`],
        "An invoice date establishes billing, not receipt.",
      ],
      [
        [`Signed receipt, day ${late}`, `Gate scan, day ${day}`],
        "The two observations disagree on the delivery date.",
      ],
    ],
  );
};
export const corporateVote: Case = (r) => {
  const unit = r(3, 9),
    yes = r(11, 14),
    need = 15 - yes;
  return [
    "Excluded voting rights",
    `A resolution needs support from 75% of all eligible shares, including eligible abstentions in the denominator. Exclude directors’ shares entirely. How many eligible shares must switch from abstaining to supporting for the resolution to pass?`,
    [need * unit, (need + 3) * unit, (need + 1) * unit, 0].map(String) as [
      string,
      string,
      string,
      string,
    ],
    0,
    `Remove the directors’ block from both sides. There are ${20 * unit} eligible shares so support must reach ${15 * unit}. The fund already supplies ${yes * unit}. The gap is ${need * unit} shares. Abstainers already count in the denominator.`,
    [
      ["Holder", "Shares", "Vote"],
      ["Directors", String(4 * unit), "For"],
      ["Fund", String(yes * unit), "For"],
      ["Trust", String(4 * unit), "Against"],
      ["Employees", String((16 - yes) * unit), "Abstain"],
    ],
  ];
};
export const tender: Case = (r) => {
  const min = r(62, 75),
    max = r(40, 70);
  return shortlist(
    r,
    "Tender clarification",
    `A council may correct addition errors only. A bidder must score at least ${min} on quality and charge no more than £${max}k including delivery. Recalculate from the components shown. Which bid qualifies?`,
    ["Bid", "Quality", "Base + delivery", "Issue"],
    [
      [
        [String(min), `£${max - 4}k + £4k`, "Total misadded"],
        "Both thresholds are inclusive and an addition error may be corrected.",
      ],
      [
        [String(min + 4), `£${max - 2}k + £3k`, "None"],
        "Delivery pushes the price £1k over budget.",
      ],
      [
        [String(min - 1), `£${max - 6}k + £2k`, "None"],
        "The lower price cannot offset a failed quality threshold.",
      ],
      [
        [String(min + 1), `£${max - 9}k + unknown`, "Delivery omitted"],
        "Inserting a missing price would change the bid rather than correct arithmetic.",
      ],
    ],
  );
};
export const collateral: Case = (r) => {
  const stock = r(6, 14),
    invoice = r(7, 14),
    drawn = r(5, 10),
    a = 3 * stock + 4 * invoice - drawn;
  return [
    "Borrowing base exclusions",
    "A lender advances 60% against insured stock and 80% against invoices no more than 60 days old. Nothing else counts. After subtracting £" +
      drawn +
      "k already drawn, how much more can the borrower draw?",
    cash([a, a - 4 * invoice, a + 8, a + 17]),
    0,
    `Insured goods support £${3 * stock}k. The invoice exactly 60 days old still supports £${4 * invoice}k. Exclude the older invoice and uninsured goods. Deduct £${drawn}k from £${a + drawn}k to leave £${a}k.`,
    [
      ["Asset", "Value", "Status"],
      ["Stock", "£" + stock * 5 + "k", "Insured"],
      ["Stock", "£15k", "Uninsured"],
      ["Invoice", "£" + invoice * 5 + "k", "60 days"],
      ["Invoice", "£10k", "61 days"],
    ],
  ];
};
export const equityBridge: Case = (r) => {
  const ev = r(90, 140),
    debt = r(20, 35),
    cashFree = r(6, 12),
    held = r(2, 5),
    gap = r(1, 4),
    price = ev - debt + cashFree - gap;
  return [
    "Equity cheque",
    `A buyer agrees an enterprise value of £${ev}m. Subtract debt, add unrestricted cash only and deduct any shortfall against £15m target working capital. What is the price for the shares?`,
    [price, price + held, price + held + gap, price - cashFree].map(
      (v) => "£" + v + "m",
    ) as [string, string, string, string],
    0,
    `Of the cash balance, £${cashFree + held}m − £${held}m = £${cashFree}m is available. Working capital is £${gap}m below target. The price is £${ev}m − £${debt}m + £${cashFree}m − £${gap}m = £${price}m.`,
    [
      ["Completion account", "£m"],
      ["Debt", String(debt)],
      ["Total cash", String(cashFree + held)],
      ["Included restricted cash", String(held)],
      ["Working capital", String(15 - gap)],
    ],
  ];
};
export const cleanRoom: Case = (r) => {
  const months = r(4, 10),
    min = r(5, 9);
  return shortlist(
    r,
    "Information controls",
    `A merger review permits commercial staff to see a summary only if it is at least ${months} months old, combines at least ${min} suppliers and no supplier contributes more than 25%. Which extract can be circulated?`,
    ["Extract", "Age (months)", "Suppliers", "Largest share"],
    [
      [
        [String(months + r(0, 3)), String(min + r(0, 3)), r(20, 25) + "%"],
        "Age and supplier count meet their minimums and the largest share is within the cap.",
      ],
      [
        [String(months + 2), String(min - 1), "25%"],
        "One more contributor is required.",
      ],
      [
        [String(months - 1), String(min + 1), "22%"],
        "The data is one month too recent.",
      ],
      [
        [String(months + 1), String(min + 2), "26%"],
        "One supplier exceeds the concentration limit.",
      ],
    ],
  );
};
export const imageRights: Case = (r) => {
  const day = r(12, 23);
  return shortlist(
    r,
    "Overlapping licences",
    `A producer needs both a photo licence and a caption licence valid on day ${day} for a paid online advert. Dates are inclusive. The table gives each licence’s last valid day. Which package is cleared?`,
    ["Pack", "Photo", "Caption", "Permitted use for both"],
    [
      [
        [String(day), String(day + 2), "All digital ads"],
        "Both rights cover launch day and the intended medium.",
      ],
      [
        [String(day + 1), String(day - 1), "All advertising"],
        "The caption expires before launch.",
      ],
      [
        [String(day - 2), String(day + 3), "All digital ads"],
        "The photo has expired.",
      ],
      [
        [String(day + 2), String(day), "Editorial only"],
        "Both dates work, but editorial use excludes advertising.",
      ],
    ],
  );
};
export const rota: Case = (r) => {
  const min = r(9, 12),
    end = r(19, 22),
    start = end + min - 24,
    max = r(4, 7);
  return shortlist(
    r,
    "Overnight rest",
    `A rota requires at least ${min} hours between shifts and at most ${max} consecutive working days including tomorrow. Each worker finishes today at ${end}:00. Which worker can take the proposed shift tomorrow?`,
    ["Worker", "Days through today", "Start tomorrow"],
    [
      [
        [String(max - 1), start + ":00"],
        "Both the rest interval and the run of days meet their limits exactly.",
      ],
      [[String(max - 2), start - 1 + ":00"], "Rest is an hour short."],
      [
        [String(max), start + 1 + ":00"],
        "Tomorrow would push the run beyond the limit.",
      ],
      [
        [String(max), start - 2 + ":00"],
        "The gap is too short and tomorrow would be an extra day.",
      ],
    ],
  );
};
export const rent: Case = (r) => {
  const floor = r(24, 34),
    cap = floor + 6,
    discount = r(2, 4),
    over = 1;
  return [
    "Rent review sequence",
    `A lease sets the new annual rent to the market figure subject to the floor and ceiling. Then deduct the full works allowance, even if this takes rent below the floor. What rent is payable for year one?`,
    cash([floor - discount, floor, floor - over - discount, floor - over]),
    0,
    `The market figure is £${over}k below the floor. Replace it with £${floor}k before deducting the £${discount}k allowance. The floor is applied only once. That leaves £${floor - discount}k.`,
    [
      ["Item", "£k"],
      ["Market", String(floor - over)],
      ["Floor", String(floor)],
      ["Ceiling", String(cap)],
      ["Works allowance", String(discount)],
    ],
  ];
};
export const deletion: Case = (r) => {
  const days = r(25, 45);
  return shortlist(
    r,
    "Retention exceptions",
    `Under the client’s policy, delete a file when more than ${days} full days have passed since closure. Reopening restarts the clock at the latest closure. An active hold overrides deletion. Which file must be deleted today?`,
    ["File", "Days since first closure", "Days since latest closure", "Hold"],
    [
      [
        [String(days + 4), String(days + r(1, 4)), "Released"],
        "The latest closure is past the limit and the hold has ended.",
      ],
      [
        [String(days + 5), String(days), "None"],
        "Exactly the limit is insufficient.",
      ],
      [
        [String(days + 2), String(days + 2), "Active"],
        "The active hold overrides the clock.",
      ],
      [
        [String(days + 6), String(days - 1), "Released"],
        "The second closure restarted the clock.",
      ],
    ],
  );
};
export const creditor: Case = (r) => {
  const unit = r(3, 10),
    recover = r(2, 4),
    preference = 5 * r(1, 2);
  return [
    "Equal ranking claims",
    `Pay priority costs first. The two remaining creditors share any balance in proportion to their claims. There are no other claims. How much goes to the smaller creditor?`,
    cash([
      2 * recover * unit,
      3 * recover * unit,
      2 * recover * unit + (preference * 2) / 5,
      10 * unit,
    ]),
    0,
    `After priority costs, £${5 * recover * unit}k remains. The smaller creditor holds two fifths of the total claims. Multiply the balance by 2/5 to get £${2 * recover * unit}k. Paying the full claim would leave too little for the other creditor’s share.`,
    [
      ["Estate", "£k"],
      ["Cash", String(5 * recover * unit + preference)],
      ["Priority costs", String(preference)],
      ["Trade claim", String(10 * unit)],
      ["Rent claim", String(15 * unit)],
    ],
  ];
};
export const arbitrator: Case = (r) => {
  const days = r(8, 16);
  return shortlist(
    r,
    "Panel appointment",
    `The parties require a chair who can start by day ${days} inclusive. Prior work for either side requires written clearance from both sides before appointment. No sitting adviser may serve, even with clearance. Who qualifies today?`,
    ["Candidate", "Start day", "Prior role", "Clearance"],
    [
      [
        [String(days - r(0, 3)), "Former adviser", "Both sides"],
        "The former role is cleared and the proposed start is in time.",
      ],
      [
        [String(days - 1), "Sitting adviser", "Both sides"],
        "The current role is an absolute bar.",
      ],
      [
        [String(days - 2), "Former adviser", "Claimant only"],
        "Respondent clearance is still missing.",
      ],
      [
        [String(days + 1), "None", "None"],
        "The appointment would start too late.",
      ],
    ],
  );
};
