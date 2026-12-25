import { series } from "./format.ts";
import { shuffle } from "../types.ts";

type Verdict = [statement: string, reason: string];
function reading(
  slug: string,
  level: number,
  context: string,
  tip: string,
  yes: Verdict,
  no: Verdict,
  unknown: Verdict,
) {
  const labels = ["Supported", "Contradicted", "Cannot tell"];
  return series(
    2,
    slug,
    "Drawing conclusions",
    tip,
    shuffle(
      [0, 1, 2],
      Array.from(slug).reduce(
        (n, c) => Math.imul(n, 31) + c.charCodeAt(0),
        0,
      ) >>> 0,
    ).map((i) => [
      level,
      [yes, no, unknown][i][0],
      [labels[i], ...labels.filter((x) => x !== labels[i])],
      [yes, no, unknown][i][1],
    ]),
    context,
  );
}
export const passages = [
  ...reading(
    "capsule",
    0,
    "The archive seals a time capsule each April. This year it included one map and three letters. A recording was prepared but the panel deferred it to next year.",
    "Separate what was prepared from what was sealed.",
    [
      "This year’s capsule included more letters than maps.",
      "Three letters outnumber one map.",
    ],
    [
      "The panel included the recording in this year’s capsule.",
      "The panel deferred the recording.",
    ],
    [
      "The map was drawn this year.",
      "The date of sealing tells us nothing about when the map was drawn.",
    ],
  ),
  ...reading(
    "retreat",
    1,
    "All retreat visitors booked a room or a tent. Some booked both. Only room bookings included breakfast. Anyone could buy a separate meal voucher.",
    "An included benefit and an optional purchase are different.",
    [
      "At least one visitor who booked a tent also had breakfast included.",
      "Some tent visitors also booked rooms.",
    ],
    ["No room guest booked a tent.", "The two groups overlap."],
    [
      "Every visitor ate breakfast at the retreat.",
      "Access and optional vouchers reveal no actual meal consumption.",
    ],
  ),
  ...reading(
    "exhibit",
    1,
    "A museum borrowed 18 objects. It displayed all but four. Of those four, two were being restored and two were awaiting translation of their labels. The museum opened on schedule.",
    "Account for the objects outside the display.",
    [
      "Fourteen borrowed objects went on display.",
      "Subtract four from eighteen.",
    ],
    [
      "Restoration accounted for all undisplayed objects.",
      "Two awaited label translation.",
    ],
    [
      "The translation team missed an agreed deadline.",
      "There is no date for the translation work.",
    ],
  ),
  ...reading(
    "ceramics",
    2,
    "Every bowl in the final sale survived the kiln. Bowls with a visible crack could enter the sale only after repair. Two repaired bowls entered the sale, one with a glaze blemish. No rule restricts glaze blemishes.",
    "Repair is required for visible cracks but may have other causes.",
    [
      "A bowl with a glaze blemish survived the kiln.",
      "One such bowl was in the sale, and all sale bowls survived.",
    ],
    ["No repaired bowl appeared in the sale.", "Two were explicitly included."],
    [
      "Both repaired bowls had visible cracks before repair.",
      "The repair rule does not identify every reason for repair.",
    ],
  ),
  ...reading(
    "canopy",
    2,
    "A city divided a park into equal east and west halves. Trees cover 40% of the east half and 20% of the west. In the east, half the canopy area lies above paths. Path coverage in the west was not measured.",
    "Use the equal land areas before comparing shares.",
    [
      "Trees cover 30% of the entire park.",
      "With equal halves the average of 40% and 20% is 30%.",
    ],
    [
      "The west half contains more canopy area than the east.",
      "It contains half as much canopy on the same area of land.",
    ],
    [
      "Most of the park’s canopy lies above paths.",
      "Depending on western coverage the total could be above or below half.",
    ],
  ),
  ...reading(
    "pitch",
    2,
    "At a pitch event only shortlisted teams could win. All six university teams were shortlisted, along with three other teams. Four different teams won, each receiving one prize.",
    "Compare the award count with the largest possible non-university group.",
    [
      "A university team won at least one prize.",
      "Only three other teams could have won, so at least one of four was a university team.",
    ],
    [
      "All shortlisted university teams received a prize.",
      "Six university teams could not share four single-team prizes.",
    ],
    [
      "Two of the four winners were university teams.",
      "Between one and four of the winners could be university teams.",
    ],
  ),
  ...reading(
    "relay",
    1,
    "Each parcel enters the north depot before reaching the south depot. Every parcel arriving south before noon leaves the same day. Parcel K left south on Tuesday, exactly one day after reaching that depot.",
    "Ask what an arrival before noon would have forced.",
    [
      "Parcel K arrived at the south depot on Monday.",
      "It arrived one day before Tuesday.",
    ],
    [
      "K arrived south before noon on Monday.",
      "That would have required departure on Monday.",
    ],
    [
      "K arrived at the north depot on Sunday.",
      "The sequence is given, but the transit time is unknown.",
    ],
  ),
  ...reading(
    "cafe",
    1,
    "A café replaced all disposable takeaway cups with returnable cups in May. Customers could also bring their own. The café counted 500 takeaway drinks in June but did not track customers.",
    "The unit counted is a drink.",
    [
      "The café offered returnable cups before June.",
      "The change took place in May.",
    ],
    [
      "In June the café supplied a disposable cup with every takeaway.",
      "It had replaced all its disposable takeaway cups.",
    ],
    [
      "Five hundred different customers bought takeaway drinks in June.",
      "One person could have bought several drinks.",
    ],
  ),
  ...reading(
    "studio",
    2,
    "A recording studio held seven sessions on separate dates in March. Each included a pianist, a guitarist or both. Five sessions included a pianist and four included a guitarist. Musicians could attend repeatedly.",
    "Count appearances of the two roles before counting individuals.",
    [
      "Two sessions featured both piano and guitar.",
      "Five plus four counts nine appearances of roles across seven sessions, leaving two overlaps.",
    ],
    [
      "Four March sessions had guitar without piano.",
      "Two of the four guitar sessions also featured piano.",
    ],
    [
      "The same pianist played at all five piano sessions.",
      "Repeated appearances are allowed but no names are given.",
    ],
  ),
  ...reading(
    "feedback",
    2,
    "A panel asked the same 60 residents a yes-or-no question twice. Forty answered yes in May and 32 answered yes in July. All 60 answered both times.",
    "A net decline need not identify the total number who switched.",
    [
      "At least eight residents moved from yes to no.",
      "The net fall is eight. Any switches the other way require still more yes-to-no changes.",
    ],
    [
      "No resident changed their response between surveys.",
      "The total yes count changed.",
    ],
    [
      "Exactly eight residents changed their response.",
      "Eight could have switched one way, or additional changes could have offset one another.",
    ],
  ),
  ...reading(
    "flat",
    0,
    "Residents may borrow tools free of charge for up to three days. Only residents may borrow. Visitors may attend workshops alongside residents but cannot take tools home.",
    "Compare the two permissions separately.",
    [
      "Workshops can include people who live elsewhere.",
      "Visitors may attend.",
    ],
    ["A visitor may borrow a drill overnight.", "Only residents may borrow."],
    [
      "All workshops are free to attend.",
      "The free provision concerns borrowing tools.",
    ],
  ),
  ...reading(
    "venue",
    2,
    "A venue accepted 30 reservations for one performance, one ticket each. It resold all cancelled tickets exactly once. Six original buyers cancelled. Three final ticket holders did not attend. There were no other admissions.",
    "Track tickets separately from sales and attendance.",
    [
      "Exactly 27 people attended the performance.",
      "Thirty final tickets less three absences gives 27.",
    ],
    [
      "Only 24 tickets were valid after the resales.",
      "All six cancelled tickets were resold, restoring the count to 30.",
    ],
    [
      "All six replacement buyers attended.",
      "The three absences could belong to either group.",
    ],
  ),
  ...reading(
    "tracks",
    3,
    "Every express stops at Kirk or Dale, but never at both. Only services stopping at Dale use platform four. The last express used platform four. Some local trains also stop at Dale.",
    "Trace the direction of the word ‘only’ before applying the exclusive choice.",
    [
      "The last express stopped at Dale.",
      "Using platform four requires a Dale stop.",
    ],
    [
      "The last express called at Kirk.",
      "A Dale express cannot stop at Kirk as well.",
    ],
    [
      "All local trains stopping at Dale use platform four.",
      "Dale is a requirement for using the platform. No converse is given.",
    ],
  ),
  ...reading(
    "residency",
    3,
    "Of 20 applicants, 12 submitted a portfolio and 14 attended an interview. Exactly two did neither. Anyone shortlisted completed both requirements. Seven applicants were shortlisted.",
    "Calculate the number meeting both requirements before using the shortlist figure.",
    [
      "Exactly one applicant completed both requirements without being shortlisted.",
      "Eighteen did at least one, so 12 + 14 − 18 = 8 did both. Seven were shortlisted.",
    ],
    [
      "More than half of the interviewees were shortlisted.",
      "Seven of fourteen is exactly half.",
    ],
    [
      "The remaining qualified applicant withdrew voluntarily.",
      "The reason for omission is unknown.",
    ],
  ),
];
