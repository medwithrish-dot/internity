import {
  calc,
  option,
  type MockQuestion,
  type Random,
} from "./mockItemsCore.ts";

// Five critical-thinking skills, each taught through four different briefs.
// The contract terms and office rules are invented for the exercise.
export function legalReasoning(r: Random, client: string): MockQuestion[] {
  const files = r(24, 48),
    gap = r(3, 8),
    early = r(3, 7),
    late = r(8, 12);
  const morning = r(4, 9),
    fee = r(12, 25) * 10,
    votes = r(6, 14) * 4;
  const reader = r(0, 1) ? "Morgan" : "Asha";
  const needed = files + gap;
  const reason = (
    family:
      | "Inference"
      | "Assumptions"
      | "Deduction"
      | "Interpretation"
      | "Arguments",
    skill: string,
    brief: string,
    answer: string,
    others: [string, string, string],
    explanation: string,
  ) =>
    option(
      family + " · " + skill,
      client + " — " + brief,
      answer,
      others,
      explanation,
    );
  return [
    reason(
      "Inference",
      "Missing entries",
      `The bundle register lists ${files} signed statements. ${files - gap} have a recorded page count. A blank field can mean either a missing count or an unreadable scan. What can the trainee report?`,
      `${gap} statements need a check before the register gives a complete page total.`,
      [
        `All ${gap} incomplete entries concern unsigned statements.`,
        `Exactly ${gap} scans have to be repeated.`,
        "Every statement has at least one page recorded.",
      ],
      `Subtract ${files - gap} from ${files}. The register identifies ${gap} gaps but gives no breakdown of their causes.`,
    ),
    reason(
      "Inference",
      "Picking a file",
      `In a training file room, ${files} closed matters are indexed by client and ${gap} other closed matters are indexed only by date. Choose one matter uniformly at random from those listed. Which description fits the chance that it is indexed by client?`,
      "More likely than not, with a chance of the opposite.",
      [
        "Certain.",
        "Exactly as likely as the opposite.",
        "Less likely than the opposite.",
      ],
      `Each of the ${needed} matters has the same chance of selection. ${files} is more than half, but the ${gap} date-only matters rule out certainty.`,
    ),
    reason(
      "Inference",
      "Anonymous responses",
      `The team receives ${files} forms about a consultation. ${gap} include objections. A person may file several forms. Which claim follows from these figures?`,
      "At least one person submitted an objection.",
      [
        `Exactly ${gap} people objected.`,
        `At least ${files - gap} people supported the proposal.`,
        "The majority of people took no position.",
      ],
      `There are ${gap} objections, so somebody objected. The register counts forms. One person could file them all and silence need not mean support.`,
    ),
    reason(
      "Inference",
      "Evidence of receipt",
      `An office dashboard shows ${files} messages sent and ${files - gap} delivery acknowledgements, one per acknowledged message. Acknowledgements can be delayed. What is the strongest supported statement?`,
      `Receipt remains unconfirmed for ${gap} messages.`,
      [
        `Exactly ${gap} messages failed to arrive.`,
        "Every addressee has read the message.",
        "All remaining acknowledgements will arrive tomorrow.",
      ],
      `${files} minus ${files - gap} leaves ${gap} with no recorded acknowledgement. The dashboard does not show failure or whether anyone read a delivery.`,
    ),

    reason(
      "Assumptions",
      "Substitution",
      `A partner plans to replace ${morning} hours of paid external review with ${morning} hours of internal work, preserving every check. Which assumption is necessary?`,
      "The required checks can be completed internally within the allocated hours.",
      [
        "The external reviewer charges the same rate on weekends.",
        "Every internal reviewer is more experienced than every external reviewer.",
        "The client expects an earlier closing date.",
      ],
      "If the internal team cannot complete the checks in the time allocated, the proposed substitution fails even if the internal rate is lower.",
    ),
    reason(
      "Assumptions",
      "Reach of a notice",
      `A team will send a change of meeting venue solely through a portal. It assumes that sending this single alert will give all ${files} attendees a way to learn the new address before the meeting. What must it assume?`,
      "Every attendee has a way to access the alert in time.",
      [
        "Every attendee will open the alert twice.",
        "The original invitation was sent through the same portal.",
        "Nobody has visited the new address before.",
      ],
      "Remove timely access for even one attendee and the claim about everyone breaks down. Reading twice or knowing the old address is unnecessary.",
    ),
    reason(
      "Assumptions",
      "Transferring a result",
      `A pilot saved ${gap} minutes per standard lease by importing structured fields. The proposal budgets the same saving on each bespoke lease solely from that import. What does the estimate rely on?`,
      "The bespoke files contain enough usable fields to save that much work.",
      [
        "Every bespoke lease has exactly the same page count.",
        "The department will stop handling standard leases.",
        "The pilot used a randomly chosen day of the week.",
      ],
      "The saving depends on replacing manual work. Without usable fields the mechanism disappears, regardless of page count or the date of the trial.",
    ),
    reason(
      "Assumptions",
      "Capacity forecast",
      `A coordinator books ${morning} back-to-back interviews of ${early * 5} minutes into ${morning * early * 5} minutes. Each interview needs its full slot. What assumption underpins finishing on time?`,
      "No extra time is required between interviews.",
      [
        "Every interview covers the same subject.",
        "Participants all arrive an hour early.",
        "Every interview produces a written agreement.",
      ],
      `The interviews use ${morning} × ${early * 5} = ${morning * early * 5} minutes. Even one additional minute between slots would exceed the available time.`,
    ),

    reason(
      "Deduction",
      "Rule chain",
      `Every overseas file goes to the language desk. Every file at that desk receives a second review. File ${files} received no second review. Assume both rules were followed. What follows?`,
      "The file was not an overseas file.",
      [
        "The file was at the language desk.",
        "No file received a second review.",
        "All domestic files bypass second review.",
      ],
      "An overseas file must reach the desk and therefore receive a second review. The absence of that review rules out this path for the named file.",
    ),
    reason(
      "Deduction",
      "Exclusive routes",
      `A register assigns exactly one route to each file. Amber requires a signed translation. Blue requires a confirmed appointment. Green requires neither. File ${files} lacks a signed translation and its appointment is unconfirmed. Which route must it have?`,
      "Green.",
      ["Blue.", "Amber.", "Either Amber or Blue."],
      "The missing translation rules out Amber. The unconfirmed appointment rules out Blue. Exactly one route applies, which leaves Green.",
    ),
    reason(
      "Deduction",
      "Shared membership",
      `All ${files} urgent matters have a named lead. At least one urgent matter has an external adviser. Which statement must hold?`,
      "Some matters with an external adviser have a named lead.",
      [
        "Every matter with a named lead is urgent.",
        "All urgent matters have an external adviser.",
        "No non-urgent matter has a named lead.",
      ],
      "Take the urgent matter with an external adviser. The first rule gives that same matter a named lead, establishing the overlap without reversing the rule.",
    ),
    reason(
      "Deduction",
      "Order of review",
      `Four steps occupy consecutive slots starting at ${morning}:00. Sign-off immediately follows review. Review takes place after indexing. Dispatch is last. What is the only possible order?`,
      "Indexing, review, sign-off, dispatch.",
      [
        "Review, sign-off, indexing, dispatch.",
        "Indexing, sign-off, review, dispatch.",
        "Indexing, review, dispatch, sign-off.",
      ],
      "Reserve the last slot for dispatch. Review and sign-off must stay together, with indexing earlier. This fixes the first three slots in order.",
    ),

    reason(
      "Interpretation",
      "Rates and counts",
      `One team checked ${files} files and found ${gap} errors. Another checked ${files * 3} files and found ${gap * 2} errors. Each file can have at most one error. Which comparison is accurate?`,
      "The second team recorded more errors but a lower error rate.",
      [
        "The second team recorded fewer errors and a lower error rate.",
        "The two error rates are identical.",
        "The second team recorded twice the error rate.",
      ],
      "The error count doubled while the number of files tripled. Dividing by files reviewed puts the second rate at two thirds of the first.",
    ),
    reason(
      "Interpretation",
      "Median waiting time",
      `Five clients waited ${early}, ${late}, ${late + gap}, ${files} and ${files * 2} minutes, in ascending order. A report claims the median is below ${late + gap + 1} minutes. Which assessment is justified?`,
      `The claim is correct because the central wait is ${late + gap} minutes.`,
      [
        "The claim fails because the longest wait exceeds the threshold.",
        "The claim fails because two clients waited longer than the median.",
        "The median cannot be found without a mean.",
      ],
      "There are five observations. In a sorted list the third separates two shorter waits from two longer ones. Extreme waits do not change that position.",
    ),
    reason(
      "Interpretation",
      "Before and after",
      `A pilot changed both the template and the reviewer. Queries fell from ${needed} to ${files} per 100 drafts. What is the most precise reading of the evidence?`,
      `Queries fell by ${gap} per 100, but this comparison cannot isolate the template’s effect.`,
      [
        "Only the template could have caused the decline.",
        "Only the reviewer could have caused the decline.",
        `The number of queries fell by exactly ${gap}%.`,
      ],
      `The observed difference is ${needed} − ${files} = ${gap} per 100. Two things changed together. A relative percentage fall would use ${needed} as its denominator.`,
    ),
    reason(
      "Interpretation",
      "Combined performance",
      `In a consultation exercise, ${morning * 10} of ${morning * 10} urgent letters and ${morning * 10} of ${morning * 30} ordinary letters met the deadline. What fraction met it overall?`,
      "One half.",
      ["Two thirds.", "One third.", "Three quarters."],
      `Combine counts before finding the fraction. ${morning * 20} of ${morning * 40} were on time. Averaging the two group percentages equally would overweight the smaller group.`,
    ),

    reason(
      "Arguments",
      "Relevance",
      `The only aim of a proposed reminder is to reduce missed appointments. Which finding gives the strongest reason to adopt it?`,
      `A randomised trial across comparable offices recorded ${gap} fewer missed appointments per 100 bookings with the reminder.`,
      [
        "Two directors like the colour of the reminder.",
        "The reminder costs less than printing a booklet.",
        "Clients in a survey preferred shorter engagement letters.",
      ],
      "The randomised comparison measures the precise outcome in similar offices. The other facts concern taste, an unrelated cost or a different document.",
    ),
    reason(
      "Arguments",
      "Evidence against",
      `A team proposes replacing its search index to shorten the time needed to retrieve archived files. Which evidence most directly argues against the change?`,
      `In matched searches of the same archive, the replacement took ${gap} minutes longer on average.`,
      [
        "The replacement has a shorter name.",
        "A different department renewed its current software.",
        "The old index contains more colour-coded tags.",
      ],
      "Matched searches compare speed on the same material. More features or a renewal decision elsewhere do not establish how long retrieval takes.",
    ),
    reason(
      "Arguments",
      "Testing the cause",
      `A manager attributes a ${gap}% drop in errors to a new checklist. Which additional evidence would most weaken that explanation?`,
      "Equivalent teams without the checklist saw the same fall after a shared training day.",
      [
        "The checklist fits on one page.",
        "Most trainees received the checklist by email.",
        "A pilot found fewer errors only in teams using the checklist.",
      ],
      "The same improvement without the checklist points to another plausible cause. A difference confined to users would instead support the manager’s view.",
    ),
    reason(
      "Arguments",
      "Trade-offs",
      `A proposed upload process saves ${gap} minutes at intake. The sole goal is to cut total staff time through final filing. Which objection is most material?`,
      `Timed trials show it adds ${gap + early} minutes of mandatory rechecking per file, with all other stages unchanged.`,
      [
        "A partner prefers filing before lunch.",
        "Other firms use a different name for intake.",
        "The upload screen has an extra tab that nobody needs to open.",
      ],
      `The extra check costs more time than intake saves. Overall staff time rises by ${gap + early} − ${gap} = ${early} minutes per file.`,
    ),

    calc(r, [
      "Voting threshold",
      `At ${client}, the fictional committee rule requires at least 75% of ${votes} eligible votes, including abstentions in the denominator. ${(votes * 3) / 4 - gap} affirmative votes are recorded. How many more are needed?`,
      gap,
      `Compute the minimum first, then subtract affirmative votes. ${votes} × 0.75 − ${(votes * 3) / 4 - gap}`,
      [votes / 4, votes / 4 + gap],
    ]),
    calc(r, [
      "Document sampling",
      `${client} reviews every ${gap}th file starting with file ${gap}. There are ${files * gap + early} consecutively numbered files, starting at 1. How many are selected?`,
      Math.floor((files * gap + early) / gap),
      `Count the complete groups, ignoring any remainder. Round down (${files * gap + early} ÷ ${gap})`,
      [files * gap + early, files - 1],
    ]),
    calc(r, [
      "Shared cost recovery",
      `Under a classroom agreement at ${client}, ${reader} bears ${morning} of ${morning + early} equal shares of a £${fee * (morning + early)} invoice and has already paid £${fee}. How many pounds remain due from ${reader}?`,
      fee * (morning - 1),
      `Find one share, multiply by the allocated shares and deduct the credit. (${fee * (morning + early)} ÷ ${morning + early}) × ${morning} − ${fee}`,
      [fee * morning, fee * early],
    ]),
    calc(r, [
      "Tiered review charges",
      `${client} quotes £${fee} for the first ${early} reviews together and £${gap * 5} for each additional review. What is the total in pounds for ${late} reviews?`,
      fee + (late - early) * gap * 5,
      `Only reviews above the inclusive block cost extra. ${fee} + (${late} − ${early}) × ${gap * 5}`,
      [fee + late * gap * 5, late * gap * 5],
    ]),
  ];
}
