import type { Sector } from "./directory.ts";

type Lesson = [title: string, method: string, example: string];
type Exercise = [
  skill: string,
  prompt: string,
  choices: string[],
  correct: number,
  reason: string,
];
type Account = [title: string, summary: string, url: string];
type Course = {
  title: string;
  intro: string;
  routes: [string, string][];
  lessons: Lesson[];
  exercises: Exercise[];
  accounts: Account[];
  caseStudy: [string, string, string, string];
};

export const courses: Record<Sector, Course> = {
  law: {
    title: "Law",
    intro:
      "Choose a first-year insight, vacation scheme or training contract. Then try a client brief and test five critical thinking skills.",
    routes: [
      [
        "Explore the work",
        "First-year schemes and open days help you test an interest in law. Check whether a non-law student or someone on a four-year course applies in a different year.",
      ],
      [
        "Spend time at a firm",
        "Vacation schemes are short placements. Check the dates, office, supervision and whether the firm assesses you for a training contract during or after the scheme.",
      ],
      [
        "Apply for training",
        "A training contract offers structured work as a trainee. Check whether the employer takes direct applications and when study or exams must be complete. A seat is a period in one team.",
      ],
    ],
    lessons: [
      [
        "Explain why this firm",
        "Find a piece of work by the office you want. Explain the client’s aim, a difficult decision and why your own experience makes you curious about it. Replace any sentence that could describe ten firms.",
        "A sports club negotiating a new venue taught me to ask what happens if a fixture moves. I’d like to understand how the property team balances a landlord’s need for stable income with that kind of uncertainty.",
      ],
      [
        "Read a commercial story",
        "Name the affected client and trace the impact on cash, timing or reputation. Separate verified facts from consequences you expect. Suggest one question for the team.",
        "If a supplier changes from 60-day to 30-day payment terms, the buyer must find cash a month sooner. Ask which invoices are affected and whether customers pay the buyer before those invoices fall due.",
      ],
      [
        "Reason from a passage",
        "An inference weighs how likely a statement is. An assumption is an unstated idea the speaker relies on. A deduction must hold in every possible case. Interpretation asks whether the evidence supports a reading. A strong argument directly addresses an important part of the decision.",
        "Every signed lease was reviewed. A file marked reviewed could still contain an unsigned lease. Reverse the direction of the rule and you have made a new claim.",
      ],
      [
        "Write for a busy reader",
        "Put the decision first. State the evidence, its limit and the next action. For a dispute, build a neutral timeline and mark who said what. Avoid deciding contested points from one account.",
        "The carrier says the parcel arrived on Tuesday. The buyer logged it on Thursday. I’ll request the delivery scan and check whether the reference numbers match before we describe this as a delay.",
      ],
      [
        "Contribute on placement",
        "Confirm the audience, format and deadline. Keep a log of sources and unresolved questions. If a second urgent task arrives, tell both supervisors what you have promised and seek an agreed priority.",
        "I’m finishing the timeline for the noon meeting. I can check the new figures by 2 pm. Is there a particular figure you need sooner so we can agree the order?",
      ],
    ],
    exercises: [
      [
        "Inference",
        "A club randomly selected 100 members from 2,000. Of these, 91 said they preferred evening workshops. Evaluate the claim that most of the club’s members prefer evenings.",
        [
          "Certainly true",
          "Probably true",
          "Insufficient information",
          "Probably false",
          "Certainly false",
        ],
        1,
        "The random sample strongly favours evenings. That makes a majority across the club likely, although we cannot be certain without knowing how the other members feel.",
      ],
      [
        "Recognising assumptions",
        "“Move our drop-in session online so that members who cannot travel can take part.” Does the speaker rely on at least some of those members being able to join online?",
        ["Assumption made", "Assumption not made"],
        0,
        "Imagine none could connect. The proposed change could no longer achieve its stated purpose. It need not work for every member.",
      ],
      [
        "Deduction",
        "Every file that contains a signed agreement is archived. File G is archived. Must it contain a signed agreement?",
        ["Follows", "Does not follow"],
        1,
        "A file can be archived for another reason. A single archived file without an agreement is compatible with the rule and defeats the conclusion.",
      ],
      [
        "Interpretation",
        "In April, 18 of 60 requests were late. In May, 20 of 100 were late. Did the share arriving late fall?",
        ["Yes", "No"],
        0,
        "The late share fell from 30% to 20%. The raw count went up by two because many more requests came in.",
      ],
      [
        "Evaluating arguments",
        "Should a team introduce a second document check? Consider this argument against it. “A pilot doubled the turnaround time and caught no extra errors in 500 comparable files.”",
        ["Weak argument", "Strong argument"],
        1,
        "Both delay and errors matter directly to the proposal. The pilot gives relevant evidence of each, even though rare high-cost errors may warrant further study.",
      ],
      [
        "Deduction",
        "No confidential files enter the open archive. Every file in Box B entered the open archive. Does it follow that none of the files in B were confidential?",
        ["Follows", "Does not follow"],
        0,
        "A confidential file in B would have entered the archive, contradicting the first rule. Both premises are needed.",
      ],
      [
        "Inference",
        "Sixteen of twenty new trainees came from a vacation scheme. Did most people on that scheme receive training offers?",
        ["Yes", "No", "Insufficient information"],
        2,
        "The facts start with trainees. To answer the question you need the total number of scheme participants and how many received offers.",
      ],
      [
        "Recognising assumptions",
        "“Give trainees a checklist to reduce mistakes when files change hands.” Must the speaker believe every handover mistake comes from forgetting a step?",
        ["Assumption made", "Assumption not made"],
        1,
        "A checklist could prevent a few omissions and still be worthwhile. The speaker only needs some scope for improvement, so the word ‘every’ goes too far.",
      ],
      [
        "Interpretation",
        "In a survey sent to 500 staff, 100 responded and 80 favoured extending clinic hours. Does the survey establish that four in five staff support longer hours?",
        ["Supported", "Not supported"],
        1,
        "The figure describes respondents. Without information on the other 400 people, a self-selected group cannot establish the proportion across the whole office.",
      ],
      [
        "Evaluating arguments",
        "Should a library pay for an additional database licence to reduce queues? Consider the argument in favour. “The provider has just redesigned its logo and the website looks more modern.”",
        ["Weak argument", "Strong argument"],
        0,
        "Appearance tells us nothing about waiting times, demand for simultaneous use or value for money. A useful argument would connect an extra licence to one of those outcomes.",
      ],
      [
        "Inference",
        "A register lists only verified attendees of Monday’s seminar. It contains 32 names, including Jordan. Did Jordan attend the seminar?",
        [
          "Certainly true",
          "Probably true",
          "Insufficient information",
          "Probably false",
          "Certainly false",
        ],
        0,
        "Only verified attendees appear on this register, and Jordan appears. The number of attendees is irrelevant to that conclusion.",
      ],
      [
        "Deduction",
        "At least one amended draft is marked confidential. Every confidential draft requires sign-off. Does at least one amended draft require sign-off?",
        ["Follows", "Does not follow"],
        0,
        "Take the amended draft known to be confidential. It must satisfy the sign-off rule. The premises say nothing about how many other amended drafts require sign-off.",
      ],
      [
        "Recognising assumptions",
        "“Send the timetable by email today so every volunteer can see it before tomorrow’s shift.” Is the speaker relying on each volunteer having a way to read the email in time?",
        ["Assumption made", "Assumption not made"],
        0,
        "If even one volunteer had no way to see the email before the shift, the stated purpose would fail. Whether everyone chooses to read it is a separate question.",
      ],
      [
        "Interpretation",
        "The same 12 advisers were measured twice. Average response time fell from six hours to four. Does this show that every adviser became faster?",
        ["Supported", "Not supported"],
        1,
        "An average can fall even if some people slow down. For example, six advisers improving from six to two hours while six stay at six gives an average of four.",
      ],
      [
        "Evaluating arguments",
        "Should a team remove the option of booking by telephone to cut costs? Consider this objection. “A quarter of callers in our pilot could not use the online form and would have lost access.”",
        ["Weak argument", "Strong argument"],
        1,
        "The effect on access is substantial and follows directly from the proposal. A strong objection deserves consideration even if the eventual decision also depends on costs.",
      ],
    ],
    accounts: [
      [
        "Preparing for a trainee scenario",
        "At a virtual law fair, a participant described a Clyde & Co discussion about answering scenarios from a trainee’s perspective. Try saying what you would do, what you would check and when you would involve your supervisor.",
        "https://www.linkedin.com/posts/yaroslava-ivaniuk_day-2-part-2-of-the-legal-cheek-spring-activity-7442541530831011840-oA65",
      ],
      [
        "Two seats at DLA Piper",
        "Mia Tillyard described corporate and property litigation seats, from due diligence reports to disclosure. Practise taking one document and writing two notes, one on deal risk and one on what it proves in a dispute.",
        "https://www.linkedin.com/posts/mia-jasmine-tillyard-476716287_following-an-enjoyable-summer-vacation-activity-7352751848493072385-jnom",
      ],
      [
        "Vacation scheme work at HCR Law",
        "A participant described drafting, research and a mock trial across several teams. Try switching from neutral fact-finding to presenting one side of a dispute.",
        "https://www.linkedin.com/posts/jessica-harvey-219ab2222_i-am-pleased-to-announce-that-i-have-completed-activity-7212138785369714689-rlf_",
      ],
      [
        "Applying to Hogan Lovells",
        "A London summer scheme applicant described an assessment centre and last-minute interview practice with family. Try asking a friend to challenge one claim in your application.",
        "https://www.linkedin.com/posts/larissa-gillham-7b5582224_i-am-delighted-to-share-that-im-going-to-activity-7425919224155480064-ez4G",
      ],
      [
        "From scheme to offer",
        "A Baker McKenzie participant reported receiving a London training contract offer after the summer scheme. Ask how feedback works before assuming the same outcome for another intake.",
        "https://www.linkedin.com/posts/aaliyahlindo_i-am-absolutely-delighted-to-share-that-activity-7221845915194515459-Lb0r",
      ],
    ],
    caseStudy: [
      "A supplier is running late",
      "A retailer needs 5,000 units for Saturday. Its usual supplier now promises 3,000 on Friday and the rest on Monday. A backup can supply 2,000 for an extra £3 each. Each missed sale costs £8 of contribution. Ignore other costs for this exercise.",
      "Write four lines for the supervising solicitor. Compare costs, identify where the decision changes and say what needs checking before the retailer commits.",
      "Covering the gap costs £6,000. At most £16,000 is at risk, so the backup saves £10,000 if all 2,000 sales would be lost. The costs tie at 750 lost sales. Above that, favour the backup once availability and specification are confirmed. Ask the team to check existing purchase commitments and whether the Monday stock could still be sold.",
    ],
  },
  engineering: {
    title: "Engineering",
    intro:
      "Compare student placements and graduate routes, explain design decisions and practise technical problems across six disciplines.",
    routes: [
      [
        "Explore a discipline",
        "Look for insight days, outreach and work experience. Check age, study year and location. Ask how an engineer’s time splits between design, testing, site visits and reports.",
      ],
      [
        "Try a project",
        "Summer internships fit a shorter break. Industrial placements can take an academic year. Check university approval, start dates, location and whether you must return to study.",
      ],
      [
        "Choose a graduate team",
        "Compare specialism, rotations, training and support for professional registration. Check the advertised degree subjects, start date and any site-specific requirements.",
      ],
    ],
    lessons: [
      [
        "Choose a discipline",
        "Civil teams work on infrastructure, mechanical teams on physical systems, and electrical teams on power and electronics. Chemical engineers focus on processes, aerospace engineers on flight systems and systems engineers on how parts interact.",
        "On a new station, civil engineers could examine drainage, electrical engineers the power demand and systems engineers whether the passenger displays still work when one data feed drops.",
      ],
      [
        "Build a project story",
        "State a measurable requirement and your personal contribution. Explain which alternative you rejected and why. Distinguish a simulation, bench measurement and observation in service.",
        "Our target was a 30-second cycle. I timed ten prototype runs and found most delays during reset. Changing the reset sequence cut the median from 36 to 29 seconds. We still needed a longer trial.",
      ],
      [
        "Make a defensible estimate",
        "Write the units next to every number. Convert rates before multiplying, then test your answer against a limit. Show how the estimate changes if one assumption is wrong.",
        "A pump rated at 12 litres per minute would deliver 720 litres in an uninterrupted hour. With 10 minutes idle, use 50 × 12 = 600 litres. Real output also depends on operating conditions.",
      ],
      [
        "Plan a fair test",
        "Change one variable, hold other conditions steady and declare the success criterion first. Repeat the test. Look at the spread as well as the average before recommending a change.",
        "Two prototypes both average 40 seconds. One ranges from 39 to 41 and the other from 31 to 49. If each job must finish within 45 seconds, the second has already missed the target.",
      ],
      [
        "Handle an assessment centre",
        "Agree which constraints are mandatory. Compare options against the same assumptions, invite a challenge and leave time to state the recommendation. Flag unresolved safety questions to the responsible engineer.",
        "Option A costs less but its trial used a smaller load. Let’s set aside that comparison until we have like-for-like results. Can someone check whether the supplier gave us a full-load figure?",
      ],
    ],
    exercises: [
      [
        "Civil · quantities",
        "A rectangular path measures 25 m by 2 m. Its specified depth is 80 mm. What volume does the drawing show before any allowance?",
        ["0.4 m³", "4 m³", "40 m³"],
        1,
        "80 mm is 0.08 m. Multiply 50 m² by 0.08 m to get 4 m³. Any material allowance would be a separate assumption.",
      ],
      [
        "Mechanical · power",
        "An ideal drive does 18 kJ of work in 30 seconds. What is its average output power?",
        ["600 W", "540 W", "6 kW"],
        0,
        "Convert 18 kJ to 18,000 joules. Divide by 30 seconds to get 600 joules per second, or 600 watts.",
      ],
      [
        "Electrical · energy",
        "A device draws 120 W for 15 minutes, then 40 W for 45 minutes. How much energy does it use?",
        ["80 Wh", "160 Wh", "60 Wh"],
        2,
        "The first interval uses 120 × 0.25 = 30 Wh. The second uses 40 × 0.75 = 30 Wh. Add the energy in each interval.",
      ],
      [
        "Chemical · mass balance",
        "A process takes in 120 kg of material per hour. Two measured streams leave at 72 and 40 kg per hour. With no other flows, what happens over three hours?",
        ["24 kg accumulates", "8 kg accumulates", "24 kg is lost"],
        0,
        "The net inflow is 120 − 72 − 40 = 8 kg per hour. Over three hours the mass in the system rises by 24 kg.",
      ],
      [
        "Aerospace · weighted average",
        "A model has 2 kg centred 1 m from its nose and 3 kg centred 2 m from its nose. Where is the overall centre of mass?",
        ["1.5 m", "1.6 m", "1.8 m"],
        1,
        "Divide the sum of mass times distance by total mass. (2 × 1 + 3 × 2) ÷ 5 = 1.6 m. It lies closer to the heavier section.",
      ],
      [
        "Systems · throughput",
        "Three stages in series can handle 48, 32 and 40 units per hour. Which single upgrade increases steady output with enough demand and no losses?",
        [
          "Raise the first to 60",
          "Raise the last to 50",
          "Raise the middle to 38",
        ],
        2,
        "The slowest stage limits output. Improving the middle stage raises the limit to 38 units an hour. Either other upgrade leaves it at 32.",
      ],
      [
        "Testing · uncertainty",
        "A prototype must complete each cycle in 12 seconds or less. Four runs take 9, 10, 11 and 14 seconds. Has the prototype met the stated requirement in this trial?",
        ["Yes, the average passes", "No, one cycle failed"],
        1,
        "The mean is 11 seconds, but the requirement applies to every cycle. Investigate the 14-second run and repeat under documented conditions.",
      ],
      [
        "Civil · scale",
        "A drawing uses a scale of 1 to 250. A path measures 48 mm on the drawing. What length does this represent?",
        ["12 m", "1.2 m", "120 m"],
        0,
        "Multiply 48 mm by 250 to get 12,000 mm, then divide by 1,000 to convert to metres. A scale factor changes a length once, an area twice.",
      ],
      [
        "Mechanical · efficiency",
        "A motor takes 800 W of electrical input. Useful output is 600 W. If output stays constant and efficiency improves to 80%, what is the new input?",
        ["640 W", "750 W", "780 W"],
        1,
        "Efficiency is useful output divided by input. Rearranging gives 600 ÷ 0.8 = 750 W. The saving is 50 W for the same output.",
      ],
      [
        "Electrical · duty cycle",
        "A sensor draws 40 mA while active and 2 mA while idle. It runs for 15 seconds out of every minute. What is its average current?",
        ["10 mA", "21 mA", "11.5 mA"],
        2,
        "It is active for one quarter of the time. Weight both states to get 0.25 × 40 + 0.75 × 2 = 11.5 mA. The idle period still uses power.",
      ],
      [
        "Chemical · blending",
        "A food producer blends 20 kg of syrup containing 30% sugar by mass with 40 kg containing 15%. No material is lost. What is the final sugar percentage?",
        ["20%", "22.5%", "25%"],
        0,
        "The two batches contribute 6 kg of sugar each. There are 12 kg of sugar in 60 kg of blend. Taking a simple mean would give equal weight to unequal batches.",
      ],
      [
        "Aerospace · data analysis",
        "A model travels 300 metres in 20 seconds and returns along the same path in 30 seconds. What is its average speed over the full trip?",
        ["0 m/s", "12.5 m/s", "12 m/s"],
        2,
        "Divide 600 metres travelled by 50 seconds elapsed. The net displacement is zero, so average velocity would be zero. Averaging the two speeds directly would give equal weight to unequal travel times.",
      ],
      [
        "Systems · project timing",
        "A two-day design review precedes two parallel tasks lasting five and three days. A four-day integration test starts once both finish. What is the earliest completion time?",
        ["9 days", "11 days", "14 days"],
        1,
        "Only the longer parallel task controls the start of integration. Add 2 + 5 + 4 = 11 days. The shorter task can slip two days without delaying completion.",
      ],
      [
        "Testing · tolerances",
        "A drawing accepts lengths from 19.95 to 20.05 mm inclusive. A reading is 20.04 mm with a possible measurement error of ±0.03 mm. What can you conclude from this reading alone?",
        [
          "Definitely within tolerance",
          "Definitely outside tolerance",
          "More precise evidence needed",
        ],
        2,
        "The actual length might be anywhere from 20.01 to 20.07 mm. That spans the upper limit, so this reading alone cannot establish conformity. Check the measurement method.",
      ],
      [
        "Project delivery · cost",
        "One design costs £4,000 upfront plus £6 per unit. Another costs £1,000 upfront plus £11 per unit. At what production volume do the total costs match?",
        ["300 units", "600 units", "1,000 units"],
        1,
        "The first design costs £3,000 more upfront but saves £5 per unit. At 600 units each costs £7,600. Above that volume the first design costs less, assuming unit prices stay fixed.",
      ],
    ],
    accounts: [
      [
        "Working with contractors",
        "A process engineering placement student at Boehringer Ingelheim described building confidence through contractor conversations and asking questions. Rehearse a handover that names what you know, what is missing and exactly who can help.",
        "https://www.linkedin.com/posts/liyam-shevon-30331a288_on-friday-i-officially-completed-my-placement-activity-7375602334506332160--2sa",
      ],
      [
        "Performance engineering in Derby",
        "Krish Shah described applying turbine models and using engineering drawings during a Rolls-Royce internship. For your own project, pair one model assumption with something you observed on a physical component. Explain where they diverged.",
        "https://www.linkedin.com/posts/krish5_i-wanted-to-take-a-moment-to-reflect-on-an-activity-7500562121064341504-Gw1L",
      ],
      [
        "Ground engineering at Arup",
        "A London intern described site visits, ground data and calculations. Prepare to connect what you observed to a design decision, including where you sought guidance.",
        "https://www.linkedin.com/posts/loksumhui_wearearup-aruplondon-groundengineering-activity-7495503567127175168-lpJA",
      ],
      [
        "A Rolls-Royce assessment centre",
        "One unsuccessful applicant reflected that a carefully researched presentation still left their understanding unclear. Rehearse explaining your choices when someone interrupts with a follow-up.",
        "https://www.linkedin.com/posts/m-fhm_i-got-rejected-a-few-weeks-back-i-finally-activity-7429552024825790464-Ve-F",
      ],
    ],
    caseStudy: [
      "A production line misses its target",
      "A line must produce 360 good units in an eight-hour shift. It runs at 50 units an hour with 45 minutes of planned downtime. Typically 4% fail inspection. A tooling change could reduce failures to 1%, or better scheduling could recover 20 minutes.",
      "Compare each proposal separately, state whether it meets the target and explain where a trial would add most value.",
      "Baseline expected output is 7.25 × 50 × 0.96 = 348 good units. Tooling alone gives 358.875 expected units, still short. Recovering 20 minutes adds 16 expected good units, reaching 364. Trial the schedule change if the time can be recovered without losing required checks. Four units of headroom is small, so monitor variation across shifts.",
    ],
  },
};
