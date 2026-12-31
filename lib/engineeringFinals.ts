import type { Calculation, Random } from "./mockItemsCore.ts";

// The first tag owns the exercise. Other tags identify courses where the
// same physical model applies. Only instantiate cases in the requested pool.
export function engineeringFinals(id: string, r: Random): Calculation[] {
  const direct: Calculation[] = [],
    related: Calculation[] = [];
  function add(tags: string, make: (k: number) => Calculation) {
    const rank = tags.split(" ").indexOf(id);
    if (rank < 0) return;
    const item = make(r(5, 20));
    (rank === 0 ? direct : related).push(item);
  }

  add("mechanical automotive aerospace robotics naval", (k) => [
    "Flywheel coupling",
    `A flywheel of inertia ${2 * k} kg·m² spins at 30 rad/s. A clutch locks it to a stationary wheel of inertia ${k} kg·m². With no external torque, how many joules are lost as heat?`,
    300 * k,
    `Angular momentum gives a shared speed of 30 × 2/3 = 20 rad/s. Use ½Iω² for both energy totals. The loss is ½ × (${2 * k} × 30² − ${3 * k} × 20²)`,
    [900 * k, 600 * k, 500 * k],
  ]);
  add("mechanical automotive materials structural robotics", (k) => [
    "Two-stage suspension",
    `A spring of stiffness ${k} N/mm acts throughout a 12 mm compression. A second spring of stiffness ${2 * k} N/mm in parallel engages only after the first 4 mm. How much work is stored in joules if both start unloaded?`,
    0.136 * k,
    `The second spring compresses only 8 mm. Each spring stores ½kx². Convert N·mm to joules by dividing by 1,000. (½ × ${k} × 12² + ½ × ${2 * k} × 8²) ÷ 1,000`,
    [0.216 * k, 0.072 * k, 0.168 * k],
  ]);
  add("mechanical manufacturing automotive robotics electrical", (k) => [
    "Brake duty cycle",
    `A spindle of inertia ${k} kg·m² slows from 50 to 10 rad/s every 40 s. The drive recovers 30% of the lost energy. The brake absorbs the rest during 4 s of each cycle. How much greater is braking power averaged over those 4 s than over the full cycle, in watts?`,
    189 * k,
    `The brake receives 0.7 × ½ × ${k} × (50² − 10²) = ${840 * k} J per cycle. The two averages differ by ${840 * k} × (1/4 − 1/40)`,
    [210 * k, 21 * k, 270 * k],
  ]);
  add("mechanical energy automotive chemical environmental naval", (k) => [
    "Pump operating point",
    `A pump supplies head H = ${3 * k * k + 8} − Q² metres at Q litres/s. The pipe needs H = 8 + 2Q². At their intersection, what input power in watts drives the 80% efficient pump? Use 1 kg/L and g = 10 m/s².`,
    12.5 * k * (8 + 2 * k * k),
    `Equate heads to get 3Q² = ${3 * k * k}, so Q = ${k} L/s. Each second ${k} kg gains the equivalent of ${8 + 2 * k * k} m of height. Input power is ${k} × 10 × ${8 + 2 * k * k} ÷ 0.8`,
    [10 * k * (8 + 2 * k * k), 25 * k ** 3, 8 * k * (8 + 2 * k * k)],
  ]);

  add("automotive mechanical aerospace robotics naval", (k) => [
    "Braking with a delay",
    `A test cart travels at ${2 * k} m/s. After a 0.5 s delay at that speed it slows uniformly to ${k} m/s over ${3 * k} m. The braking force then halves. What total distance in metres does the cart travel from the start of the delay until it stops? Ignore other forces.`,
    6 * k,
    `The first stage removes three quarters of the kinetic energy. At the same force the remaining quarter would take ${k} m. Half the force doubles that distance. Add delay travel and both braking distances, ${k} + ${3 * k} + ${2 * k}`,
    [5 * k, 4 * k, 7 * k],
  ]);
  add("automotive mechanical structural aerospace", (k) => [
    "Axle load transfer",
    `A vehicle weighs ${5 * k} kN. Its centre of mass sits 1 m ahead of the rear axle and 0.5 m above the road. The wheelbase is 2.5 m. Under braking at 0.4g on level ground, what is the total upward force on the two front wheels in kN? Neglect pitch acceleration and drag.`,
    2.4 * k,
    `The braking force is 0.4 × ${5 * k} kN. It increases the front load by its moment about the centre of mass divided by the wheelbase. Add the static contribution, (${5 * k} × 1 + ${2 * k} × 0.5) ÷ 2.5`,
    [2 * k, 1.6 * k, 2.6 * k],
  ]);
  add("automotive robotics mechanical manufacturing", (k) => [
    "Differential cornering",
    `A car makes a 90° circular turn in 15 seconds. Its rear wheels are 2 m apart, each with radius 0.25 m. Their mean speed over the turn is ${4 * k} rpm. With no slip, how many turns does the outer wheel make?`,
    k + 1,
    `The wheels average ${4 * k} × 15/60 = ${k} turns. The outer wheel follows a quarter circle of radius 1 m greater than the midpoint. Add the extra distance divided by the wheel circumference, ${k} + (2π × 1 ÷ 4) ÷ (2π × 0.25)`,
    [k, k - 1, 2 * k + 2],
  ]);
  add("automotive energy electrical mechanical systems", (k) => [
    "Regenerative power limit",
    `During a ${2 * k} s stop, available mechanical power falls linearly from 80 kW to zero. The generator converts 75% to electricity. The battery accepts at most 30 kW and excess is lost. How many kJ reach the battery?`,
    45 * k,
    `Uncapped electrical power falls from 60 to 0 kW. The cap applies for the first ${k} s. The remaining area under the power curve is triangular. Energy is 30 × ${k} + ½ × 30 × ${k}`,
    [60 * k, 30 * k, 80 * k],
  ]);

  add("civil environmental chemical energy", (k) => [
    "Storm storage",
    `A drained basin starts empty. Inflow rises linearly from zero to ${4 * k} L/s over 60 s then falls linearly to zero over 120 s. The outlet passes up to ${k} L/s whenever water is available. What is the peak stored volume in litres?`,
    202.5 * k,
    `Storage rises only while inflow exceeds the outlet, from 15 s to 150 s. The excess flow forms a triangle of base 135 s and height ${3 * k} L/s. Its area is ½ × 135 × ${3 * k}`,
    [180 * k, 360 * k, 270 * k],
  ]);
  add("civil structural manufacturing environmental materials", (k) => [
    "Earthworks balance",
    `Excavating ${100 * k} m³ of ground produces 25% more volume as loose soil. Screening rejects 12% of the loose volume. Every 5 m³ of usable loose soil compacts to 4 m³ of fill. To place ${120 * k} m³ of compacted fill, how many m³ of ready-screened loose soil must be imported?`,
    40 * k,
    `Work in loose volumes. The site provides ${100 * k} × 1.25 × 0.88 = ${110 * k} m³. The required loose volume is ${120 * k} × 5/4. The import is ${150 * k} − ${110 * k}`,
    [32 * k, 10 * k, 25 * k],
  ]);
  add("civil structural mechanical naval environmental", (k) => [
    "Gate hinge moment",
    `A vertical rectangular gate is ${k} m wide and 3 m deep, with its top hinged at the water surface. Pressure increases linearly from zero there to 30 kPa at its base. A horizontal cable acts 2.5 m below the hinge. What cable tension in kN balances the water moment? The other side is dry.`,
    36 * k,
    `The triangular pressure distribution gives ½ × 30 × 3 × ${k} = ${45 * k} kN acting two thirds of the depth below the hinge. Match moments with the cable, ${45 * k} × 2 ÷ 2.5`,
    [27 * k, 18 * k, 45 * k],
  ]);
  add("civil structural materials manufacturing", (k) => [
    "Layer settlement",
    `Two soil layers compress in series. At ${k} kPa the upper settles 3 mm and the lower 2 mm. Beyond ${2 * k} kPa the upper layer becomes twice as stiff. All other stiffnesses stay constant. What pressure in kPa gives 17 mm total settlement from zero?`,
    4 * k,
    `The first ${2 * k} kPa gives 10 mm. Each further ${k} kPa adds 1.5 + 2 = 3.5 mm. For the last 7 mm add ${k} × 7/3.5 to the threshold, ${2 * k} + ${k} × 7/3.5`,
    [3.4 * k, 4.8 * k, 5 * k],
  ]);

  add("structural civil mechanical aerospace naval", (k) => [
    "Moving axle pair",
    `A simply supported 12 m beam carries two point loads, ${k} kN on the left and ${2 * k} kN on the right, 3 m apart. Both move together across the span. What is the largest bending moment in kN·m directly under the heavier load while both are on the beam? Ignore beam weight.`,
    (121 * k) / 16,
    `Let x be the heavier load’s distance from the left support. Taking moments there gives right reaction ${k}(3x − 3)/12. Multiply by 12 − x to get the moment under that load. The product (x − 1)(12 − x) peaks halfway between its roots. At x = 6.5 the moment is ${k} × 5.5²/4`,
    [7.5 * k, 9 * k, 6.75 * k],
  ]);
  add("structural civil materials mechanical automotive", (k) => [
    "Restrained expansion",
    `A bar of length 2 m has a 0.4 mm gap to a rigid stop. Its far end is fixed. Heating by ${10 * k} °C would extend it by 12 parts per million per °C. Once the gap closes, what compressive stress in MPa develops? Use elastic modulus 200 GPa.`,
    24 * k - 40,
    `Only expansion beyond the gap is restrained. The free strain is ${120 * k} parts per million and the gap accommodates 0.4/2,000 = 200 parts per million. Multiply the remaining strain by the modulus in MPa, 200,000 × (${120 * k} − 200) ÷ 1,000,000`,
    [24 * k, 24 * k + 40, 24 * k - 20],
  ]);
  add("structural civil materials aerospace naval", (k) => [
    "Composite neutral axis",
    `A beam has a bottom layer of area ${3 * k} cm² centred 2 cm above the base. A bonded upper layer has area 12 cm² centred 8 cm above the base and three times the lower layer’s elastic modulus. Under pure bending, how high above the base is the zero-strain axis in cm? Strain varies linearly with height.`,
    (6 * k + 288) / (3 * k + 36),
    `For zero net axial force, weight each layer’s height by area times modulus. The upper layer acts like 36 cm² of the lower material. The weighted height is (${3 * k} × 2 + 36 × 8) ÷ (${3 * k} + 36)`,
    [
      (6 * k + 96) / (3 * k + 12),
      (6 * k + 864) / (3 * k + 108),
      (18 * k + 96) / (9 * k + 12),
    ],
  ]);
  add("structural civil mechanical aerospace robotics", (k) => [
    "Asymmetric tie rods",
    `Two tension rods support a joint carrying ${7 * k} kN vertically down. The left rod rises 3 m for every 4 m left, the right rises 4 m for every 3 m right. What is the tension in the right rod in kN?`,
    5.6 * k,
    `Both triangles have hypotenuse 5. Horizontal balance gives 4L = 3R. Substitute L = ¾R into 3L/5 + 4R/5 = ${7 * k}. The right rod carries ${7 * k} ÷ 1.25`,
    [4.2 * k, 3.5 * k, 8.75 * k],
  ]);

  add("electrical electronics systems robotics automotive", (k) => [
    "Loaded bridge",
    `Two dividers share a ${6 * k} V supply. From positive to ground the first has 2 and 4 Ω, the second 4 and 2 Ω. A 2 Ω link joins the midpoints. How many amperes flow through the link from the first midpoint to the second?`,
    (3 * k) / 7,
    `Without the link the midpoints sit at ${4 * k} and ${2 * k} V. In the equivalent circuit each divider contributes 2 Ω in parallel with 4 Ω, or 4/3 Ω. The difference in open-circuit voltages drives the two equivalent resistances and the link in series. Divide ${2 * k} by (2 + 8/3)`,
    [k, 0.6 * k, 0.25 * k],
  ]);
  add("electrical energy electronics automotive manufacturing", (k) => [
    "Feeder voltage drop",
    `A ${10 * k} V DC supply feeds a constant-power load via a total cable resistance of 2 Ω. The load draws ${8 * k * k} W. Of the two possible operating points, what is the lower cable loss in watts?`,
    2 * k * k,
    `The load voltage is ${10 * k} − 2I. The equation I(${10 * k} − 2I) = ${8 * k * k} has roots ${k} and ${4 * k} A. Use the smaller current for minimum loss, 2 × ${k}²`,
    [32 * k * k, 8 * k * k, 1.28 * k * k],
  ]);
  add("electrical energy manufacturing systems", (k) => [
    "Reactive compensation",
    `A motor takes ${3 * k} kW at 0.6 lagging power factor. A heater in parallel adds ${k} kW at unity power factor. What capacitor rating in kVAr brings the combined load to 0.8 lagging? Use apparent power squared = real power squared + reactive power squared.`,
    k,
    `The motor’s apparent power is ${5 * k} kVA so it draws ${4 * k} kVAr. The total real load is ${4 * k} kW. At the target power factor the apparent power is ${5 * k} kVA and reactive power ${3 * k} kVAr. The capacitor supplies ${4 * k} − ${3 * k}`,
    [1.75 * k, 3 * k, 4 * k],
  ]);
  add("electrical electronics robotics energy automotive", (k) => [
    "Current ripple",
    `A 2 Ω resistor carries +${3 * k} A for one quarter of every cycle and −${k} A for the rest. A 6 Ω resistor in a separate circuit dissipates the same average power on steady DC. What is the magnitude of that DC current in amperes?`,
    k,
    `Average the square of current before multiplying by resistance. The 2 Ω resistor dissipates 2 × (¼ × ${3 * k}² + ¾ × ${k}²) = ${6 * k * k} W. Equate this to 6I² and take √(${6 * k * k}/6)`,
    [0, Math.sqrt(3) * k, 1.5 * k],
  ]);

  add("electronics electrical robotics systems aerospace", (k) => [
    "Sampling a pulse train",
    `A capacitor charges towards ${3 * k} V for one time slot, then discharges towards zero for two slots. Each slot halves its distance from that slot’s target. Once the cycle repeats exactly, what peak voltage in volts does it reach?`,
    (12 * k) / 7,
    `If P is the peak, two discharge slots leave P/4. The next charge gives P = (P/4 + ${3 * k})/2. Rearranging gives P = 4 × ${3 * k} ÷ 7`,
    [1.5 * k, 2 * k, (3 * k) / 7],
  ]);
  add("electronics electrical energy materials", (k) => [
    "Charge sharing",
    `A ${k} μF capacitor at 12 V and a ${2 * k} μF capacitor at 3 V are disconnected from their sources. Their positive terminals are joined through a resistor and their negative terminals joined directly. How much heat in μJ is released by equalisation?`,
    27 * k,
    `Shared charge sets the final voltage at (12 + 2 × 3)/3 = 6 V. Subtract the final ½CV² from the initial sum. In μJ this is ½ × ${k} × (12² + 2 × 3² − 3 × 6²)`,
    [54 * k, 81 * k, 40.5 * k],
  ]);
  add("electronics systems robotics manufacturing aerospace nuclear", (k) => [
    "Quantiser boundaries",
    `A sensor with input x mV gives output 3x + 2 mV. A converter reports the integer part of output divided by 8 mV. If it reports ${3 * k + 1}, what is the largest whole-number input in mV consistent with that reading? Ignore clipping.`,
    8 * k + 4,
    `The output must be at least ${24 * k + 8} and strictly below ${24 * k + 16} mV. Thus x < (${24 * k + 16} − 2)/3. The largest admissible integer is the integer part of (${24 * k + 16} − 2)/3`,
    [8 * k + 2, 8 * k + 5, 8 * k + 3],
  ]);
  add("electronics electrical systems robotics", (k) => [
    "Amplifier clipping",
    `An ideal gain-of-three amplifier clips at ${6 * k} mV. Its input ramps uniformly from zero to ${3 * k} mV then back to zero. What is the mean output voltage over a cycle in mV?`,
    4 * k,
    `Each half-cycle has the same mean. The output climbs for two thirds of a half-cycle and stays flat for one third. Weight the two means, (2/3) × ${3 * k} + (1/3) × ${6 * k}`,
    [4.5 * k, 3 * k, 5 * k],
  ]);

  add(
    "systems manufacturing electronics electrical robotics aerospace nuclear",
    (k) => [
      "Voter diagnosis",
      `Three independent sensors each fail on ${k}% of tests. A controller trips if at least two fail. Given a trip, on what percentage of occasions have all three failed?`,
      (100 * k) / (300 - 2 * k),
      `Write p = ${k}/100. There are three ways to lose exactly two sensors, so P(trip) = 3p²(1 − p) + p³. All three fail with probability p³. Cancel p² in the conditional percentage to obtain 100 × ${k} ÷ (300 − 2 × ${k})`,
      [k, k ** 3 / 10000, (100 * k) / (300 - 3 * k)],
    ],
  );
  add("systems electronics robotics manufacturing aerospace", (k) => [
    "Pipeline stalls",
    `A three-stage pipeline takes 2, 5 and 3 ms per stage. Each stage handles one item at a time. After every group of four items, the middle stage pauses for 6 ms before the next group. Starting empty with ${4 * k} items ready, when does the last one finish in ms? Buffers are unlimited.`,
    26 * k - 1,
    `The middle stage sets the pace. It starts after 2 ms and has ${k - 1} pauses before the last group finishes. Include the final 3 ms drain, 2 + ${4 * k} × 5 + ${k - 1} × 6 + 3`,
    [26 * k + 5, 20 * k + 5, 26 * k - 4],
  ]);
  add("systems electronics robotics aerospace naval", (k) => [
    "Bounded retransmission",
    `A message takes ${k} ms per attempt. Each attempt fails independently with probability 0.2. After a failure the link waits 5 ms before retrying. It stops on success or after three attempts, with no final wait. What is the mean elapsed time per message in ms?`,
    1.24 * k + 1.2,
    `The first attempt always happens. The second and third have probabilities 0.2 and 0.04, each adding a wait and an attempt. The mean is ${k} + (0.2 + 0.04) × (${k} + 5)`,
    [1.24 * k, 1.25 * k + 1.25, 1.2 * k + 1],
  ]);
  add("systems manufacturing electronics robotics nuclear energy", (k) => [
    "Parallel test completion",
    `Two tests start together. Each independently takes ${k} minutes with probability 0.6 or ${3 * k} minutes otherwise. If exactly one takes the longer time, a further ${k} minutes is spent comparing results after both end. What is the expected total time in minutes?`,
    2.76 * k,
    `Both finish early with probability 0.36. One is slow with probability 2 × 0.6 × 0.4 = 0.48. Both are slow with probability 0.16. Weight those three durations, 0.36 × ${k} + 0.48 × ${4 * k} + 0.16 × ${3 * k}`,
    [2.28 * k, 1.8 * k, 2.52 * k],
  ]);

  add("robotics mechanical automotive manufacturing systems", (k) => [
    "Differential drive",
    `A robot’s left wheel rolls at ${2 * k} cm/s and its right at ${3 * k} cm/s. Their centres are ${4 * k} cm apart. Both speeds remain constant without slip. After 2π seconds, what is the straight-line displacement of the axle midpoint in cm?`,
    Math.sqrt(2) * 10 * k,
    `The turn rate is the speed difference divided by track width, ${k}/${4 * k} rad/s. This gives a quarter turn. Midpoint speed is ${2.5 * k} cm/s so the turn radius is ${10 * k} cm. The chord is √(${10 * k}² + ${10 * k}²)`,
    [10 * k, 5 * k * Math.PI, 20 * k],
  ]);
  add("robotics aerospace mechanical structural manufacturing", (k) => [
    "Two-link reach",
    `A planar arm has links ${3 * k} cm and ${4 * k} cm long. The second link points 120° anticlockwise from the forward direction of the first. A tool extends the second link straight ahead by ${k} cm. How far is the tool tip from the fixed base in cm?`,
    Math.sqrt(19) * k,
    `The second reach is ${5 * k} cm. The internal elbow angle is 180° − 120° = 60°. The cosine rule gives √(${3 * k}² + ${5 * k}² − 2 × ${3 * k} × ${5 * k} × 0.5)`,
    [7 * k, Math.sqrt(13) * k, Math.sqrt(34) * k],
  ]);
  add("robotics automotive mechanical manufacturing aerospace", (k) => [
    "Motion profile",
    `A carriage must move ${3 * k + 10} m from rest to rest as quickly as possible. Speed is capped at ${k} m/s. It can accelerate at ${k} m/s² and brake at ${k / 2} m/s². How many seconds does the trip take?`,
    4.5 + 10 / k,
    `Reaching top speed takes 1 s and braking takes 2 s. Together they cover 3 × ${k}/2 m at half top speed on average. Cruise for the remaining distance, 1 + 2 + (${3 * k + 10} − ${1.5 * k})/${k}`,
    [3 + 10 / k, 4 + 10 / k, 6 + 10 / k],
  ]);
  add("robotics systems electronics electrical manufacturing", (k) => [
    "Feedback with bias",
    `A stage targets ${8 * k} mm from zero. Each step it moves half the difference between target and measured position. The sensor always reads ${k} mm too high. Starting at zero, how far short of the true target in mm is the stage after four steps?`,
    (23 * k) / 16,
    `The controller effectively targets ${7 * k} mm. Four steps leave 1/16 of that distance. Add the bias to recover the true shortfall, ${k} + ${7 * k}/16`,
    [0.5 * k, k, (7 * k) / 16],
  ]);

  add("chemical manufacturing environmental materials energy", (k) => [
    "Recycle and purge",
    `A line receives ${7 * k} kg/h of fresh feed. Each pass converts 40% of its inlet to product. A separator removes all product and returns 75% of the unconverted feed. The rest is discarded. At steady state, how many kg/h of product leave?`,
    (56 * k) / 11,
    `Of every kg entering the line, 0.6 × 0.75 = 0.45 kg returns. Fresh feed makes up the other 55% of the inlet. Multiply the total inlet by the conversion fraction, 0.4 × ${7 * k} ÷ 0.55`,
    [2.8 * k, 7 * k, 4.06 * k],
  ]);
  add("chemical environmental materials manufacturing", (k) => [
    "Crystal yield",
    `A solution of mass ${100 * k} kg contains 30% dissolved salt by mass. After ${20 * k} kg of water evaporates, pure salt crystals separate. The remaining liquid is then 20% salt by mass. How many kilograms of crystals formed?`,
    17.5 * k,
    `The ${50 * k} kg of water left is 80% of the liquid. Its dissolved salt is therefore one quarter of the water mass. Subtract this from the original salt, ${30 * k} − ${50 * k}/4`,
    [14 * k, 10 * k, 20 * k],
  ]);
  add("chemical environmental nuclear energy materials", (k) => [
    "Two mixing tanks",
    `Tank A holds ${4 * k} L of a 30 g/L dye solution. B holds ${6 * k} L of water. Transfer ${2 * k} L from A to B, mix B thoroughly, then return ${2 * k} L from B to A and mix. How many grams of dye are in A after repeating this entire sequence once more?`,
    58.125 * k,
    `First B receives ${60 * k} g and returns one quarter of that, leaving A with ${75 * k} g and B with ${45 * k} g. Next A sends half its dye and gets back one quarter of B’s new total. A ends with ${37.5 * k} + (${45 * k} + ${37.5 * k})/4`,
    [75 * k, 46.875 * k, 60 * k],
  ]);
  add("chemical energy nuclear mechanical environmental", (k) => [
    "Heat exchanger bypass",
    `Water flows at ${5 * k} kg/s at 20 °C. A fraction bypasses a heater. The rest leaves the heater at 80 °C and recombines with the bypass. The mixture then loses ${120 * k} kW before delivery at 50 °C. What flow in kg/s bypasses the heater? Use 4 kJ/(kg·°C).`,
    2 * k,
    `The final loss cools the flow by ${120 * k}/(4 × ${5 * k}) = 6 °C. Mixing must give 56 °C. The cold fraction is (80 − 56)/(80 − 20), so the bypass flow is ${5 * k} × 24/60`,
    [3 * k, 2.5 * k, k],
  ]);

  add("environmental civil chemical energy", (k) => [
    "Stream mixing",
    `An upstream flow of ${4 * k} L/s contains 3 mg/L of a tracer. A side stream at 18 mg/L joins it. After complete mixing, a filter removes 25% of the tracer without affecting flow. The outlet reads 6 mg/L. What is the side stream flow in L/s?`,
    2 * k,
    `The mixed concentration before filtering is 6/0.75 = 8 mg/L. Balance the upstream deficit against the side stream excess, ${4 * k} × (8 − 3) ÷ (18 − 8)`,
    [k, 4 * k, 1.5 * k],
  ]);
  add("environmental civil energy manufacturing materials", (k) => [
    "Transport break-even",
    `Each return journey emits ${4 * k} kg of CO₂ for a road vehicle or ${11 * k} kg for a train. The road vehicle delivers 8 tonnes. The train delivers 40 tonnes but requires a transfer emitting ${k} kg per train. A rail terminal also emits ${8 * k * k + 3 * k} kg once. What is the smallest whole number of full trainloads for which total rail emissions are strictly lower?`,
    k + 1,
    `One train replaces five road trips. Each saves ${20 * k} − ${12 * k} = ${8 * k} kg before the terminal. Divide the terminal cost by that saving and take the next whole number, floor(${8 * k * k + 3 * k}/${8 * k}) + 1`,
    [k, k + 2, k - 1],
  ]);
  add("environmental civil chemical mechanical", (k) => [
    "Settling tank split",
    `A tank receives ${10 * k} L/s with 2 g/L of clay. It sends 90% of the clay mass into a sludge stream containing ${30 + k} g/L. No water or clay accumulates. What is the clay concentration in the other outlet in mg/L? Volumetric flows add.`,
    2000 / (10 - 18 / (30 + k)),
    `Sludge flow is 0.9 × ${20 * k}/${30 + k} L/s. Divide the remaining 10% of clay by the remaining flow and convert grams to mg, ${2000 * k} ÷ (${10 * k} − ${18 * k}/${30 + k})`,
    [200, 2000 / 9, 2000 / (10 + 18 / (30 + k))],
  ]);
  add("environmental energy civil nuclear chemical", (k) => [
    "Rooftop water storage",
    `A roof collects 80% of rainfall over ${100 * k} m². A ${3 * k} m³ tank initially holds ${k} m³. Rain of 30 mm falls, then ${2 * k} m³ is used, then another 15 mm falls. How many litres overflow in total? Ignore evaporation.`,
    400 * k,
    `One mm on one m² gives one litre. First collection is ${2400 * k} L. After the tank fills and water is drawn, ${2000 * k} L of space can hold the second ${1200 * k} L. Only the first storm spills, ${1000 * k} + ${2400 * k} − ${3000 * k}`,
    [0, 1000 * k, 600 * k],
  ]);

  add("energy electrical environmental automotive systems", (k) => [
    "Storage dispatch",
    `A battery starts with ${2 * k + 1} kWh stored and must retain ${k} kWh. It receives ${5 * k} kWh from a solar array with 80% charging efficiency. At night it supplies a ${k} kW load at 90% discharge efficiency. For how many minutes can it run before reaching reserve? Capacity is sufficient.`,
    270 + 54 / k,
    `Stored energy after charging is ${6 * k + 1} kWh. Discharge losses apply to all energy above reserve, including the initial charge. Runtime in minutes is 60 × (${6 * k + 1} − ${k}) × 0.9/${k}`,
    [300 + 60 / k, 216, 324 + 54 / k],
  ]);
  add("energy environmental chemical mechanical nuclear civil", (k) => [
    "Heat pump sizing",
    `A building loses ${k} kW per °C above outdoors. People and lights supply ${3 * k + 2} kW. A heat pump extracts ${14 * k} kW from outside and delivers three times its electrical input as heat. In equilibrium, how many °C warmer is the building than outside?`,
    24 + 2 / k,
    `Call electrical input P. The heat balance gives 3P = P + ${14 * k}, so P = ${7 * k} kW. Balance all indoor gains against loss, (3 × ${7 * k} + ${3 * k + 2})/${k}`,
    [17 + 2 / k, 21, 45 + 2 / k],
  ]);
  add("energy environmental mechanical aerospace electrical", (k) => [
    "Wind speed distribution",
    `A turbine generates ${k} kW at 5 m/s. Output scales with the cube of speed but is capped at ${4 * k} kW. Over a day the wind blows at 5, 7.5 and 10 m/s for 6, 8 and 10 hours respectively. How many kWh does the turbine generate?`,
    73 * k,
    `Relative outputs are 1, 1.5³ and min(2³, 4). Apply the cap before weighting by hours. Energy is ${k} × (6 + 8 × 3.375 + 10 × 4)`,
    [113 * k, 96 * k, 58 * k],
  ]);
  add("energy civil environmental mechanical naval", (k) => [
    "Variable hydraulic head",
    `A reservoir discharges ${1000 * k} m³. The water level above a turbine falls linearly with volume released, from 30 to 10 m. Turbine efficiency is 90% above 20 m and 60% below. Use water density 1,000 kg/m³ and g = 10 m/s². How many MJ are generated?`,
    157.5 * k,
    `Half the volume falls through an average 25 m, the other half through 15 m. Apply the corresponding efficiencies separately. In MJ the sum is ${500 * k} × 1,000 × 10 × (25 × 0.9 + 15 × 0.6) ÷ 1,000,000`,
    [150 * k, 200 * k, 180 * k],
  ]);

  add("nuclear environmental electronics materials systems", (k) => [
    "Background correction",
    `A detector reads ${17 * k} counts/min, then ${5 * k} counts/min two hours later. A constant background of ${k} counts/min is included in both. Assuming a single exponential decay and exact rates, what total rate in counts/min is expected three hours after the first reading?`,
    3 * k,
    `Removing background leaves ${16 * k} then ${4 * k}. A factor of four in two hours means the signal halves each hour. Add background back after three halvings, ${16 * k}/8 + ${k}`,
    [2 * k, 2.5 * k, 4 * k],
  ]);
  add("nuclear materials environmental systems electronics", (k) => [
    "Overlapping decay curves",
    `Two simulated signals have half-lives of one and two hours. Their combined strength is ${12 * k} units at first and ${5 * k} after two hours. What is the combined strength after four hours? No background is present.`,
    2.25 * k,
    `In two hours the fast signal falls to one quarter and the slow to one half. Solve F + S = ${12 * k} and F + 2S = ${20 * k} to get F = ${4 * k} and S = ${8 * k}. After four hours add ${4 * k}/16 + ${8 * k}/4`,
    [2.5 * k, 3 * k, 1.5 * k],
  ]);
  add("nuclear electronics systems manufacturing environmental", (k) => [
    "Counting uncertainty",
    `A simulated counter logs ${9 * k * k} events in one minute with a source present and ${4 * k * k} in two minutes of background alone. The counts are independent. Estimate each count’s variance by its value. What is the standard deviation of the background-corrected rate in counts/min?`,
    Math.sqrt(10) * k,
    `The corrected rate is the first count minus half the second. Independent variances add, and scaling a count by ½ scales variance by ¼. Take the square root, √(${9 * k * k} + ${4 * k * k}/4)`,
    [Math.sqrt(13) * k, Math.sqrt(7) * k, Math.sqrt(11) * k],
  ]);
  add("nuclear energy chemical mechanical materials", (k) => [
    "Residual heating",
    `A simulated heat source releases ${8 * k} kW for the first minute and halves its power at each minute boundary thereafter. A constant ${k} kW is removed. Starting at 20 °C, what is the highest temperature reached in °C if the system has heat capacity 120 kJ/°C? Ignore all other transfers.`,
    20 + 5.5 * k,
    `Net powers are ${7 * k}, ${3 * k} and ${k} kW, then zero and later negative. Temperature peaks at the plateau. Divide net energy by heat capacity and add the start temperature, 20 + 60 × ${11 * k}/120`,
    [20 + 7 * k, 20 + 4 * k, 20 + 6.5 * k],
  ]);

  add("materials manufacturing chemical civil automotive aerospace", (k) => [
    "Porous composite",
    `A ${100 * k} cm³ panel has 10% voids by volume. Its solid fibres and resin have densities 2 and 1 g/cm³ respectively. Fibres make up 60% of total mass. Ignoring the mass of air, what does the panel weigh in grams?`,
    (900 * k) / 7,
    `For each gram of panel, fibres occupy 0.6/2 cm³ and resin 0.4/1 cm³. Divide solid volume by this volume per gram, ${90 * k}/(0.3 + 0.4)`,
    [144 * k, (1000 * k) / 7, 135 * k],
  ]);
  add("materials structural mechanical civil aerospace naval", (k) => [
    "Bonded load sharing",
    `Two equal-length strips are bonded side by side and pulled axially by ${7 * k} kN between rigid plates. They extend equally. Strip A has area 60 mm² and twice the elastic modulus of strip B, whose area is 90 mm². What tensile stress develops in strip B in MPa?`,
    (100 * k) / 3,
    `At the same strain, stress in A is twice that in B. In N/mm² the stress in B therefore satisfies (2 × 60 + 90)σ = ${7000 * k}. Divide ${7000 * k} by 210`,
    [(200 * k) / 3, (7000 * k) / 150, (3500 * k) / 90],
  ]);
  add(
    "materials mechanical manufacturing structural automotive aerospace",
    (k) => [
      "Mixed fatigue cycles",
      `A component lasts ${12000 * k} cycles at low load or ${2000 * k} at high load. Assume each cycle uses the reciprocal of its single-load life. After ${3000 * k} low-load cycles, how many full blocks of 60 low-load and 20 high-load cycles can it complete up to and including exhaustion?`,
      50 * k,
      `A high-load cycle consumes six low-load cycles of life. After the initial quarter of life, the remaining low-load equivalent is ${9000 * k}. Each block uses 60 + 20 × 6 = 180 equivalents. Divide ${9000 * k} by 180`,
      [112.5 * k, 75 * k, 150 * k],
    ],
  );
  add("materials chemical manufacturing environmental nuclear", (k) => [
    "Two-phase balance",
    `A ${100 * k} g alloy contains 35% tin by mass. It separates into phases containing 20% and 80% tin. How many grams of tin are in the tin-rich phase if no mass is lost?`,
    20 * k,
    `Replacing lean material by rich material increases the tin fraction by 0.6 per unit replaced. The rich phase is (0.35 − 0.2)/0.6 = ¼ of the alloy. Count only its tin, ${100 * k} × ¼ × 0.8`,
    [25 * k, 35 * k, 15 * k],
  ]);

  add("manufacturing systems chemical mechanical materials robotics", (k) => [
    "Rework bottleneck",
    `A press can process ${12 * k} parts/h and a tester can check ${11 * k} parts/h. All pressed parts are checked. One fifth need a second press and test, then pass. What is the maximum steady output of finished parts per hour? Count averages over many hours.`,
    (55 * k) / 6,
    `Each finished part uses 1.2 visits to both stations. The slower tester limits flow. Divide its capacity by mean visits, ${11 * k}/1.2`,
    [10 * k, 8.8 * k, 11 * k],
  ]);
  add("manufacturing mechanical robotics automotive materials", (k) => [
    "Cutting allowance",
    `A stock bar is ${103 * k + 9} mm long. Trim 4 mm from each end, including the blade loss. Each finished part requires 100 mm plus a separate 3 mm cut. Offcuts cannot be joined. How many bars are needed for ${k * k + 1} parts?`,
    k + 1,
    `The usable length is ${103 * k + 1} mm. Dividing by 103 and rounding down gives ${k} parts per bar. Round the required number of bars up, ceil(${k * k + 1}/${k})`,
    [k, k - 1, k + 2],
  ]);
  add("manufacturing systems electronics materials robotics nuclear", (k) => [
    "Inspection escapes",
    `In a batch, ${k}% of parts are faulty. A scanner rejects 90% of faulty parts and 5% of good parts. A second identical scanner checks only those passed by the first. Results are independent given part quality. What percentage of twice-passed parts are faulty?`,
    (100 * 0.01 * k) / (0.01 * k + 0.9025 * (100 - k)),
    `For every 100 initial parts expect 0.1² × ${k} faulty passes and 0.95² × ${100 - k} good passes. Divide the first by their sum and convert to percent, 100 × 0.01 × ${k}/(0.01 × ${k} + 0.9025 × ${100 - k})`,
    [0.01 * k, (10 * k) / (0.1 * k + 0.95 * (100 - k)), 0.1 * k],
  ]);
  add("manufacturing systems mechanical robotics automotive", (k) => [
    "Batch handover",
    `Machine A needs 4 minutes per part. B needs 3 minutes per part after A. Parts transfer only in batches of ${k}. B needs a 10-minute reset between batches, with none before the first. Starting empty, when does B finish five batches in minutes? Both machines can work at once.`,
    7 * k + 4 * Math.max(4 * k, 3 * k + 10),
    `The first batch takes ${4 * k} + ${3 * k} minutes. Each subsequent finish is spaced by the longer of A’s production time and B’s processing plus reset time. Total time is ${7 * k} + 4 × max(${4 * k}, ${3 * k + 10})`,
    [35 * k + 40, 20 * k, 23 * k + 40],
  ]);

  add("aerospace automotive mechanical naval energy", (k) => [
    "Minimum drag speed",
    `In level flight a model has drag D = Av² + B/v². At ${k} m/s the two terms are 4 N and 64 N respectively. What speed in m/s minimises the work needed to travel a fixed horizontal distance at steady speed?`,
    2 * k,
    `For fixed distance minimise drag. The two positive terms have fixed product, so their sum is least when equal. Increasing speed by factor x gives 4x² = 64/x². Hence x⁴ = 16 and the speed is 2 × ${k}`,
    [4 * k, k, Math.sqrt(2) * k],
  ]);
  add("aerospace naval automotive structural mechanical", (k) => [
    "Centre of mass shift",
    `A model aircraft has mass ${10 * k} kg with its centre 2 m aft of the nose. Removing ${k} kg at 5 m aft causes imbalance. How many kilograms must now be moved from 1 m to 4 m aft to place the centre 2.2 m aft?`,
    1.6 * k,
    `After removal the moment about the nose is ${15 * k} kg·m. The target moment is 2.2 × ${9 * k}. Each kilogram moved adds 3 kg·m. The mass is (2.2 × ${9 * k} − ${15 * k})/3`,
    [k, (4.8 * k) / 4, (4.8 * k) / 2],
  ]);
  add("aerospace robotics mechanical naval automotive", (k) => [
    "Crosswind survey",
    `A drone flies ${12 * k} km east and returns west along the same track. Its airspeed is 50 km/h. Wind blows 30 km/h north and 10 km/h east simultaneously. Ignoring turns, how long does the trip take in minutes?`,
    38.4 * k,
    `Cancel the northward drift with 30 km/h of airspeed. The remaining horizontal component is √(50² − 30²) = 40 km/h. Ground speeds are 50 and 30 km/h. Add the times, 60 × ${12 * k} × (1/50 + 1/30)`,
    [36 * k, 28.8 * k, 30 * k],
  ]);
  add("aerospace mechanical automotive energy naval", (k) => [
    "Tunnel similarity",
    `A quarter-scale model is tested in air twice as dense as in flight, with the same dynamic viscosity. Match density × speed × length between model and aircraft. If model drag is ${k} N and drag scales with density × speed² × area, what is full-scale drag in newtons?`,
    2 * k,
    `The model needs twice the flight speed to offset its smaller length. Its area is 1/16 of full size. The model-to-aircraft force ratio is 2 × 2²/16. Divide measured drag by that ratio, ${k}/(2 × 4/16)`,
    [4 * k, 8 * k, 16 * k],
  ]);

  add("naval civil environmental mechanical materials", (k) => [
    "Freshwater draft",
    `A floating box barge with vertical sides draws 2 m in water of density 1,025 kg/m³. Its waterline area is ${10 * k} m². In fresh water of density 1,000 kg/m³, how many tonnes must be unloaded for a draft of 1.8 m?`,
    2.5 * k,
    `Floating mass equals displaced water mass. Subtract the fresh-water target from the original displacement, then convert kg to tonnes. ${10 * k} × (2 × 1,025 − 1.8 × 1,000)/1,000`,
    [2 * k, 2.05 * k, 0.5 * k],
  ]);
  add("naval mechanical energy aerospace electrical", (k) => [
    "Propeller slip",
    `A propeller advances 80% of its nominal 1.5 m pitch per revolution in still water. A gearbox turns it once per three motor turns. The motor runs at ${300 * k} rpm against a current of 1 m/s. How far over ground does the vessel travel in 10 minutes, in metres?`,
    1200 * k - 600,
    `The propeller makes ${100 * k} turns per minute and advances 1.2 m per turn. Subtract 60 m per minute for the opposing current. The distance is 10 × (1.2 × ${100 * k} − 60)`,
    [1200 * k, 1200 * k + 600, 1500 * k - 600],
  ]);
  add("naval structural civil materials mechanical", (k) => [
    "Free surface correction",
    `A ship displaces ${100 * k} tonnes. A partly filled rectangular water tank is 6 m long and 4 m wide. A full-length central partition prevents flow between halves. By how many mm does this reduce the free surface correction? For each compartment use correction in metres = length × width³ ÷ (12 × displacement in tonnes). Add the corrections.`,
    240 / k,
    `The unpartitioned numerator divided by 12 is 6 × 4³/12 = 32. The two half-width compartments give 2 × 6 × 2³/12 = 8. Convert the reduction to mm, 1,000 × (32 − 8)/${100 * k}`,
    [80 / k, 320 / k, 160 / k],
  ]);
  add("naval civil mechanical systems environmental", (k) => [
    "Ballast transfer",
    `Port and starboard ballast tanks have constant horizontal areas of 6 and 10 m². The port level starts ${k / 10} m higher. A pump sends 25 L/s from port, but 20% returns immediately to port. How many seconds until the levels coincide?`,
    18.75 * k,
    `The net transfer is 0.02 m³/s. Both levels move towards each other, so the gap closes at 0.02 × (1/6 + 1/10) m/s. Time is ${k / 10} ÷ [0.02 × (1/6 + 1/10)]`,
    [15 * k, 30 * k, 50 * k],
  ]);

  add("mechanical automotive robotics manufacturing", (k) => {
    const energy = (k * (k + 1)) / 2 + 4;
    return [
      "Spring stop with friction",
      `A cart starts with ${energy} J of kinetic energy and rolls 0.8 m before touching an unloaded spring of stiffness 100 N/m. A steady 5 N opposes motion both before and during compression. On a level track with no other losses, what is the maximum compression in cm?`,
      10 * k,
      `Friction takes 5 × 0.8 = 4 J before contact. For compression x metres the remaining ${energy - 4} J equals 5x + 50x². The positive root is ${k / 10} m. Convert to centimetres, 100 × ${k / 10}`,
      [
        Math.sqrt(200 * energy),
        Math.sqrt(200 * (energy - 4)),
        Math.sqrt(100 * (energy - 4)),
      ],
    ];
  });
  add("automotive mechanical energy electrical", (k) => {
    const speed = 10 + k;
    const force = Math.min(4000, 80000 / speed);
    return [
      "Traction envelope",
      `A 1,200 kg electric car has 80 kW available at the wheels but tyre grip limits the driving force to 4,000 N. At ${speed} m/s the opposing road force is ${10 * k} N. What is the maximum acceleration in m/s² at that instant? Use power = force × speed.`,
      (force - 10 * k) / 1200,
      `The two force limits coincide at 80,000 ÷ 4,000 = 20 m/s. At ${speed} m/s use the lower limit before subtracting resistance. Net force divided by mass gives (min(4,000, 80,000 ÷ ${speed}) − ${10 * k}) ÷ 1,200`,
      [force / 1200, (force + 10 * k) / 1200, (force - 10 * k) / 1000],
    ];
  });
  add("civil environmental chemical", (k) => {
    const flow = k * (20 + k);
    return [
      "Trapezoidal channel",
      `A rectangular inlet 2 m wide and 1 m deep carries water at ${flow / 200} m/s. The entire steady flow enters a channel with a 2 m bed. Each bank slopes out 1 m per metre of rise. If the mean speed there is 1 m/s, how deep is the water in cm?`,
      10 * k,
      `Flow is ${flow / 100} m³/s, so the new area is ${flow / 100} m². At depth h the cross-section consists of a 2h rectangle and two triangles of total area h². Solve (h + 1)² = ${(flow + 100) / 100} and convert to cm, 100 × (${(10 + k) / 10} − 1)`,
      [flow / 2, Math.sqrt(100 * flow), 10 * k + 100],
    ];
  });
  add("structural civil mechanical naval", (k) => [
    "Unequal cable slopes",
    `A ${25 * k} N sign hangs at a joint between two light cables. From the joint, the left cable rises 3 m in 4 m of horizontal travel and the right rises 4 m in 3 m. At rest, what tension in newtons does the steeper cable carry?`,
    20 * k,
    `Both slopes form 3–4–5 triangles. The horizontal components cancel, so 4L = 3R. Vertically, (3L + 4R)/5 = ${25 * k}. Substitute L = 3R/4 to obtain R = 4 × ${25 * k} ÷ 5`,
    [15 * k, 12.5 * k, 25 * k],
  ]);
  add("electrical electronics energy", (k) => [
    "Parallel load limit",
    `A 12 V source feeds identical ${5 * k} Ω lamps in parallel. The supply and return cables together add 1 Ω in series with the whole group. Each lamp must receive at least 10 V. Treat the lamps as fixed resistors. What is the largest whole number that can run together?`,
    k,
    `At the 10 V boundary the cables drop 2 V and carry 2 A in total. Each lamp then draws 10/${5 * k} A. An extra lamp would increase the drop. Divide 2 by the current per lamp, 2 × ${5 * k} ÷ 10`,
    [k - 1, k + 1, 2 * k],
  ]);
  add("electronics systems electrical", (k) => [
    "Resolving a sampled tone",
    `A tone lies strictly between ${10 * k} and ${20 * k} Hz. Each sampler reports the distance in Hz from the tone to the nearest integer multiple of its sampling rate. At a rate of ${10 * k} Hz the report is ${3 * k} Hz. At ${13 * k} Hz it is ${4 * k} Hz. What is the true frequency in Hz?`,
    17 * k,
    `The first report allows ${13 * k} or ${17 * k} Hz in the stated range. The lower value would coincide with a multiple of the second rate and report zero. The higher gives the required distance. Add ${13 * k} + ${4 * k}`,
    [13 * k, 14 * k, 16 * k],
  ]);
  add("systems electronics robotics manufacturing", (k) => {
    const sent = 8 * k;
    const verified = 6 * Math.ceil((sent + 5) / 6);
    return [
      "Clocked handoff",
      `A packet is ready at time ${sent - 1} ms. A link can start sending only at multiples of 8 ms and takes 5 ms per packet. A checker can start at any multiple of 6 ms at or after arrival and runs for 2 ms. Both clocks start at zero. What is the earliest completion time in ms from zero?`,
      verified + 2,
      `Round readiness up to the next sending slot at ${sent} ms. The packet arrives at ${sent + 5} ms, so the first available check begins at ${verified} ms. The checker still has to run. Add ${verified} + 2`,
      [verified, sent + 7, verified + 8],
    ];
  });
  add("robotics mechanical manufacturing aerospace", (k) => [
    "Tool frame offset",
    `A robot moves its wrist ${4 * k} mm east and ${3 * k} mm north from the origin. A tool points ${k} mm east from the wrist before the wrist rotates 90° anticlockwise, viewed from above with north up. The wrist centre stays fixed during rotation. What is the final distance of the tip from the origin in mm?`,
    Math.sqrt(32) * k,
    `Rotate the offset about the wrist, leaving its centre fixed. The offset now points north. The tip lies ${4 * k} mm east and ${4 * k} mm north. Its straight-line distance is √(${4 * k}² + ${4 * k}²)`,
    [5 * k, Math.sqrt(34) * k, Math.sqrt(20) * k],
  ]);

  add("chemical environmental materials", (k) => [
    "Sequential solvent extraction",
    `A 4 L liquid phase contains ${6 * k} g of dye. It is mixed with 4 L of fresh solvent. The solvent is removed, then a second wash uses 2 L of fresh solvent. After each mixing the dye concentration in the solvent is twice that in the original phase. Phase volumes stay constant. How many grams of dye remain in the original phase after both washes?`,
    k,
    `For solvent volume V, the original phase retains 4/(4 + 2V) of the dye entering that wash by mass balance. Retain one third on the first wash and half of that on the second. The result is ${6 * k} × 1/3 × 1/2`,
    [1.5 * k, 2 * k, 3 * k],
  ]);
  add("environmental chemical civil", (k) => [
    "Filter bypass ceiling",
    `Water containing 100 mg/L of a dye splits into two streams. A filter removes 80% of the dye from one stream and the other passes untreated. The streams recombine without water loss. A final stage halves the resulting concentration. To finish at or below ${10 + k} mg/L, what maximum percentage of the original flow can bypass the filter?`,
    2.5 * k,
    `Immediately before the final stage the limit is ${20 + 2 * k} mg/L. For bypass fraction b, the mixture contains 20(1 − b) + 100b mg/L. The available increase above 20 is ${2 * k} mg/L. Convert the fraction to a percentage, 100 × ${2 * k} ÷ 80`,
    [2 * k, 1.25 * k, 2.5 * k + 10],
  ]);
  add("energy electrical systems environmental", (k) => [
    "Heat store tariff",
    `A site needs ${5 * k} kWh of heat each afternoon. Overnight electricity costs 12p per kWh and each electrical kWh gives 3 kWh of heat. The store holds at most ${5 * k} kWh of heat before losing 20% by afternoon. A daytime heat pump delivers 2 kWh of heat per electrical kWh at 30p per electrical kWh. Starting empty, what minimum electricity cost in pence meets demand?`,
    35 * k,
    `Stored heat costs 12 ÷ (3 × 0.8) = 5p per delivered kWh, against 30 ÷ 2 = 15p by day. Fill the store so it delivers ${4 * k} kWh, then top up ${k} kWh by day. Total pence = ${4 * k} × 5 + ${k} × 15`,
    [20 * k, 25 * k, 75 * k],
  ]);
  add("nuclear electronics systems", (k) => [
    "Detector live time",
    `A detector records ${100 * k} pulses in 1 s, including background. Each recorded pulse makes the detector unavailable for exactly 0.2 ms. These intervals never overlap or cross the measurement boundary. A calibration gives 50 background counts per second of live time. What is the background-subtracted signal rate in counts per second of live time?`,
    (5000 * k) / (50 - k) - 50,
    `The unavailable time is ${20 * k} ms, leaving ${1000 - 20 * k} ms of live time. Express the total count per live second before subtracting the background rate. Calculate ${100 * k} × 1,000 ÷ ${1000 - 20 * k} − 50`,
    [100 * k - 50, (5000 * k) / (50 - k), (5000 * k - 2500) / (50 - k)],
  ]);
  add("materials mechanical civil structural", (k) => [
    "Permanent gauge extension",
    `A specimen initially 200 mm long with cross-section 50 mm² is pulled to a total extension of ${k / 10} mm under 10 kN. It unloads linearly to zero force with modulus 100 GPa. Use the original dimensions for stress and strain. What permanent extension remains in mm?`,
    (k - 4) / 10,
    `The stress just before unloading is 10,000 ÷ 50 = 200 MPa. The strain recovered is 200 ÷ 100,000, so the recovered extension is 200 × 0.002 = 0.4 mm. Subtract it from the total, ${k / 10} − 0.4`,
    [k / 10, (k + 4) / 10, (k - 2) / 10],
  ]);
  add("manufacturing systems mechanical", (k) => {
    const extra = 1 + (k % 4);
    const capacity = 4 * k + extra;
    const minutes = 14 * k + 3 * extra + 1;
    return [
      "Tool change boundary",
      `A cutter takes 3 minutes per part and needs a 2-minute tool change after every four parts before the next part may start. It starts with a fresh tool. With ${minutes} minutes available, how many whole parts can it complete? No change is required after the final part.`,
      capacity,
      `A block of four parts followed by a change uses 14 minutes. Use ${k} blocks, leaving ${minutes - 14 * k} minutes. The last group needs no tool change afterwards, so divide the remaining minutes by 3 and round down. The count is ${4 * k} + ${extra}`,
      [capacity - 1, capacity + 1, Math.floor(minutes / 3)],
    ];
  });
  add("aerospace mechanical energy", (k) => [
    "Approach speed correction",
    `An aircraft in steady level flight originally needed ${5 * k} m/s of airspeed. Its weight falls to 81% of the original and its lift coefficient falls to 9/16 of the original. Lift equals weight and scales as coefficient × airspeed². At unchanged density and wing area, what ground speed in m/s maintains level flight in a direct 4 m/s headwind?`,
    6 * k - 4,
    `Use airspeed for lift. Its ratio to the original speed is √(0.81 × 16/9) = 1.2. The headwind reduces speed over the ground. Calculate 1.2 × ${5 * k} − 4`,
    [6 * k, 6 * k + 4, 4.5 * k - 4],
  ]);
  add("naval civil environmental", (k) => [
    "Tidal departure window",
    `A boat leaves a quay and takes ${k} minutes to reach a second shallow point. At both points the tide rises 2 cm per minute until minute 60, then falls at the same rate. At minute zero the depth is 160 cm at the quay and ${180 - 2 * k} cm at the second point. The boat needs at least 230 cm at each point. How many whole-minute departures from minute 0 to 120 inclusive work? Ignore all other restrictions.`,
    61 - 2 * k,
    `The quay has enough depth from minute 35 to 85. The second point has enough from minute ${25 + k} to ${95 - k}. Shift that window back by ${k} minutes, then intersect with the quay window. Count both endpoints, ${95 - 2 * k} − 35 + 1`,
    [60 - 2 * k, 71 - 2 * k, 62 - 2 * k],
  ]);

  return [...direct, ...related];
}
