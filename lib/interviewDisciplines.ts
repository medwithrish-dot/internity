// Original practice scenarios. The slug and position form the saved question
// ID, so append questions rather than renumbering entries already in use.
import { specialisms } from "./specialisms.ts";
import { subjectProblem } from "./subjectProblem.ts";
type Exercise = [prompt: string, reference: string];
export type Discipline = {
  id: string;
  sector: "law" | "engineering";
  name: string;
  technical: Exercise[];
  case: Exercise;
  experience: Exercise;
};

export const disciplines: Discipline[] = [
  {
    id: "law",
    name: "Commercial law",
    sector: "law",
    technical: [
      [
        "An event organiser promises next-day delivery, but its courier offers delivery within three days. What goes in your briefing note?",
        "Compare the two promises on a timeline. Identify orders exposed to the gap and ask about cut-off times, weekend cover and a faster service. Flag the mismatch to your supervisor before anyone commits.",
      ],
      [
        "A software supplier offers a lower price for a three-year commitment. What would you ask the buying team before comparing the offers?",
        "Check likely seat numbers, annual price changes and migration costs. Compare the total spend under both high and low usage. Identify which renewal and exit terms the deal team needs to confirm.",
      ],
      [
        "Two versions of a distribution draft use different definitions of territory. How would you show the commercial effect?",
        "Record version dates and the words that changed. Test both definitions against a real sales channel, such as online orders shipped overseas. Ask the client which markets it expects to serve.",
      ],
    ],
    case: [
      "A retailer can launch on Friday only if a supplier accepts revised service levels today. Your supervisor has 15 minutes. What would you prepare?",
      "Summarise the decision and deadline first. Highlight the disputed service levels, likely operational impact, outstanding approvals and a fallback launch date. Mark assumptions for confirmation.",
    ],
    experience: [
      "Tell me about a time you translated a complicated requirement into a practical choice for someone else.",
      "Give the original requirement, your audience and the decision it affected. Quote a short explanation you used and describe how you checked their understanding.",
    ],
  },
  {
    id: "disputes",
    name: "Dispute resolution",
    sector: "law",
    technical: [
      [
        "An email says a delivery arrived on Tuesday. The warehouse log shows Wednesday. How would you investigate the difference?",
        "Check whether each entry describes dispatch, receipt or data entry. Compare timestamps and reference numbers against the original records. Keep both accounts visible until the discrepancy is resolved.",
      ],
      [
        "An invoice and a credit note appear in a client’s loss schedule. How would you check for double counting?",
        "Match references, dates and amounts to the ledger. Reconcile gross invoices to the credits and payments, showing any unmatched entries separately for the supervisor.",
      ],
      [
        "Three witnesses give the same account, but two relied on one colleague’s notes. How does that affect your evidence map?",
        "Label each statement by source and distinguish direct observation from repetition. Trace any shared source, identify what remains independently supported and look for a contemporaneous record.",
      ],
    ],
    case: [
      "A supplier dispute involves a disputed cancellation date and two thousand messages. How would you build a first chronology before tomorrow’s meeting?",
      "Start with the known events and participants. Follow message threads around the disputed date, link each entry to the underlying record and identify gaps. Explain what the first review has not covered.",
    ],
    experience: [
      "Describe a disagreement where you changed your view after finding stronger evidence.",
      "Name the point of disagreement, your initial view and the evidence that shifted it. Explain how you communicated the change and what the team did next.",
    ],
  },
  {
    id: "corporate-law",
    name: "Corporate transactions",
    sector: "law",
    technical: [
      [
        "A buyer’s list shows 1,000 shares. A spreadsheet lists holdings of 450, 320 and 200. How would you report the difference?",
        "The holdings total 970, leaving 30 unexplained. Check the dates, share classes, transfers and source records. Mark ownership as unresolved rather than assigning the gap to an investor.",
      ],
      [
        "How would you distinguish a missing document from an outstanding approval on a deal checklist?",
        "Separate the status of the decision from the evidence of it. Identify the approver, document owner, latest confirmation and next step. Avoid declaring an item complete without support.",
      ],
      [
        "A target company relies on one distributor for half its revenue. What information would you prioritise in the data room?",
        "Locate the current signed agreement and amendments. Summarise term, renewal, dependency and any consent questions for review. Link the issue to the buyer’s revenue assumptions.",
      ],
    ],
    case: [
      "A new version of a signing pack arrives after directors received the old one. How would you help the deal team regain control?",
      "Notify the lead, compare versions, identify affected pages and confirm the authoritative copy. Track who received which version and ask the lead to confirm how to handle prior signatures.",
    ],
    experience: [
      "When have you kept several people on schedule when one task depended on another?",
      "Show the dependency, how you made ownership visible and what you did when a deadline moved. Finish with a concrete result for the group.",
    ],
  },
  {
    id: "public-law",
    name: "Public law",
    sector: "law",
    technical: [
      [
        "A public fund awards grants using published criteria. The decision log mentions an extra factor. What would you check?",
        "Compare the guidance in force at the decision date with the scoring notes. Identify where the factor appears and whether it affected other applicants. Ask the supervising team to assess the significance.",
      ],
      [
        "A consultation received 80 responses, 60 through one campaign. What can you conclude about support across the whole community?",
        "Describe the responses and the recruitment method. Sixty is 75% of replies, but the sample may omit groups who never heard about the consultation. Separate response counts from population claims.",
      ],
      [
        "A committee minute records a decision without explaining it. How would you prepare a neutral summary?",
        "Record what was decided and cite the minute. Look for supporting papers and contemporaneous reasons. Keep any proposed explanation separate from the recorded facts and flag missing evidence.",
      ],
    ],
    case: [
      "One region saw a draft policy before the final version was circulated. How would you investigate whether the comment process differed between regions?",
      "Build a timeline by region, including draft differences, channels, deadlines and accessible formats. Compare the time to respond and the issues people could address. Summarise discrepancies for review.",
    ],
    experience: [
      "Tell me about a time you included a perspective that was missing from a group decision.",
      "Explain how you noticed the gap, how you sought that input and which part of the final recommendation changed.",
    ],
  },
  {
    id: "civil",
    name: "Civil engineering",
    sector: "engineering",
    technical: [
      [
        "A rectangular courtyard measures 30 m by 18 m. A garden occupies 20% of it. Estimate the paved area and state your assumptions.",
        "The total is 540 m². Multiply by 0.8 for 432 m² of paving. State that the areas do not overlap and that the remaining surface is entirely paved. Check drawings for extra exclusions.",
      ],
      [
        "Two survey teams report the same location at different elevations. What would you compare before treating the difference as movement?",
        "Check the benchmark, units, point identifiers and dates. Compare instrument accuracy with the discrepancy and arrange an independent observation against the same reference.",
      ],
      [
        "A programme includes a five-day survey and a three-day desk study in parallel. A four-day review needs both. What is the earliest finish?",
        "The survey controls the start of the review. Five plus four gives nine working days, assuming both activities start together, resources are available and there are no handover delays.",
      ],
    ],
    case: [
      "A new drawing moves a proposed path across a utility corridor. How would you coordinate the next design review?",
      "Verify drawing revisions and coordinate systems, mark the overlap and identify the affected disciplines. Ask each owner to confirm constraints before the lead compares alternative alignments.",
    ],
    experience: [
      "Tell me about a time a site observation or field measurement changed your team’s plan.",
      "Describe the original assumption, the observation that challenged it and how you verified it. Explain the change you proposed and its effect on the project.",
    ],
  },
  {
    id: "mechanical",
    name: "Mechanical engineering",
    sector: "engineering",
    technical: [
      [
        "In a model, a 30 N force acts perpendicular to a lever 0.4 m from its pivot. What is the moment and what changes if the distance halves?",
        "Multiply force by perpendicular distance. The moment is 12 N·m, falling to 6 N·m at 0.2 m for the same force and angle.",
      ],
      [
        "A test rig takes 500 W and produces 375 W of useful output. What is its efficiency, and where could the difference go?",
        "Divide useful output by input to get 75%. The remaining 125 W could include heating and friction. Check that both measurements cover the same steady operating conditions.",
      ],
      [
        "Two prototype parts share the same nominal dimensions but vary in fit. How would you narrow down the cause?",
        "Compare measured dimensions, tolerances, alignment and temperature across samples. Check the gauge on a reference, then change one variable at a time and record the fit consistently.",
      ],
    ],
    case: [
      "A lighter prototype costs more to manufacture and takes longer to assemble. How would you present the trade-off?",
      "Agree on the performance requirements first. Compare mass saved, production volume, assembly time, unit cost and test results. Explain which missing measurement could change the recommendation.",
    ],
    experience: [
      "Describe a prototype you improved after an unexpected test result.",
      "Show the first design, the result you expected and the measurement you got. Explain the revision and compare a repeat test under the same conditions.",
    ],
  },
  {
    id: "electrical",
    name: "Electrical engineering",
    sector: "engineering",
    technical: [
      [
        "A simulated sensor draws 0.2 A at 5 V for ten minutes. Estimate its power and energy use.",
        "Power is 5 × 0.2 = 1 W. Ten minutes is 600 seconds, giving 600 J, or one sixth of a watt-hour. State the assumption of constant current.",
      ],
      [
        "A data logger records a spike every time another virtual channel switches. How would you distinguish a real event from a measurement artefact?",
        "Compare timestamps, the raw trace and the sampling settings. Reproduce the event with a known input and an independent simulated reference. Isolate one source of variation per trial.",
      ],
      [
        "What does a one-second average hide when a sensor reports a short peak?",
        "A brief peak contributes little to the mean. Compare the raw samples, peak value and duration against the requirement. Check whether the sample rate could capture the event.",
      ],
    ],
    case: [
      "Three modules need 2 W, 4 W and 3 W. The design budget is 10 W. What should a reviewer know beyond the total?",
      "The nominal total is 9 W, leaving 1 W. Identify whether figures are typical or peak, whether loads overlap and whether conversion losses are included. Ask for worst-case data before sign-off.",
    ],
    experience: [
      "Tell me about a measurement you initially distrusted and how you checked it.",
      "State the expected range, what seemed unusual and how you tested the measurement method. Explain what the check allowed you to conclude.",
    ],
  },
  {
    id: "chemical",
    name: "Chemical & process engineering",
    sector: "engineering",
    technical: [
      [
        "A steady packing process receives 120 kg per hour. It sends 96 kg per hour to the main product and the rest to offcuts. What is the offcut rate?",
        "With no accumulation or other outputs, the offcut rate is 120 − 96 = 24 kg per hour. The main product accounts for 80% of the incoming mass.",
      ],
      [
        "A line makes 90 acceptable units out of 100 on Monday and 30 out of 50 on Tuesday. How would you report combined yield?",
        "Combine counts before dividing. There are 120 acceptable units from 150, so the combined yield is 80%. Averaging 90% and 60% gives equal weight to unequal batches.",
      ],
      [
        "A daily mass balance has more recorded output than input. What would you investigate before adjusting the readings?",
        "Check the system boundary, units and measurement times. Compare opening and closing inventory and look for omitted feeds or double-counted internal transfers. Keep the original readings.",
      ],
    ],
    case: [
      "A packaging line has three sequential stages rated at 60, 42 and 55 units per hour. Where would you investigate first?",
      "The second stage limits ideal steady throughput to 42 units per hour. Compare actual cycle times, queues, downtime and rejected units before recommending an investment.",
    ],
    experience: [
      "Describe how you made a repeated process more consistent.",
      "Explain the variation you saw, what you held constant and what changed. Compare results across several runs and mention a remaining limitation.",
    ],
  },
  {
    id: "aerospace",
    name: "Aerospace engineering",
    sector: "engineering",
    technical: [
      [
        "A model has a mass budget of 2.5 kg. Its frame weighs 1.15 kg and two modules weigh 450 g each. What margin remains?",
        "Convert each module to 0.45 kg. The total is 2.05 kg, leaving 0.45 kg or 18% of the original budget. Check whether fixtures and wiring are already included.",
      ],
      [
        "Two simulation runs report different drag estimates for the same geometry. Which inputs would you compare first?",
        "Check units, speed, reference area and fluid properties. Confirm both runs used the same geometry revision and output definition, then compare mesh settings and convergence.",
      ],
      [
        "A component moves from one end of a model towards the centre. Why can its balance change while total mass stays constant?",
        "The centre of mass depends on where each mass sits. Moving a component changes its contribution to the weighted position even though its mass is unchanged.",
      ],
    ],
    case: [
      "A team wants to compare results from a scale model and a computer simulation. How would you plan the comparison?",
      "Choose a common output and reference conditions. Record the scale, test configuration, model assumptions and measurement uncertainty. Identify where scaling limits the conclusions.",
    ],
    experience: [
      "Tell me about a time you had to explain why a model and a test disagreed.",
      "Set out the prediction, the observation and the size of the difference. Explain which assumption you checked first, what changed and what remained uncertain.",
    ],
  },
  {
    id: "systems",
    name: "Systems engineering",
    sector: "engineering",
    technical: [
      [
        "A requirement says the dashboard must load quickly. How would you turn that into a testable statement?",
        "Agree a threshold, a start and end event, workload, hardware and a pass rule. For example, the dashboard could display the first chart within two seconds in 95 of 100 representative trials.",
      ],
      [
        "One subsystem reports elapsed time in seconds and another expects milliseconds. What evidence would demonstrate that their interface works?",
        "Confirm the interface contract. Use a known example such as 1.5 seconds becoming 1,500 milliseconds, then check zero, rounding and the upper range in an end-to-end test.",
      ],
      [
        "The individual modules pass their tests, but an integrated demonstration fails. Where would you look first?",
        "Trace one failing scenario across module boundaries. Compare versions, timing assumptions, input formats and state transitions. Reproduce the smallest failing interaction and add a regression test.",
      ],
    ],
    case: [
      "A customer changes a requirement two days before a demonstration. How would you help decide whether to include it?",
      "Trace the change to affected components, tests and teams. Estimate the work, highlight unresolved assumptions and compare a limited demonstration with a later verified release.",
    ],
    experience: [
      "Give an example of coordinating work across two teams with different definitions of success.",
      "Describe the conflicting definitions, the shared acceptance check you agreed and how you verified the outcome with both teams.",
    ],
  },
  ...specialisms.map((s): Discipline => {
    const [skill, problem, value, method] = subjectProblem(s.id, 42);
    return {
      id: s.id,
      name: s.name,
      sector: s.role,
      technical: [
        [s.question, s.solution],
        [
          skill + ". " + problem,
          method + " = " + Number(value.toFixed(4)) + ". " + s.maths,
        ],
      ],
      case: [
        "Imagine a supervisor has given you this brief. " +
          s.project +
          " What evidence would you collect first and what would you present?",
        s.routine +
          " Describe one assumption you would test and identify the decision it affects.",
      ],
      experience: [
        s.story,
        "Explain your personal contribution, what you checked and how the outcome shaped your approach to " +
          s.focus +
          ".",
      ],
    };
  }),
];
