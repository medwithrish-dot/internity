import {
  calc,
  randomFor,
  shuffle,
  type Calculation,
  type MockQuestion,
} from "./mockItemsCore.ts";
export function mix(q: MockQuestion, seed: number) {
  const choices = shuffle(q.choices, randomFor("order", seed));
  return { ...q, choices, answer: choices.indexOf(q.choices[q.answer]) };
}
export function puzzle(index: number, variant: number) {
  const r = randomFor("logic/" + index, variant);
  const n = variant + 4,
    a = r(3, 9),
    b = r(2, 6),
    t = n + 4;
  const tasks: Calculation[] = [
    [
      "Intersecting groups",
      `Of ${10 * n} applications, ${6 * n} pass screening, ${7 * n} pass testing and ${n} pass neither. How many pass exactly one check?`,
      5 * n,
      `The union is ${9 * n}. The two counts sum to ${13 * n}, so ${4 * n} pass both. Subtract this overlap from the union`,
    ],
    [
      "Forced overlap",
      `Of ${10 * n} people, ${8 * n} speak French, ${7 * n} speak Italian and ${6 * n} speak German. What is the smallest number who must speak all three?`,
      n,
      `The ${21 * n} memberships exceed two per person by ${n}. This bound is attainable by giving disjoint groups of ${2 * n}, ${3 * n} and ${4 * n} people exactly one missing language each`,
    ],
    [
      "Minimum returns",
      `Each of ${5 * n} couriers enters a hub once from outside. From there they may take any sequence of return trips. Exactly ${3 * n} distinct couriers took the east loop and ${3 * n + a} took the west loop. What is the minimum number who took both?`,
      n + a,
      `Count each loop once per person. The two sets total ${6 * n + a}. Spread them over all ${5 * n} couriers to minimise overlap`,
    ],
    [
      "Constrained seating",
      `A row has ${t} numbered seats. Two named guests choose different seats, with at least two empty seats between them. No one else sits down. How many placements are possible?`,
      (t - 2) * (t - 3),
      `Remove two reserved spaces between the guests. Choose two of ${t - 2} remaining positions, then multiply by two for the two orders`,
    ],
    [
      "Booking order",
      `Two ordered talks must run in sequence, though other events may intervene. Three further distinct talks must run as one block in any order. Place the five talks in ${t} numbered slots, one per slot, leaving other slots free. How many timetables are possible?`,
      3 * (t - 2) * (t - 3) * (t - 4),
      `Choose one of ${t - 2} starts for the block and one of six internal orders. Choose two of the ${t - 3} unused slots for the ordered pair. Their order is fixed`,
    ],
    [
      "Unequal sampling",
      `A fair coin selects one of two boxes. One holds ${n} gold and ${n} silver tokens. The other holds ${a} gold and ${2 * a} silver. Two draws without replacement from the chosen box both give gold. What is the probability in percent that the first box was chosen? Round to four decimal places.`,
      (100 * ((n - 1) / (4 * n - 2))) /
        ((n - 1) / (4 * n - 2) + (a - 1) / (9 * a - 3)),
      `The likelihoods are ½ × ${n - 1}/${2 * n - 1} and ⅓ × ${a - 1}/${3 * a - 1}. With equal priors, divide the first likelihood by their sum and multiply by 100`,
    ],
    [
      "Batch inference",
      `A printer uses up paper at £${a} per pack before starting paper at £${a + b} per pack. It uses ${5 * n} packs at a total cost of £${5 * n * a + (2 * n + 1) * b}. How many cheaper packs went into the run?`,
      3 * n - 1,
      `All cheap would cost £${5 * n * a}. Each expensive pack adds £${b}, so the extra £${(2 * n + 1) * b} buys ${2 * n + 1} upgrades. Subtract from ${5 * n}`,
    ],
    [
      "Two tariffs",
      `A venue charges a fixed booking fee plus a price per guest. For ${n} guests the bill is £${n * a + 2 * n}. For ${n + b} guests it is £${(n + b) * a + 2 * n}. A second venue charges £${a + 2} per guest with no fee. At what whole guest count does the first venue become strictly cheaper for the first time?`,
      n + 1,
      `The extra ${b} guests cost £${a * b}, giving £${a} each and a fixed £${2 * n} fee. Saving £2 per guest must exceed £${2 * n}. Equality at ${n} is insufficient`,
    ],
    [
      "Weighted recovery",
      `A team completes ${n} equal jobs at ${a} jobs per hour and ${2 * n} more at ${2 * a} jobs per hour. A delay adds 30 minutes. Find the overall jobs per hour to four decimal places.`,
      (3 * n) / ((2 * n) / a + 0.5),
      `Both groups take ${n}/${a} hours each. Divide ${3 * n} jobs by the combined time including half an hour`,
    ],
    [
      "Profit threshold",
      `A show costs £${100 * n + a}. It has sold ${n} tickets at £60. A platform keeps 20% of every ticket sale. Remaining tickets are £25 each. How many more must sell to make a strictly positive profit?`,
      Math.floor((52 * n + a) / 20) + 1,
      `Revenue after fees so far is £${48 * n}. Each new ticket adds £20. Divide the remaining £${52 * n + a} by 20, round down and add one for strict profit`,
    ],

    [
      "Deadline chain",
      `A review starts on day 0. Two teams work in parallel for ${n} and ${n + a} days. Sign-off takes ${b} more days after both finish. A third independent review starts on day ${a} and takes ${n + b + 1} days. How many days can the shorter of the original two tasks slip before the overall completion date moves?`,
      a + 1,
      `Sign-off ends on day ${n + a + b}. The third review ends on day ${n + a + b + 1}. The short task can finish as late as day ${n + a + 1} and still leave ${b} days for sign-off. Subtract its original duration`,
    ],
    [
      "Counting exceptions",
      `A policy flags numbered files 1 to ${12 * n} inclusive if the number is divisible by 3 or 4, except that multiples of both are exempt. How many are flagged?`,
      5 * n,
      `Count ${4 * n} multiples of 3 and ${3 * n} multiples of 4. Remove both copies of each of the ${n} multiples of 12`,
    ],
    [
      "Unknown weights",
      `A sealed crate holds ${4 * n} components. Standard pieces weigh ${a} g, reinforced pieces weigh ${a + b} g and a liner weighs ${n} g. The whole crate weighs ${4 * n * a + n + (n + 2) * b} g including that liner and no other packaging. How many standard pieces are inside?`,
      3 * n - 2,
      `Remove the liner and the base weight of ${4 * n} standard parts. Divide the remaining ${(n + 2) * b} g by ${b} g to count reinforced pieces, then subtract from the total`,
    ],
    [
      "Voting rules",
      `A motion needs at least two thirds of votes cast and strictly more than half of all ${6 * n} members in favour. Exactly ${2 * n} members abstain. How many yes votes are needed at minimum?`,
      3 * n + 1,
      `The two-thirds rule needs at least ${Math.ceil((8 * n) / 3)} of ${4 * n} voters. The membership rule requires more than ${3 * n}, which is stricter`,
    ],
    [
      "Pipeline bottleneck",
      `A single scanner takes ${a} minutes per parcel and a single printer takes ${a + b} minutes per label. Printing starts only after that parcel is scanned. Machines run concurrently with space to queue. Starting empty, how many minutes until ${n} parcels are labelled at the earliest?`,
      a + n * (a + b),
      `Wait ${a} minutes for the first scan. The slower printer can then run continuously for ${n} cycles of ${a + b} minutes`,
    ],
    [
      "Bounded averages",
      `The mean of five distinct whole numbers is ${t}. Each number is at least ${n}. What is the largest possible median?`,
      Math.floor((5 * t - 2 * n - 4) / 3),
      `For median m the smallest possible total is ${n} + ${n + 1} + m + (m + 1) + (m + 2). Set this at most ${5 * t}, round m down and put any remainder into the largest number`,
    ],
    [
      "Relative speed",
      `Two cyclists leave the same point together in opposite directions around a ${n * 100} m loop at ${a} and ${b} m/s. How many metres has the first cyclist travelled by their third meeting after departure? Round to four decimals.`,
      (3 * n * 100 * a) / (a + b),
      `At the third meeting the combined distance is ${300 * n} m. The first cyclist covers the fraction ${a}/${a + b} of it`,
    ],
    [
      "Cohort survival",
      `A club retains 80% of its members each year and then admits ${5 * n} new members. After two years it has ${25 * n + 16} members. How many were there originally?`,
      25 * n + 25,
      `Undo the second intake, divide by 0.8, then repeat. The first reverse step gives (${25 * n + 16} − ${5 * n}) ÷ 0.8 = ${25 * n + 20}. Subtract the intake again and divide by 0.8`,
    ],
    [
      "Assigned pairs",
      `There are ${n} analysts and ${n} reviewers, paired one to one by project. A panel needs one analyst and two distinct reviewers. Neither reviewer can share the analyst’s project. How many panels are possible?`,
      (n * (n - 1) * (n - 2)) / 2,
      `Choose the analyst in ${n} ways. Pick two from the ${n - 1} eligible reviewers. Divide the ordered count by two because swapping reviewers gives the same panel`,
    ],
    [
      "Repeated inspections",
      `In a batch of ${n * 10} devices, ${2 * n} fail inspection one. Half of those failures pass on retest. A separate audit rejects ${a} of the original passes. Choose uniformly from all final passes. What is the percentage chance of choosing a recovered device? Round to four decimals.`,
      (100 * n) / (9 * n - a),
      `The final pool has ${8 * n - a} surviving original passes plus ${n} recovered devices. Divide ${n} by ${9 * n - a} and multiply by 100`,
    ],
  ];
  return mix(calc(r, tasks[index]), variant * 20 + index);
}
