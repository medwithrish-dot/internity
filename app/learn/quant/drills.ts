type Puzzle = [prompt: string, answer: number, reasoning: string];
export const methods: {
  name: string;
  tip: string;
  problems: Puzzle[];
  python: string;
}[] = [
  {
    name: "Expected value",
    tip: "Work backwards. At each decision, compare the offer in front of you with the average value of continuing.",
    problems: [
      [
        "A machine offers 2, 5 or 11 points with equal probability. You may keep the offer or pay 1 point for one independent replacement that you must accept. What is the highest expected score before you see the first offer?",
        7,
        "A replacement averages (2 + 5 + 11) ÷ 3 − 1 = 5. Replace 2, keep 11 and either choice works at 5. The three average outcomes are 5, 5 and 11, so the mean is 7.",
      ],
      [
        "A courier can take 8 points now or inspect a parcel worth 3 or 15 with equal chances. After inspection they can still take 8. What is the most they should pay up front to inspect, if they maximise expected points?",
        3.5,
        "With the option, the courier earns 8 or 15. Their average rises from 8 to 11.5. That makes 3.5 the break-even fee.",
      ],
      [
        "Three envelopes open in sequence. Each independently holds either 0 or 12 points with equal chances. Keep the first amount you accept and give up the rest. You must take the last if you pass twice. What is the optimal expected payout?",
        10.5,
        "The last draw averages 6. With two left, keep 12 or continue for an average of 6, worth 9 overall. With three left the same decision gives (12 + 9) ÷ 2 = 10.5.",
      ],
    ],
    python: `from random import Random
rng = Random(41)
def play():
    draw = lambda: rng.choice([2, 5, 11])
    first = draw()
    return draw() - 1 if first < 5 else first

print(sum(play() for _ in range(50000)) / 50000)`,
  },
  {
    name: "Conditional probability",
    tip: "Count the cases that survive the observation. The way you obtained the observation matters.",
    problems: [
      [
        "Pick one of two trays with equal chances. The first holds 3 red tokens and 1 blue. The second holds 1 red and 3 blue. Draw a random token and see red. Without replacing it, what is the chance of another red from that tray, in percent?",
        50,
        "Three of the four equally likely first reds belong to the first tray. Only that tray can produce another red. Multiply 3/4 by 2/3 to get 1/2.",
      ],
      [
        "A random order goes to a fast queue 80% of the time. The fast queue runs late on 5% of its orders, the other on 30%. A customer reports a late delivery selected uniformly from all late deliveries. What is the chance it used the fast queue, in percent?",
        40,
        "For every 100 orders on average, 4 late orders came from the fast queue and 6 from the other queue. The relevant share is 4 out of 10.",
      ],
      [
        "A fair coin selects a fair die or a die that always shows 6. The selected die shows 6 twice in a row. What is the chance it is the loaded die, in percent to one decimal place?",
        97.3,
        "Two sixes have likelihood 1/36 for the fair die and 1 for the loaded die. Equal starting odds become 36 to 1. Divide 36 by 37 and multiply by 100.",
      ],
    ],
    python: `from random import Random
rng = Random(22)
kept = hits = 0
for _ in range(50000):
    tray = rng.choice(["RRRB", "RBBB"])
    first, second = rng.sample(tray, 2)
    if first == "R":
        kept += 1
        hits += second == "R"
print(100 * hits / kept)`,
  },
  {
    name: "Linearity of expectation",
    tip: "Count one small event at a time. Adding expected counts works even when the events depend on each other.",
    problems: [
      [
        "Four blue flags and four white flags hang in a uniformly random line. How many adjacent pairs have different colours on average?",
        4,
        "There are seven gaps. At any gap, four of the seven remaining flags have the opposite colour to the first. Add seven probabilities of 4/7. A flag can belong to two pairs.",
      ],
      [
        "A random permutation assigns ten parcels to ten lockers. Each parcel has its own correct locker. What is the expected number in the correct locker?",
        1,
        "Each parcel has a 1/10 chance of landing in its own locker. The ten indicators add to an expected count of 1.",
      ],
      [
        "Six sensors independently flash in a second with probability 1/2 each. How many unordered pairs of sensors both flash in that second on average?",
        3.75,
        "There are 6 × 5 ÷ 2 = 15 pairs. Each pair flashes together with probability 1/4. Add 15 quarters, even though pairs can share a sensor.",
      ],
    ],
    python: `from random import Random
rng = Random(7)
def changes():
    flags = rng.sample("BBBBWWWW", 8)
    return sum(a != b for a, b in zip(flags, flags[1:]))

print(sum(changes() for _ in range(50000)) / 50000)`,
  },
  {
    name: "Symmetry",
    tip: "Look for a reversible change that pairs outcomes of equal probability. Check for ties before dividing by two.",
    problems: [
      [
        "Two players each roll one independent fair ten-sided die numbered 1 to 10. The first player must strictly beat the second. What is the first player’s chance of winning, in percent?",
        45,
        "A tie occurs on 10 of the 100 outcomes. Swapping the players pairs every remaining win with a loss. Half of the remaining 90 outcomes are wins.",
      ],
      [
        "Four different bids arrive in uniformly random order. What is the chance the highest bid arrives after both the lowest and the second highest, in percent to one decimal place?",
        33.3,
        "Ignore the fourth bid. Each of the three relevant bids is equally likely to come last among those three. That gives one chance in three.",
      ],
      [
        "Seven tickets numbered 1 to 7 are shuffled. What is the expected value of the middle number after sorting just the first three tickets?",
        4,
        "Replace every number x by 8 − x. Each triple has an equally likely partner whose middle value adds to 8 with the original. A middle value of 4 also satisfies the pairing.",
      ],
    ],
    python: `from random import Random
rng = Random(73)
def roll():
    return rng.randint(1, 10)

wins = sum(roll() > roll() for _ in range(50000))
print(100 * wins / 50000)`,
  },
];

export function assessQuote(
  bid: number,
  ask: number,
  size: number,
  highTickets: number,
) {
  if (
    ![bid, ask].every(Number.isSafeInteger) ||
    bid < 0 ||
    ask > 20 ||
    bid >= ask ||
    !Number.isInteger(size) ||
    size < 1 ||
    size > 100 ||
    !Number.isInteger(highTickets) ||
    highTickets < 1 ||
    highTickets > 3
  )
    return null;
  const fair = 4 + (12 * highTickets) / 4;
  const loss = Math.max(0, bid - 4, 16 - ask) * size;
  return { fair, spread: ask - bid, buy: fair - bid, sell: ask - fair, loss };
}
