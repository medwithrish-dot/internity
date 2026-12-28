import type { Course } from "./lessons";
export const engineeringCourses: Course[] = [
  {
    id: "civil",
    title: "Civil engineering",
    summary: "Compare route designs, estimate quantities and plan a programme.",
    group: "Engineering",
    level: "Intermediate",
    practice: [
      "Try engineering questions",
      "/learn/sectors/engineering#practice",
    ],
    steps: [
      {
        title: "Compare routes on a common basis",
        idea: "A shorter route can need a more expensive surface. Convert kilometres into metres before multiplying by width and cost.",
        worked:
          "Route A: 0.4 km × 3 m × £50/m² = £60,000\nRoute B: 500 m × 3 m × £35/m² = £52,500",
        question:
          "A route is 300 m long and 4 m wide. A crossing removes 100 m² of paving. How much paving is needed?",
        options: ["1,100 m²", "1,200 m²", "800 m²"],
        answer: 0,
        why: "Subtract the crossing from the rectangular area. 300 × 4 − 100 = 1,100 m².",
      },
      {
        title: "Allow for material losses",
        idea: "If 10% of deliveries are lost, usable quantity is 90% of the order. Divide the required quantity by the usable fraction.",
        worked: "Required = 180 m³\nOrdered = 180 ÷ 0.90 = 200 m³",
        question: "A model needs 190 m³ with a 5% loss. What should you order?",
        options: ["199.5 m³", "200 m³", "180.5 m³"],
        answer: 1,
        why: "95% of 200 is 190. Adding 5% to 190 leaves a small shortfall.",
      },
      {
        title: "Find the critical path",
        idea: "A dependent task waits for every predecessor. Compare parallel durations using the longest path and explain where a delay matters.",
        worked:
          "Survey 2 days → drawings 6 and permits 8 in parallel → review 3\nTotal = 2 + 8 + 3 = 13 days",
        question:
          "Drawings now take 9 days. What happens to the completion date?",
        options: ["Three days later", "No change", "One day later"],
        answer: 2,
        why: "The new path takes 2 + 9 + 3 = 14 days. Two of the extra days used up spare time.",
      },
    ],
  },
  {
    id: "mechanical",
    title: "Mechanical engineering",
    summary:
      "Trace a rotating drive from the input shaft through losses to output torque.",
    group: "Engineering",
    level: "Intermediate",
    practice: [
      "Try engineering questions",
      "/learn/sectors/engineering#practice",
    ],
    steps: [
      {
        title: "Convert speed to angular velocity",
        idea: "A revolution is 2π radians. Divide revolutions per minute by 60 before using angular velocity in power calculations.",
        worked: "900 rpm = 15 rev/s\nω = 30π rad/s",
        question: "What is 1,500 rpm in radians per second?",
        options: ["25", "50π", "3,000π"],
        answer: 1,
        why: "1,500 ÷ 60 gives 25 revolutions per second. Multiply by 2π.",
      },
      {
        title: "Check a gear ratio",
        idea: "In a pair of meshed gears each contact moves the same number of teeth. The larger driven gear turns more slowly.",
        worked: "Driver 20 teeth, driven 80 teeth\n1,200 × 20/80 = 300 rpm",
        question:
          "A 15-tooth gear at 1,800 rpm drives a 45-tooth gear. Find the output speed.",
        options: ["600 rpm", "900 rpm", "5,400 rpm"],
        answer: 0,
        why: "The speed ratio is 15/45. One driven revolution needs three turns of the driver.",
      },
      {
        title: "Find output torque after losses",
        idea: "Power in watts equals torque in N·m times angular speed in rad/s. Multiply by each efficiency before dividing by the final angular speed.",
        worked:
          "Input 5 kW, efficiency 80%, output 600 rpm\nTorque = 4,000 ÷ (20π) ≈ 63.7 N·m",
        question:
          "A 10 kW input goes through two 90% efficient stages. Output is 300 rpm. Estimate torque.",
        options: ["318 N·m", "286 N·m", "258 N·m"],
        answer: 2,
        why: "Output power is 8,100 W. Divide by 10π rad/s. Using input power ignores both losses.",
      },
    ],
  },
  {
    id: "electrical",
    title: "Electrical engineering",
    summary:
      "Read a circuit model, estimate energy and interpret sampled signals.",
    group: "Engineering",
    level: "Intermediate",
    practice: [
      "Try engineering questions",
      "/learn/sectors/engineering#practice",
    ],
    steps: [
      {
        title: "Combine parallel branches",
        idea: "Branches at the same voltage share current. Add the branch currents to find the total. These are ideal circuit models.",
        worked:
          "12 V across 6 Ω and 12 Ω in parallel\nCurrent = 12/6 + 12/12 = 3 A",
        question: "What equivalent resistance gives the same total current?",
        options: ["18 Ω", "4 Ω", "6 Ω"],
        answer: 1,
        why: "Use voltage divided by total current. 12/3 gives 4 Ω.",
      },
      {
        title: "Budget battery energy",
        idea: "Capacity in ampere-hours times a fixed voltage gives watt-hours. An efficiency below 100% reduces the delivered energy.",
        worked: "12 V × 5 Ah = 60 Wh\n80% delivered = 48 Wh",
        question:
          "An idealised 24 V, 10 Ah store delivers 75% to a 30 W load. How long does it last?",
        options: ["6 h", "8 h", "10 h"],
        answer: 0,
        why: "24 × 10 × 0.75 gives 180 Wh. Divide by 30 W.",
      },
      {
        title: "Choose a sampling rate",
        idea: "For an ideal band-limited signal, sample above twice the highest frequency. Check the available data rate too.",
        worked:
          "3 kHz maximum → above 6,000 samples/s\n8,000 samples/s × 16 bits = 128 kbit/s",
        question:
          "With a 160 kbit/s budget, 16 bits per sample and no overhead, which rate works for 4 kHz?",
        options: ["7 kHz", "12 kHz", "9 kHz"],
        answer: 2,
        why: "9 kHz exceeds 8 kHz and uses 144 kbit/s. The higher option exceeds the budget.",
      },
    ],
  },
  {
    id: "chemical",
    title: "Chemical and process engineering",
    summary: "Use a process boundary to track mass, composition and recovery.",
    group: "Engineering",
    level: "Intermediate",
    practice: [
      "Try engineering questions",
      "/learn/sectors/engineering#practice",
    ],
    steps: [
      {
        title: "Choose the boundary",
        idea: "At steady state with no accumulation, mass entering a process must leave. Mark every external stream before solving.",
        worked: "Input 120 kg/h\nOutput A 45 kg/h\nOutput B 75 kg/h",
        question:
          "A unit receives 80 and 35 kg/h. One outlet carries 25 kg/h. Find the other.",
        options: ["90 kg/h", "100 kg/h", "140 kg/h"],
        answer: 0,
        why: "Total inlet is 115 kg/h. Removing 25 leaves 90 kg/h.",
      },
      {
        title: "Follow one component",
        idea: "When only water leaves a mixture, the dry mass stays fixed. Divide it by the final dry fraction to find total output.",
        worked: "100 kg × 20% = 20 kg dry\nAt 50% dry the product is 40 kg",
        question:
          "200 kg at 30% solids is concentrated to 60%. How much water leaves?",
        options: ["60 kg", "100 kg", "140 kg"],
        answer: 1,
        why: "The 60 kg of solids makes 100 kg of product. The missing 100 kg is water.",
      },
      {
        title: "Account for recycle",
        idea: "Fresh material and returned material form the inlet. State which stream defines a percentage to avoid counting a return twice.",
        worked: "Total inlet F = 120 + 0.2F\n0.8F = 120, so F = 150 kg/h",
        question:
          "90 kg/h is fresh and a quarter of total inlet is returned. Find the returned flow.",
        options: ["22.5 kg/h", "120 kg/h", "30 kg/h"],
        answer: 2,
        why: "The fresh stream is 75% of the total. The inlet is 120 kg/h and the return is 30 kg/h.",
      },
    ],
  },
  {
    id: "aerospace",
    title: "Aerospace engineering",
    summary:
      "Check model scaling, mass distribution and wind tunnel assumptions.",
    group: "Engineering",
    level: "Intermediate",
    practice: [
      "Try engineering questions",
      "/learn/sectors/engineering#practice",
    ],
    steps: [
      {
        title: "Scale area and volume",
        idea: "Similar shapes multiply area by the square of the length ratio and volume by its cube. Similar geometry alone does not establish equivalent flow.",
        worked: "Half scale → area × 1/4, volume × 1/8",
        question: "If span triples, what happens to area for a similar shape?",
        options: ["Triples", "Multiplies by nine", "Multiplies by 27"],
        answer: 1,
        why: "Length and width both triple. The area factor is 3 × 3.",
      },
      {
        title: "Calculate a mass centre",
        idea: "Use one reference point. Add each mass times its position, then divide by the total mass.",
        worked: "2 kg at 10 cm and 3 kg at 30 cm\nCentre = (20 + 90)/5 = 22 cm",
        question:
          "A 4 kg model centred at 30 cm gains 1 kg at 60 cm. Find the new centre.",
        options: ["36 cm", "45 cm", "42 cm"],
        answer: 0,
        why: "The combined moment is 180 kg·cm. Divide by 5 kg and check the answer is nearer 30 cm.",
      },
      {
        title: "Test a drag assumption",
        idea: "For a fixed area and drag coefficient, drag varies with air density and speed squared. Identify which factors actually stayed fixed.",
        worked:
          "Velocity × 1.2 and density × 0.9\nDrag ratio = 1.2² × 0.9 = 1.296",
        question:
          "How does drag change if speed doubles and density halves under this model?",
        options: ["Unchanged", "Four times", "Twice"],
        answer: 2,
        why: "The speed effect is fourfold. Half the density reduces the combined factor to two.",
      },
    ],
  },
  {
    id: "systems-engineering",
    title: "Systems engineering",
    summary:
      "Translate an ambiguous brief into a requirement, a timing budget and a test.",
    group: "Engineering",
    level: "Intermediate",
    practice: [
      "Try engineering questions",
      "/learn/sectors/engineering#practice",
    ],
    steps: [
      {
        title: "Make success measurable",
        idea: "Specify the operating condition, metric and pass rule before choosing a test. Averages can hide rare failures.",
        worked:
          "At 100 requests/s, at least 95 of each 100 replies must arrive within 200 ms.",
        question: "Which observation verifies that requirement for one batch?",
        options: [
          "The mean is 110 ms",
          "96 replies arrived within 200 ms at the stated load",
          "The fastest was 10 ms",
        ],
        answer: 1,
        why: "Count replies inside the limit under the specified load. A mean alone does not give that count.",
      },
      {
        title: "Budget latency",
        idea: "Serial stages add. Concurrent stages that must both finish cost the slower duration plus any coordination overhead.",
        worked: "Setup 12 ms, branches 30 and 50 ms, merge 8 ms\nTotal = 70 ms",
        question:
          "If the first branch improves to 10 ms, how much time is saved?",
        options: ["0 ms", "10 ms", "20 ms"],
        answer: 0,
        why: "The 50 ms branch still determines the finish time.",
      },
      {
        title: "Challenge independence",
        idea: "If either channel suffices, both must fail for the system to fail. Only multiply failure probabilities when independence is justified.",
        worked:
          "2% and 5% independent failure rates\nBoth fail = 0.02 × 0.05 = 0.001",
        question:
          "Two independent channels each fail 10% of the time. What is combined availability if either suffices?",
        options: ["90%", "81%", "99%"],
        answer: 2,
        why: "The probability of both failing is 1%. A shared dependency could make that estimate optimistic.",
      },
    ],
  },
];
