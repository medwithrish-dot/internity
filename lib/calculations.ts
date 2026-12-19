import { type Question } from "./types.ts";
// Each row contributes one exercise per draw. n selects one of twelve data sets.
type Row = [
  string,
  number,
  string,
  number,
  string,
  string,
  string,
  string[][]?,
];
export function calculations(n: number) {
  const rows: Question[] = [];
  function group(cat: number, items: Row[]) {
    for (const [skill, level, text, value, unit, hint, why, table] of items) {
      const key = String(Math.round((value + Number.EPSILON) * 100) / 100);
      rows.push({
        id: "v2-" + rows.length + "-" + n,
        cat,
        skill,
        level,
        text,
        key,
        unit,
        hint,
        why: why + " This gives " + key + (unit === "%" ? "%" : "") + ".",
        table,
      });
    }
  }
  const a = n + 6,
    b = n + 11,
    d = 3 * n + 7;
  const pipeline = [
    ["Team", "Applied", "Tested", "Offered"],
    ["Design", "" + 80 * a, "" + 20 * a, "" + 2 * n],
    ["Product", "" + 50 * b, "" + 10 * b, "" + 2 * b],
    ["Data", "" + 60 * d, "" + 15 * d, "" + 3 * a],
  ];
  group(0, [
    [
      "Data interpretation",
      1,
      "Across the three teams, what percentage of the " +
        (80 * a + 50 * b + 60 * d) +
        " applications led to an offer?",
      (100 * (2 * n + 2 * b + 3 * a)) / (80 * a + 50 * b + 60 * d),
      "%",
      "Add the columns before calculating the rate.",
      "Add the three offer counts and divide by total applications, then multiply by 100.",
      pipeline,
    ],
    [
      "Data interpretation",
      1,
      "Design tested " +
        20 * a +
        " people. How many more offers would match Product’s offer rate among those tested?",
      4 * a - 2 * n,
      "offers",
      "Calculate Product’s tested-to-offer ratio.",
      "Product offers to one in five. Take one fifth of the Design test count and deduct its actual offers.",
      pipeline,
    ],
    [
      "Data interpretation",
      2,
      "If Data makes " +
        n +
        " extra offers with no change in applications, what is its new application-to-offer rate?",
      (100 * (3 * a + n)) / (60 * d),
      "%",
      "Use the Data row alone.",
      "Add the new offers to Data’s total and divide by its applicants. Convert to a percentage.",
      pipeline,
    ],
    [
      "Data interpretation",
      0,
      "Product received " +
        50 * b +
        " applications. How many people reached its test but received no offer, assuming all offers followed tests?",
      8 * b,
      "people",
      "Exclude applicants who did not take the test.",
      "Subtract offers from tests in the Product row.",
      pipeline,
    ],
    [
      "Data interpretation",
      2,
      "If " +
        n +
        " Design applicants also applied to Product and there were no other overlaps, how many different people applied?",
      80 * a + 50 * b + 60 * d - n,
      "people",
      "A person in two rows contributes one extra record.",
      "Total all three applicant counts and remove the known overlap once.",
      pipeline,
    ],
    [
      "Rates",
      1,
      "A placement pays £" +
        160 * a +
        " for four equal weeks of 32 hours. Find the hourly rate.",
      (160 * a) / 128,
      "£",
      "Find the hours across all weeks.",
      "Divide total pay by 4 × 32.",
    ],
    [
      "Rates",
      2,
      "Two reviewers clear the same file in " +
        a +
        " and " +
        b +
        " minutes alone. At constant additive rates, how long would they take together?",
      (a * b) / (a + b),
      "minutes",
      "Add fractions of a file per minute.",
      "The joint rate is 1/" + a + " + 1/" + b + ". Take the reciprocal.",
    ],
    [
      "Rates",
      1,
      "A train covers " +
        d +
        " km in 24 minutes, then 30 km in 36 minutes. Find the average speed.",
      d + 30,
      "km/h",
      "Combine time before finding a speed.",
      "The total journey takes one hour. Add the two distances.",
    ],
    [
      "Rates",
      2,
      "A courier rides equal distances at " +
        a * 2 +
        " and " +
        b * 2 +
        " km/h. What is the journey’s average speed?",
      (4 * a * b) / (a + b),
      "km/h",
      "Imagine each leg is one kilometre.",
      "Divide 2 km by the sum of the two reciprocal speeds.",
    ],
    [
      "Rates",
      1,
      "A lab checks " +
        d * 12 +
        " samples every 15 minutes. How many minutes for 1,200 samples at a steady rate?",
      1500 / d,
      "minutes",
      "Convert throughput into samples per minute.",
      "Multiply 1,200 by 15 and divide by " + d * 12 + ".",
    ],
    [
      "Rates",
      2,
      "One server processes " +
        a +
        " jobs a minute. Requests arrive at 6 per minute. How long to clear a backlog of 120 while arrivals continue?",
      120 / n,
      "minutes",
      "New jobs reduce the net rate.",
      "Subtract 6 from capacity, then divide 120 by that net rate.",
    ],
    [
      "Proportions",
      0,
      "A talk has " +
        b * 25 +
        " seats. If 68% are booked, how many seats are free?",
      b * 8,
      "seats",
      "Find the unbooked share.",
      "Multiply the seat count by 0.32.",
    ],
    [
      "Proportions",
      1,
      "A mix uses a " +
        n +
        " to 5 ratio of water to concentrate. How much water goes into 42 litres of mix?",
      (42 * n) / (n + 5),
      "litres",
      "Count parts in the final volume.",
      "Each part is 42 divided by " + (n + 5) + ". Multiply by " + n + ".",
    ],
    [
      "Proportions",
      2,
      "A cohort has " +
        a * 10 +
        " students, of whom 30% already code. How many additional coders must join to bring this to 50%?",
      4 * a,
      "students",
      "At half, the two groups must be equal.",
      "Non-coders outnumber coders by 40% of the starting cohort. Add that difference.",
    ],
    [
      "Proportions",
      1,
      "A budget is cut by " +
        n +
        "%. What percentage increase on the reduced amount restores it?",
      (100 * n) / (100 - n),
      "%",
      "Start with 100 units.",
      "Replace the lost " +
        n +
        " units as a fraction of the remaining " +
        (100 - n) +
        ", then convert to a percentage.",
    ],
    [
      "Proportions",
      2,
      "Two projects have a combined " +
        15 * a +
        " hours. One takes " +
        n +
        " hours more than the other. How long is the shorter one?",
      (15 * a - n) / 2,
      "hours",
      "Set aside the difference.",
      "After removing the extra hours, split the remaining time equally.",
    ],
    [
      "Proportions",
      1,
      "A grant covers three fifths of a project. The team pays the remaining £" +
        80 * d +
        ". How large is the grant?",
      120 * d,
      "£",
      "The payment represents two parts.",
      "Divide the payment by two, then multiply by three.",
    ],
    [
      "Profit & growth",
      1,
      "A product costs £" +
        a +
        " per unit plus £720 fixed overhead. At a selling price of £29, how many whole units are needed to break even?",
      Math.ceil(720 / (29 - a)),
      "units",
      "Round the break-even volume upwards.",
      "Divide £720 by the contribution of £" +
        (29 - a) +
        " per unit and take the next whole unit if necessary.",
    ],
    [
      "Profit & growth",
      2,
      "A business wants a 25% margin on sales. Its total cost per order is £" +
        3 * b +
        ". Find the required selling price.",
      4 * b,
      "£",
      "Cost is 75% of the selling price.",
      "Divide the cost by 0.75.",
    ],
    [
      "Profit & growth",
      1,
      "A kiosk sells " +
        10 * a +
        " hot drinks at £3 and " +
        10 * b +
        " cold drinks at £2. Find revenue per drink.",
      (3 * a + 2 * b) / (a + b),
      "£",
      "Weight each price by volume.",
      "Divide total hot and cold revenue by total drinks sold.",
    ],
    [
      "Profit & growth",
      2,
      "A subscription starts with " +
        200 * d +
        " customers. It loses 8% and adds 180. What is the net percentage change?",
      (100 * (180 - 16 * d)) / (200 * d),
      "%",
      "Express the change relative to the initial base.",
      "Subtract the " +
        16 * d +
        " departures from 180 and divide by starting customers, then multiply by 100.",
    ],
    [
      "Profit & growth",
      2,
      "Revenue rises " +
        n +
        "% and volume rises 10%. For one product, by what percentage did average price change?",
      100 * ((100 + n) / 110 - 1),
      "%",
      "Revenue equals volume times price.",
      "Divide the new revenue factor by 1.10. Subtract one and convert to a percentage.",
    ],
    [
      "Profit & growth",
      2,
      "A fund’s fictional index rises from 100 to " +
        a * a +
        " in two years. Find the compound annual growth rate, allowing a negative result.",
      10 * a - 100,
      "%",
      "Take a square root for two equal periods.",
      "The annual factor is the square root of " +
        a * a +
        " divided by 10. Subtract one and multiply by 100.",
    ],
    [
      "Discounted cash flows",
      2,
      "A case assumes £" +
        121 * d +
        " is received in two years. At 10% annual discounting, what is it worth today?",
      100 * d,
      "£",
      "Discount twice.",
      "Divide the receipt by 1.1 squared.",
    ],
    [
      "Discounted cash flows",
      2,
      "A project costs £" +
        80 * a +
        " now and returns £1,100 after one year and £605 after two. Find net present value at 10%.",
      1500 - 80 * a,
      "£",
      "Discount each payment separately.",
      "The receipts are worth £1,000 and £500 now. Subtract the initial cost.",
    ],
    [
      "Exchange rates",
      1,
      "At £1 to €1.20, how many pounds buy €" +
        36 * d +
        " if there is also a fixed £4 fee?",
      30 * d + 4,
      "£",
      "Use the currency units to choose multiplication or division.",
      "Divide euros by 1.20, then add the fee in pounds.",
    ],
    [
      "Exchange rates",
      2,
      "A grant of £" +
        250 * a +
        " converts at 1.25 dollars per pound. The provider takes 2% of the dollars. How many dollars arrive?",
      250 * a * 1.25 * 0.98,
      "USD",
      "Apply the fee to the converted balance.",
      "Multiply the grant by 1.25 and retain 98%.",
    ],
    [
      "Unit conversion",
      0,
      "A report has " +
        n * 125 +
        " decimal megabytes of data. How many decimal gigabytes is that? Use 1 GB = 1,000 MB.",
      n / 8,
      "GB",
      "A gigabyte is larger.",
      "Divide megabytes by 1,000.",
    ],
    [
      "Unit conversion",
      1,
      "A scanner produces " +
        b * 750 +
        " pages in 2.5 hours. Find the number of pages per minute.",
      b * 5,
      "pages",
      "Express the hours as minutes.",
      "Divide the page count by 150.",
    ],
    [
      "Unit conversion",
      1,
      "A display is " +
        50 * a +
        " mm wide and 40 cm tall. What is its area in square metres?",
      a * 0.02,
      "m²",
      "Convert both lengths before multiplying.",
      "Divide width by 1,000 and height by 100, then multiply.",
    ],
    [
      "Capacity planning",
      1,
      "A coach holds 46 students. How many coaches are needed for " +
        d * 13 +
        " students and 8 staff travelling together?",
      Math.ceil((d * 13 + 8) / 46),
      "coaches",
      "Include every passenger.",
      "Divide the combined headcount by 46 and round up.",
    ],
    [
      "Capacity planning",
      2,
      "Seats are sold in blocks of 8. A hall has " +
        b * 23 +
        " places and 17 must be kept empty. How many whole blocks can be sold?",
      Math.floor((b * 23 - 17) / 8),
      "blocks",
      "Only complete blocks count.",
      "Remove 17 seats, divide by eight and round down.",
    ],
    [
      "Capacity planning",
      2,
      "A workshop needs one supervisor for each started group of 12. For " +
        17 * d +
        " participants, how many more supervisors are needed beyond the 4 booked?",
      Math.ceil((17 * d) / 12) - 4,
      "people",
      "Staff each incomplete group too.",
      "Round participants divided by 12 up to a whole number, then deduct four.",
    ],
    [
      "Capacity planning",
      2,
      "A printing process wastes 4% of all sheets. How many sheets must enter to yield " +
        96 * a +
        " good ones at exactly that rate?",
      100 * a,
      "sheets",
      "The target is 96% of the input.",
      "Divide usable sheets by 0.96.",
    ],
    [
      "Statistics",
      1,
      "The average of " +
        a +
        " times is 18 minutes. Removing a 30-minute outlier leaves what mean?",
      (18 * a - 30) / (a - 1),
      "minutes",
      "Update both the sum and the count.",
      "Multiply 18 by " + a + ", deduct 30 and divide by " + (a - 1) + ".",
    ],
    [
      "Statistics",
      1,
      "Four interview scores average 72. Three are 68, 75 and " +
        (60 + n) +
        ". What was the fourth?",
      85 - n,
      "points",
      "Recover the total first.",
      "The four scores total 288. Subtract the known three.",
    ],
    [
      "Statistics",
      2,
      "An intern’s final score weights a task at 60% and a presentation at 40%. With " +
        (60 + n) +
        " on the task, what presentation score gives 75 overall?",
      (75 - 0.6 * (60 + n)) / 0.4,
      "points",
      "Find the missing weighted contribution.",
      "Deduct 60% of the task mark from 75, then divide by 0.4.",
    ],
    [
      "Statistics",
      1,
      "A survey records 12, " +
        (n + 13) +
        ", 41, 9, 30 and 70 minutes. Find the median.",
      (n + 43) / 2,
      "minutes",
      "Sort before choosing the middle pair.",
      "The middle readings are " + (n + 13) + " and 30. Take their mean.",
    ],
    [
      "Statistics",
      2,
      "An average of " +
        (50 + n) +
        " across 40 entries includes a value of 85 entered as 58. Find the corrected mean.",
      Math.round((50 + n + 27 / 40) * 100 + 1e-8) / 100,
      "units",
      "The count stays fixed.",
      "The total needs an extra 27. Add 27/40 to the recorded mean.",
    ],
  ]);
  group(1, [
    [
      "Mental maths",
      0,
      "What is " + (100 - n) + " × " + (100 + n) + "?",
      10000 - n * n,
      "units",
      "Use a difference of squares.",
      "Multiply the sum and difference by subtracting " +
        n +
        " squared from 10,000.",
    ],
    [
      "Mental maths",
      0,
      "A stockroom holds " +
        48 * d +
        " files. How many are in one eighth of the stock?",
      6 * d,
      "units",
      "One eighth is 12.5%.",
      "Divide by 8.",
    ],
    [
      "Mental maths",
      1,
      "Divide " + 25 * d + " by 0.25, then subtract 40.",
      100 * d - 40,
      "units",
      "Dividing by a quarter multiplies by four.",
      "Multiply by four before deducting 40.",
    ],
    [
      "Mental maths",
      1,
      "What is the sum of all integers from 1 to " + d * 2 + " inclusive?",
      d * (2 * d + 1),
      "units",
      "Pair the endpoints.",
      "There are " + d + " pairs, each summing to " + (2 * d + 1) + ".",
    ],
    [
      "Mental maths",
      1,
      "What is the remainder when " + d * 17 + " is divided by 13?",
      (d * 17) % 13,
      "units",
      "Find the largest lower multiple.",
      "Subtract 13 × " + Math.floor((d * 17) / 13) + ".",
    ],
    [
      "Mental maths",
      2,
      "How many positive multiples of " + a + " are strictly below 250?",
      Math.floor(249 / a),
      "multiples",
      "The last allowed number is 249.",
      "Take the integer part of 249 divided by " + a + ".",
    ],
    [
      "Probability",
      1,
      "A jar contains " +
        n +
        " red and 8 green counters. Find the percentage chance that two draws without replacement are both green.",
      5600 / ((n + 8) * (n + 7)),
      "%",
      "One green counter disappears after the first success.",
      "Multiply 8/" + (n + 8) + " by 7/" + (n + 7) + " and convert to a percentage.",
    ],
    [
      "Probability",
      2,
      "Draw twice with replacement from " +
        n +
        " red and 6 blue tokens. What percentage of draws produce different colours?",
      (1200 * n) / (n + 6) ** 2,
      "%",
      "There are two colour orders.",
      "Both orders have probability " +
        n +
        " × 6 / " +
        (n + 6) +
        "². Add them and convert to a percentage.",
    ],
    [
      "Probability",
      2,
      "A fair " +
        a +
        "-sided spinner is numbered from 1. Spin twice. Find the percentage chance that the first value is strictly larger.",
      (50 * (a - 1)) / a,
      "%",
      "Separate ties before using symmetry.",
      "A tie has probability 1/" +
        a +
        ". Split the remaining probability equally between the two orders and convert to a percentage.",
    ],
    [
      "Probability",
      2,
      "Each of " +
        n +
        " independent deliveries has a 10% chance of delay. Find the percentage chance of at least one delay.",
      100 * (1 - 0.9 ** n),
      "%",
      "Count the complement.",
      "Subtract 0.9 raised to " + n + " from one and convert to a percentage.",
    ],
    [
      "Probability",
      2,
      "A fair coin is tossed " +
        n +
        " times. What percentage chance is there of exactly one head?",
      (100 * n) / 2 ** n,
      "%",
      "Choose which toss is the head.",
      "There are " +
        n +
        " successful sequences among 2 to the power " +
        n +
        ". Convert to a percentage.",
    ],
    [
      "Conditional probability",
      2,
      "Among " +
        d +
        " workshop visitors, " +
        a +
        " tried coding, 7 tried design and 3 tried both. Among coders, what percentage tried design?",
      300 / a,
      "%",
      "Restrict the denominator to coders.",
      "Divide the overlap by the number of coders and convert to a percentage.",
    ],
    [
      "Conditional probability",
      3,
      "Route A carries " +
        n +
        "% of parcels and loses 4%. Route B carries the rest and loses 1%. What percentage of lost parcels came via A?",
      (400 * n) / (4 * n + 100 - n),
      "%",
      "Compare the two weighted losses.",
      "For 10,000 parcels the expected loss counts are " +
        4 * n +
        " and " +
        (100 - n) +
        ". Divide the first by the total and convert to a percentage.",
    ],
    [
      "Conditional probability",
      3,
      "Two boxes are equally likely. Box A has " +
        n +
        " gold and 2 black discs, B has equal numbers of gold and black. After drawing gold, what is the percentage chance the box was A?",
      (200 * n) / (3 * n + 2),
      "%",
      "Weight the possible sources by their gold rates.",
      "Divide the gold rate " +
        n +
        "/" +
        (n + 2) +
        " by its sum with 0.5 and multiply by 100.",
    ],
    [
      "Expected value",
      1,
      "A game pays " +
        d +
        " points with probability 0.3 and otherwise costs 4 points. Find the expected net score.",
      0.3 * d - 2.8,
      "points",
      "Give losses a negative sign.",
      "Weight the gain by 0.3 and the loss by 0.7.",
    ],
    [
      "Expected value",
      2,
      "You may roll a fair die once, or accept " +
        n +
        " points. A roll pays three times the face. Find the expected-value advantage of rolling, allowing negatives.",
      10.5 - n,
      "points",
      "Calculate the average die face.",
      "The expected payout is 3 × 3.5. Deduct the guaranteed score.",
    ],
    [
      "Expected value",
      2,
      "An audit randomly samples " +
        a +
        " files without replacement from 80 with 12 errors, each in a different file. Expected number of errors found?",
      a * 0.15,
      "errors",
      "Use linearity of expectation.",
      "Each sampled position has error probability 12/80. Multiply by the sample size.",
    ],
    [
      "Expected value",
      3,
      "A fair " +
        b +
        "-sided die numbered from 1 is rolled twice. Find the expected larger result.",
      ((b + 1) * (4 * b - 1)) / (6 * b),
      "units",
      "Count ordered pairs with maximum k.",
      "Exactly 2k − 1 ordered pairs have maximum k. Sum k(2k − 1) for k from 1 to " +
        b +
        " and divide by " +
        b +
        "².",
    ],
    [
      "Combinations",
      1,
      "There are " +
        b +
        " candidates. How many ways can you assign a different chair and secretary?",
      b * (b - 1),
      "ways",
      "The offices are distinct.",
      "Choose the chair in " +
        b +
        " ways and the secretary in " +
        (b - 1) +
        ".",
    ],
    [
      "Combinations",
      2,
      "A group of " +
        a +
        " people picks three representatives with no ranks. How many possible groups are there?",
      (a * (a - 1) * (a - 2)) / 6,
      "groups",
      "Correct for permutations within each group.",
      "Multiply " +
        a +
        " by " +
        (a - 1) +
        " by " +
        (a - 2) +
        " and divide by six.",
    ],
    [
      "Combinations",
      1,
      "A menu has " +
        n +
        " mains, 4 drinks and 3 desserts. How many meals include a main, a drink and an optional dessert?",
      n * 16,
      "meals",
      "Skipping dessert is a separate option.",
      "Multiply mains by four drinks and four dessert choices.",
    ],
    [
      "Combinations",
      2,
      "From " +
        n +
        " developers and 5 designers, choose two developers and one designer. How many distinct teams?",
      (n * (n - 1) * 5) / 2,
      "teams",
      "The developer pair is unordered.",
      "Multiply " +
        n +
        " by " +
        (n - 1) +
        ", divide by two, then multiply by five.",
    ],
    [
      "Combinations",
      3,
      "A row of " +
        a +
        " seats must hold two identical reserved signs with at least one empty seat between them. How many placements?",
      ((a - 1) * (a - 2)) / 2,
      "ways",
      "Exclude adjacent seat pairs.",
      "Subtract " + (a - 1) + " adjacent pairs from " + a + " choose two.",
    ],
    [
      "Combinations",
      3,
      "Split " +
        a +
        " identical tokens among three named teams, at least one each. How many allocations?",
      ((a - 1) * (a - 2)) / 2,
      "ways",
      "Mark dividers in the row of tokens.",
      "Choose two distinct gaps among the " + (a - 1) + " internal gaps.",
    ],
    [
      "Sets",
      1,
      "Of " +
        5 * d +
        " applicants, " +
        2 * d +
        " speak French and " +
        3 * d +
        " speak German. If " +
        n +
        " speak both, how many speak neither?",
      n,
      "people",
      "Count the overlap only once.",
      "The language totals sum to the whole group. Each double count must balance one person outside both sets.",
    ],
    [
      "Sets",
      2,
      "A group has " +
        10 * a +
        " people. " +
        6 * a +
        " like tea and " +
        (5 * a + 3) +
        " like coffee. What is the smallest possible overlap?",
      a + 3,
      "people",
      "Maximise the union.",
      "Subtract the group size from the two preference counts combined.",
    ],
    [
      "Algebra",
      1,
      "Two consecutive odd numbers sum to " + 4 * a + ". Find the larger.",
      2 * a + 1,
      "units",
      "They straddle their mean.",
      "Take half of the sum and add one.",
    ],
    [
      "Algebra",
      2,
      "Two notebooks and three pens cost £" +
        (2 * a + 9) +
        ". One notebook and one pen cost £" +
        (a + 3) +
        ". Find the price of a notebook.",
      a,
      "£",
      "Eliminate the notebooks first.",
      "Deduct twice the second bundle from the first to get £3 per pen. Remove that from the smaller bundle.",
    ],
    [
      "Algebra",
      2,
      "The positive roots of a quadratic have sum " +
        (n + 2) +
        " and product " +
        2 * n +
        ". Find the larger root.",
      n,
      "units",
      "Look for a small integer factor.",
      "One root is 2. Divide the product by two and check the sum.",
    ],
    [
      "Sequences",
      1,
      "A sequence begins at " +
        n +
        " and doubles before adding 3 each step. Find the fourth term.",
      8 * n + 21,
      "units",
      "Apply three updates.",
      "Terms two and three are " +
        (2 * n + 3) +
        " and " +
        (4 * n + 9) +
        ". Double the latter and add 3.",
    ],
    [
      "Sequences",
      2,
      "An arithmetic progression starts at 7 with common difference " +
        n +
        ". Find the sum of its first 20 terms.",
      140 + 190 * n,
      "units",
      "Find the last term before pairing.",
      "Ten pairs each sum to 14 + 19 × " + n + ".",
    ],
    [
      "Variance",
      2,
      "A random variable has variance " +
        a +
        ". What is the variance after multiplying each outcome by 3 and adding 5?",
      9 * a,
      "units²",
      "Offsets leave spread unchanged.",
      "Variance scales by the square of the multiplier. Multiply by nine.",
    ],
    [
      "Variance",
      3,
      "Two independent measurements have variances " +
        d +
        " and 16. Find the standard deviation of their difference.",
      Math.sqrt(d + 16),
      "units",
      "Subtracting independent noise still adds uncertainty.",
      "Sum the variances, then take the square root.",
    ],
    [
      "Variance",
      3,
      "A fair draw pays either zero or " +
        2 * a +
        " points with equal probability. Find its standard deviation.",
      a,
      "points",
      "Both results are equally far from the mean.",
      "The mean is " +
        a +
        ". Each squared deviation is " +
        a +
        "², so take the square root.",
    ],
    [
      "Optimisation",
      2,
      "A rectangle has perimeter " +
        4 * b +
        " metres. What is its maximum possible area?",
      b * b,
      "m²",
      "For a fixed sum, equal sides maximise the product.",
      "A square has side " + b + ". Square that length.",
    ],
    [
      "Optimisation",
      3,
      "A score follows S = " +
        2 * d +
        "x − x² for non-negative x. What is the largest achievable score?",
      d * d,
      "points",
      "Complete the square.",
      "Write S as " + d + "² − (x − " + d + ")². Set x equal to " + d + ".",
    ],
  ]);
  group(5, [
    [
      "Scheduling",
      1,
      "Interviews start at 09:00. Each lasts " +
        b +
        " minutes with 5 minutes between consecutive interviews. How many can finish by noon?",
      Math.floor(185 / (b + 5)),
      "interviews",
      "No gap is needed after the last interview.",
      "Allow an extra five minutes to complete the final cycle and divide 185 by " +
        (b + 5) +
        ", rounding down.",
    ],
    [
      "Scheduling",
      2,
      "Two shuttles run every " +
        3 * d +
        " and " +
        5 * d +
        " minutes. They leave together now. How many minutes until the next simultaneous departure?",
      15 * d,
      "minutes",
      "Look for the least common multiple.",
      "The common factor is " + d + ". Multiply it by 3 × 5.",
    ],
    [
      "Scheduling",
      1,
      "A report is due at 16:00. Editing takes " +
        d +
        " minutes after a 35-minute review. How many minutes after 14:00 is the latest review start?",
      85 - d,
      "minutes",
      "Work backwards from the deadline.",
      "Subtract both durations from 120 minutes.",
    ],
    [
      "Scheduling",
      2,
      "An event repeats every 7 days. The first is on day " +
        n +
        ". How many events occur by the end of day 80?",
      Math.floor((80 - n) / 7) + 1,
      "events",
      "Include the event on the starting date.",
      "Count whole weeks after day " + n + " and add one.",
    ],
    [
      "Workflow",
      2,
      "A draft takes " +
        a +
        " hours. After it, design takes 12 hours, while legal takes " +
        n +
        " hours then 4 hours for sign-off. How long until both branches finish?",
      a + Math.max(12, n + 4),
      "hours",
      "Find each branch duration.",
      "After the draft wait for the slower of 12 hours and " +
        (n + 4) +
        " hours.",
    ],
    [
      "Workflow",
      2,
      "A four-stage pipeline takes " +
        n +
        ", 20, 8 and 5 minutes per item. Each stage can run concurrently on a different item. How many minutes to finish five identical items from empty?",
      n + 113,
      "minutes",
      "Separate the first item from the next four.",
      "Add all four stages once, then four cycles of the slowest stage at 20 minutes.",
    ],
    [
      "Allocation",
      1,
      "Distribute " +
        (7 * d + 3) +
        " tasks as evenly as possible among seven analysts. How many does the busiest receive?",
      d + 1,
      "tasks",
      "Some analysts must handle one extra task.",
      "Divide the count by seven and round upwards.",
    ],
    [
      "Allocation",
      2,
      "A team has " +
        6 * a +
        " hours. Testing takes twice as long as drafting, and review takes three times as long as drafting. How many hours are for testing?",
      2 * a,
      "hours",
      "Translate the constraints into shares.",
      "Split time in the ratio 1 to 2 to 3. Testing takes one third.",
    ],
    [
      "Ranking",
      1,
      "Sam’s rank from the front is " +
        a +
        " and from the back is 8. How many people are in line?",
      a + 7,
      "people",
      "Sam is in both counts.",
      "Add the ranks and subtract one.",
    ],
    [
      "Ranking",
      2,
      "A league has " +
        d +
        " teams. Each pair meets once and draws are impossible. How many wins are recorded overall?",
      (d * (d - 1)) / 2,
      "wins",
      "Each match creates a single win.",
      "Count all unordered team pairs.",
    ],
  ]);
  group(7, [
    [
      "Accounting",
      1,
      "In a fictional balance sheet, assets are £" +
        240 * a +
        " and liabilities £" +
        80 * b +
        ". Find equity.",
      240 * a - 80 * b,
      "£",
      "Rearrange the balance sheet equation.",
      "Assets equal liabilities plus equity. Subtract liabilities.",
    ],
    [
      "Accounting",
      1,
      "Equipment costs £" +
        1200 * d +
        " and has a residual value of £600. Under straight-line depreciation over six years, what is the annual expense?",
      200 * d - 100,
      "£",
      "Exclude the residual value.",
      "Deduct £600 and divide the depreciable cost by six.",
    ],
    [
      "Accounting",
      2,
      "Opening inventory was £" +
        100 * a +
        ". Purchases were £8,000 and closing inventory £1,200. Calculate cost of goods sold, with no write-offs.",
      100 * a + 6800,
      "£",
      "Start with goods available for sale.",
      "Add purchases to opening inventory and subtract closing inventory.",
    ],
    [
      "Accounting",
      2,
      "A retailer begins with £" +
        300 * d +
        " receivables, bills £4,500 on credit and collects £3,900. Find closing receivables with no other movements.",
      300 * d + 600,
      "£",
      "Collections reduce the amount owed.",
      "Add invoices and deduct collections.",
    ],
    [
      "Accounting",
      1,
      "Current assets are £" +
        1000 * a +
        ", including £1,500 of inventory. Current liabilities are £5,000. Find the quick ratio excluding only inventory.",
      (1000 * a - 1500) / 5000,
      "times",
      "Remove inventory first.",
      "Divide current assets excluding inventory by current liabilities.",
    ],
    [
      "Business valuation",
      1,
      "A fictional company has " +
        d +
        " million shares at £4 each. Find its equity market value in £ millions.",
      4 * d,
      "£m",
      "Use the outstanding share count.",
      "Multiply the share price by shares in millions.",
    ],
    [
      "Business valuation",
      2,
      "Using only equity, debt and cash, a case has equity of £" +
        10 * b +
        "m, debt of £40m and cash of £12m. Find enterprise value in £m.",
      10 * b + 28,
      "£m",
      "Use net debt.",
      "Add debt to equity and deduct cash.",
    ],
    [
      "Business valuation",
      2,
      "A case uses a 7× enterprise value to EBITDA multiple on £" +
        a +
        "m EBITDA. With £15m net debt and no other adjustments, what is equity value in £m?",
      7 * a - 15,
      "£m",
      "The multiple first gives enterprise value.",
      "Multiply EBITDA by seven and subtract net debt.",
    ],
    [
      "Business valuation",
      2,
      "A hypothetical firm has £" +
        10 * d +
        "m annual revenue, £" +
        4 * d +
        "m direct costs and £20m other operating costs. Find operating margin as a percentage.",
      (100 * (6 * d - 20)) / (10 * d),
      "%",
      "Calculate operating profit before dividing.",
      "Deduct both cost lines from revenue, divide by revenue and convert to a percentage.",
    ],
    [
      "Insurance maths",
      1,
      "For " +
        n * 200 +
        " fictional policies the expected claim frequency is 0.04 per policy. At £500 per claim, what is total expected claim cost?",
      4000 * n,
      "£",
      "Multiply exposure, frequency and severity.",
      "Expected claims are " + 8 * n + ". Multiply by £500.",
    ],
    [
      "Insurance maths",
      2,
      "An insurer incurs £" +
        d * 1000 +
        " of losses and £6,000 in expenses against £50,000 of earned premium. Find the combined ratio as a percentage using this premium for both components.",
      2 * d + 12,
      "%",
      "Combine costs before dividing.",
      "Sum losses and expenses, divide by £50,000 and multiply by 100.",
    ],
    [
      "Insurance maths",
      2,
      "An example policy pays losses above a £100 excess up to a maximum payment of £900. For a £" +
        n * 90 +
        " loss, what does it pay?",
      Math.min(900, 90 * n - 100),
      "£",
      "Apply the excess before the payment cap.",
      "Deduct £100 and take the smaller of the result and £900.",
    ],
    [
      "Product metrics",
      1,
      "A trial brought " +
        d * 100 +
        " visits and " +
        (3 * d + 5) +
        " registrations. Find visitor conversion as a percentage.",
      (3 * d + 5) / d,
      "%",
      "Divide conversions by visits.",
      "Use registrations over visits, then multiply by 100.",
    ],
    [
      "Product metrics",
      2,
      "A service starts with " +
        d * 10 +
        " accounts, adds 55 new accounts and ends with " +
        (d * 10 + 25) +
        ". All new accounts remain. What percentage of starting accounts left?",
      300 / d,
      "%",
      "Reconcile opening and closing counts.",
      "Thirty existing accounts left. Divide by starting accounts and convert to a percentage.",
    ],
    [
      "Product metrics",
      1,
      "A test campaign spends £" +
        90 * b +
        " to acquire 60 new paying customers. What is acquisition cost per customer?",
      1.5 * b,
      "£",
      "Use paying customers as the denominator.",
      "Divide the campaign cost by 60.",
    ],
    [
      "Data analysis",
      2,
      "A table has " +
        d * 100 +
        " rows. Removing duplicates drops 10%, then a filter removes one fifth of those remaining. How many survive?",
      d * 72,
      "rows",
      "Apply the reductions in sequence.",
      "Multiply by 0.9 and then by 0.8.",
    ],
    [
      "Data analysis",
      2,
      "A database joins " +
        n +
        " orders for one customer with that customer’s 4 tickets using customer ID alone. How many rows does this inner join return?",
      4 * n,
      "rows",
      "Every order matches every ticket.",
      "There are four matched pairs per order.",
    ],
    [
      "Data analysis",
      2,
      "A classifier flags " +
        10 * a +
        " records, including " +
        d +
        " false positives. What is its precision as a percentage?",
      (100 * (10 * a - d)) / (10 * a),
      "%",
      "Precision is the true share of the flagged set.",
      "Subtract false positives from all flags, divide by flags and convert to a percentage.",
    ],
  ]);
  return rows;
}
