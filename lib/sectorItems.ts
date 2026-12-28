import {
  calc,
  option,
  type MockQuestion,
  type Random,
} from "./mockItemsCore.ts";
import { legalReasoning } from "./sectorLegal.ts";
import { engineeringPractice } from "./sectorEngineering.ts";

// Fictional briefs. Each item states the rule to use, including any deadline,
// threshold or exception. No knowledge of a particular jurisdiction is needed.
function law(r: Random, client: string): MockQuestion[] {
  const x = r(16, 44),
    y = r(3, 9),
    extra = r(1, 4),
    rate = r(3, 8);
  const hours = r(2, 6),
    fee = 50 * r(3, 9);
  const signed = x + y,
    checked = x + extra;
  const standard = x * 10,
    urgent = y * 10;
  const time = (h: number, m: number) =>
    String(h).padStart(2, "0") + ":" + String(m).padStart(2, "0");
  const start = r(8, 12),
    minute = r(2, 5) * 10;
  return [
    option(
      "Necessary conditions",
      `${client} only releases a contract once a partner approves it and both parties sign. Of ${x} drafts, ${y} have been released. What must be true?`,
      `At least ${y} drafts have both signatures.`,
      [
        `Exactly ${y} drafts have partner approval.`,
        "Every signed draft has been released.",
        "No unreleased draft has partner approval.",
      ],
      "Each released draft meets both conditions. Other drafts could already meet one or both requirements while waiting for release.",
    ),
    option(
      "Testing assumptions",
      `The team at ${client} wants a document tool costing £${fee} per month. It would save ${hours} hours each month. The proposal says staff time alone will cover the licence. Which assumption does that conclusion need?`,
      `The ${hours} hours saved each month are worth at least £${fee} to the team.`,
      [
        "The tool will eliminate every drafting error.",
        "All other teams would adopt the same system.",
        "Each document will take exactly the same time to process.",
      ],
      "If the saved time is worth less than the licence fee, the stated justification fails. The proposal needs no promise about error rates or adoption elsewhere.",
    ),
    option(
      "Scope of an exception",
      `A draft at ${client} requires prior consent for transfers over £${x}k unless both sender and recipient are group companies. Which transfer definitely requires consent under this rule alone?`,
      `£${x + y}k from a group company to an outside supplier.`,
      [
        `£${x}k from a group company to an outside supplier.`,
        `£${x + y}k between two group companies.`,
        `£${x - y}k between two outside suppliers.`,
      ],
      `A transfer exactly at £${x}k falls below the trigger. The larger external payment is above it and has only one group company, so the exception fails.`,
    ),
    option(
      "Evaluating an argument",
      `${client} is considering weekend appointments solely to reduce the initial wait for advice. Which finding gives the strongest reason to run a pilot?`,
      "A trial with comparable teams cut the wait without reducing weekday capacity.",
      [
        "Several competitors list Saturday opening times on their websites.",
        "A senior colleague prefers answering emails on Sundays.",
        `The firm opened ${x} files last month without any complaints about its reception area.`,
      ],
      "The comparable trial measures the stated objective and checks for lost weekday capacity. Preference and competitor behaviour are less direct evidence.",
    ),
    option(
      "Interpreting a sample",
      `At ${client}, ${x} clients volunteered to review a new engagement letter. All but ${y} found it clearer than the old one. Which claim does the evidence support?`,
      `${x - y} of the volunteers found the new version clearer.`,
      [
        `Exactly ${y} volunteers preferred the old letter.`,
        `Only ${y} clients at the firm struggled with the new wording.`,
        "Changing the letter reduced the number of disputes.",
      ],
      `The survey directly establishes ${x} − ${y} favourable responses. A neutral response is possible, and the survey covered only volunteers.`,
    ),
    option(
      "Conflicting evidence",
      `The disputes team at ${client} closed ${x} matters last quarter and ${x + y} this quarter, yet fewer matters closed per solicitor. Which change could reconcile both statements?`,
      "The number of solicitors grew faster in percentage terms than closures.",
      [
        "The number of solicitors stayed the same.",
        "The number of solicitors fell as closures increased.",
        "Headcount and closures grew by identical percentages.",
      ],
      "Closures per solicitor divide the caseload by headcount. A larger numerator gives a smaller ratio only when the denominator grows proportionally faster.",
    ),
    option(
      "Counterexample",
      `A trainee at ${client} claims every supplier agreement lasting more than ${x} months includes a price review. Which document would disprove the claim?`,
      `A ${x + y}-month supplier agreement with no price review.`,
      [
        `A ${x}-month supplier agreement with no price review.`,
        `A ${x + y}-month lease with no price review.`,
        `A ${x + extra}-month supplier agreement with a price review.`,
      ],
      "A counterexample must meet both conditions in the claim, a supplier agreement and a duration above the threshold, while lacking the promised review.",
    ),
    option(
      "Notice window",
      `A private agreement at ${client} requires a reply within ${hours} hours and 20 minutes of receipt. A request arrives at ${time(start, minute)}. Under the stated rule, what is the latest valid reply time on the same day?`,
      time(start + hours + Math.floor((minute + 20) / 60), (minute + 20) % 60),
      [
        time(start + hours, minute),
        time(start + hours + 1, minute),
        time(
          start + hours + Math.floor((minute + 10) / 60),
          (minute + 10) % 60,
        ),
      ],
      `Add ${hours} full hours to reach ${time(start + hours, minute)}, then add 20 minutes. Carry a full 60 minutes into the next hour.`,
    ),
    calc(r, [
      "Minimum overlap",
      `Of ${2 * x} contracts at ${client}, ${signed} are signed and ${checked} have passed a review. What is the smallest number that could have both attributes?`,
      y + extra,
      `Only ${2 * x - signed} contracts lack signatures. Put as many reviews there as possible. The rest overlap. ${checked} − ${2 * x - signed}`,
      [y, extra, checked],
    ]),
    calc(r, [
      "Fee comparison",
      `${client} compares a £${standard} fixed fee with a £${urgent} base fee plus £10 per document. At how many documents do the two quotes match?`,
      x - y,
      `The variable fees must cover the difference between fixed charges. (${standard} − ${urgent}) ÷ 10`,
      [x, x + y],
    ]),
    calc(r, [
      "Service credit cap",
      `A draft at ${client} offers £${rate * 10} per late delivery, capped at £${rate * 10 * x} per month. Across two months the supplier records ${x + y} and ${y} late deliveries respectively. What total credit in pounds applies?`,
      rate * 10 * (x + y),
      `Cap only the first month. The second month starts afresh. ${rate * 10 * x} + ${rate * 10} × ${y}`,
      [rate * 10 * x, rate * 10 * (x + 2 * y)],
    ]),
    calc(r, [
      "Staged consideration",
      `A transaction at ${client} has a £${x}m price. The terms defer 20% and hold back a further ${rate}% of the original price. What amount in £m is paid at completion?`,
      (x * (80 - rate)) / 100,
      `Both deductions use the original price. ${x} × (100 − 20 − ${rate}) ÷ 100`,
      [x * 0.8, (x * 0.8 * (100 - rate)) / 100],
    ]),
  ];
}

function engineering(r: Random, client: string): MockQuestion[] {
  const n = r(12, 38),
    k = r(3, 9),
    hours = r(2, 7),
    width = r(15, 30);
  const length = width + n,
    target = n * 100,
    tolerance = k * 2;
  return [
    calc(r, [
      "Process bottleneck",
      `At ${client}, every part passes through a cutter rated at ${n + k} parts per hour and a press rated at ${n}. At steady state with no stops, what maximum number can the line finish in ${hours} hours?`,
      n * hours,
      `The slower press limits throughput. ${n} × ${hours}`,
      [(n + k) * hours, (2 * n + k) * hours],
    ]),
    calc(r, [
      "Dimensional tolerance",
      `A trial part at ${client} has a specified length of ${target} ± ${tolerance} micrometres. A reading is ${target - k} micrometres. How many micrometres above the lower limit is it?`,
      k,
      `Subtract the lower limit from the reading. ${target - k} − (${target} − ${tolerance})`,
      [tolerance, 3 * k],
    ]),
    calc(r, [
      "Energy use",
      `A test bench at ${client} draws ${n} kW for ${hours * 60 + 30} minutes. What electrical energy in kWh does it use?`,
      n * (hours + 0.5),
      `Power times elapsed hours gives energy. ${n} × ${hours * 60 + 30} ÷ 60`,
      [n * hours, n * (hours + 1)],
    ]),
    calc(r, [
      "Drawing scale",
      `At ${client}, a dimension measures ${length} mm on a 1 to ${k * 10} scale drawing. What length in metres does it represent?`,
      (length * k) / 100,
      `Scale up to millimetres, then divide by 1,000. ${length} × ${k * 10} ÷ 1,000`,
      [(length * k) / 10, (length * k) / 1000],
    ]),
    calc(r, [
      "Material volume",
      `A rectangular sample made at ${client} measures ${length} cm by ${width} cm by ${k} mm. What is its volume in cubic centimetres?`,
      (length * width * k) / 10,
      `Convert the thickness to centimetres before multiplying. ${length} × ${width} × ${k} ÷ 10`,
      [length * width * k, (length * width * k) / 100],
    ]),
    calc(r, [
      "First-pass yield",
      `${client} checks ${n * 100} parts. ${k}% fail the first inspection and half the failures later pass after rework. How many passed on the first inspection?`,
      n * (100 - k),
      `Exclude all first-pass failures, even those recovered later. ${n * 100} × ${100 - k}%`,
      [n * k, n * (100 - k / 2)],
    ]),
    calc(r, [
      "Volume balance",
      `A test vessel at ${client} holds ${width} litres initially. Each minute ${n} litres enter and ${n - k} litres leave. With enough capacity, what volume in litres remains after ${hours} minutes?`,
      width + k * hours,
      `The vessel gains ${k} litres a minute. ${width} + ${k} × ${hours}`,
      [k * hours, width + n * hours],
    ]),
    calc(r, [
      "Calibration offset",
      `An instrument at ${client} reads ${n + k} units on a ${n}-unit reference. Assuming a constant additive offset, what corrected value corresponds to a reading of ${length} units?`,
      length - k,
      `The instrument reads ${k} units high. Remove the same offset from the new reading. ${length} − ${k}`,
      [length + k, length],
    ]),
    option(
      "Isolating a variable",
      `A prototype at ${client} uses a different material and a new geometry. Its mass fell by ${k}%. Which trial best isolates the effect of the material change on mass?`,
      "Compare old and new materials with identical geometry.",
      [
        "Compare the original with the new prototype again.",
        "Change only the geometry while keeping the material fixed.",
        "Change the geometry again and test a third material.",
      ],
      "Holding geometry fixed leaves material as the difference. Repeating a comparison with two changes still combines their effects.",
    ),
    option(
      "Accuracy and repeatability",
      `At ${client}, ${k} readings of a known ${target}-unit reference all lie between ${target + 8} and ${target + 9} units. The permitted error is two units. Which description fits best?`,
      "The readings cluster closely but all miss the reference tolerance.",
      [
        "The average of these readings must meet the tolerance.",
        "The readings are accurate but vary widely.",
        "The narrow range proves the instrument is correctly calibrated.",
      ],
      "The readings span only one unit, yet even the lowest exceeds the reference by eight. Averaging cannot remove this discrepancy.",
    ),
    option(
      "Parallel capacity",
      `${client} uses two identical machines in parallel, each producing ${n} components an hour. A single shared packing station can process ${2 * n - k} components an hour. What happens at steady state if a third identical machine is added and nothing else changes?`,
      "Packed output stays limited by the packing station.",
      [
        "Packed output increases by exactly 50%.",
        "The packing station can now process three times as many components.",
        "Packed output necessarily falls below one machine's hourly output.",
      ],
      `Two machines already supply ${2 * n} components each hour, above the packing capacity of ${2 * n - k}. More upstream output cannot lift that limit.`,
    ),
    option(
      "Model assumptions",
      `A team at ${client} estimated annual output by multiplying an uninterrupted ${hours}-hour trial rate by every scheduled hour. An independent log shows ${k}% of scheduled hours are lost to maintenance. If the running rate is unchanged, what should the team do?`,
      `Use ${100 - k}% of scheduled hours at the measured rate.`,
      [
        `Use only ${k}% of scheduled hours at the measured rate.`,
        `Reduce the running rate by ${k}% and also remove the maintenance hours.`,
        "Keep the original estimate because maintenance was scheduled.",
      ],
      "The measured rate excludes stoppages. Remove unavailable hours once, leaving the rate during operation unchanged.",
    ),
  ];
}

export function sectorItems(
  role: "law" | "engineering",
  r: Random,
  client: string,
): MockQuestion[] {
  return role === "law"
    ? [...law(r, client), ...legalReasoning(r, client)]
    : [...engineering(r, client), ...engineeringPractice(r, client)];
}
