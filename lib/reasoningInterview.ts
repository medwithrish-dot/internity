// Prompt, example reasoning, then a change to the assumptions.
export const reasoningInterview = [
  [
    "Estimate annual worldwide Netflix subscription revenue without looking anything up. Explain your assumptions, give a range and tell me which input you would verify first.",
    "Count paid accounts rather than viewers. Multiply average paying accounts by a blended monthly fee and twelve. For illustration only, 250 million accounts at $10 a month give $30 billion per year. Separate advertising, check currency and vary the two inputs.",
    "What happens if account numbers rise by 10% while revenue per account falls by 10%?",
  ],
  [
    "A thousand labelled bottles contain exactly one faulty sample. Ten reusable test strips each give one yes or no result for a pooled sample. You get one simultaneous round. Assume perfect detection even when mixed. How would you identify the bottle and justify the limit?",
    "Give each bottle a different ten-place pattern of yes and no marks. Put a drop on every strip marked yes. The positive strips reproduce one label. Ten strips distinguish 1,024 patterns, while nine distinguish only 512. Labels 1 to 1,000 can avoid the all-negative pattern.",
    "What assumption fails if there can be two faulty bottles?",
  ],
  [
    "With two identical eggs and 100 floors, find the lowest floor that breaks an egg. Higher floors always break it too. An intact egg can be reused. Allow for neither egg breaking anywhere. Minimise the worst-case number of drops and explain why you cannot do better.",
    "Start at 14, then move up 13, 12 and so on, capping the next test at 100. After a break, test each untried floor above the last safe one in order. The shrinking gaps keep the worst case at 14. With 13 attempts the gaps can cover at most 13 + 12 + … + 1 = 91 floors.",
    "If floor 27 is safe but 39 breaks the egg, what do you test next and how many tries remain?",
  ],
  [
    "A group of 100 policies each has a 2% annual chance of paying £500. Explain the expected loss if all claims are driven by the same storm. What changes if the policies are independent?",
    "Both models give £1,000 expected cost. In the shared event model losses are either zero or £50,000. Independent outcomes spread the losses across many more totals. Explain why the average alone hides the difference.",
    "Which model has the higher chance of no claims, and how would you calculate it?",
  ],
  [
    "A claims check flags 90% of incorrect claims and 5% of correct ones. Only 1% of claims are incorrect. Would you tell a colleague that most flagged claims are wrong? Talk me through your estimate.",
    "Out of 10,000 claims, 90 incorrect and 495 correct claims are flagged. The fraction incorrect among flags is 90/585, about 15%. Distinguish sensitivity from the probability after seeing a flag.",
    "Would halving the false alarm rate double the proportion of flags that are incorrect?",
  ],
  [
    "A policy pays only the first £400 of each loss. Two customers each average £300 in losses a year. Can we infer the same expected payout? Give a counterexample and explain it without jargon.",
    "Assume at most one incident. A fixed £300 loss pays £300. A 50% chance of a £600 loss and otherwise zero gives the same expected loss but a £200 expected payout after the cap.",
    "How would your example change with a £100 excess instead of the cap?",
  ],
  [
    "Estimate how many cracked phone screens an insurer covering a university town might pay for each month. Build a model, explain double counting and give a quick reality check.",
    "Separate population, phones per person, insured share, market share, incident frequency and valid claims. Convert annual rates to a monthly figure. Check against repair-shop throughput and seasonal changes.",
    "Which two inputs might move together during term time?",
  ],
  [
    "A quote is accepted by 30% of lower-risk customers and 75% of higher-risk customers. Four fifths of all quotes go to the lower-risk group. What share of accepted policies is higher risk? Explain the implication for a forecast.",
    "From 100 offers, expect 24 lower-risk and 15 higher-risk acceptances. Around 38% of the 39 accepted policies are higher risk. Price and acceptance can change the mix of the book.",
    "What would you want to measure after a price increase?",
  ],
  [
    "Two fair six-sided dice are rolled. You are told at least one shows six. What is the chance of a double six? How might the way you got the information change the answer?",
    "Eleven ordered outcomes qualify when the statement is a filter applied to every roll. One is a double, so the chance is 1/11. If only the first die is inspected and shows six, the other die is still uniform and the chance is 1/6.",
    "How would you explain the difference using a small table?",
  ],
  [
    "A game costs £5. You toss a fair coin until the first head or until three tosses are complete. The game pays £3 per toss. Is the entry price above or below the expected payout? Explain your shortcut.",
    "The first toss always happens, the second with probability one half and the third with probability one quarter. Expected payout is £3 × 1.75 = £5.25. Distinguish expected profit from the chance of a loss.",
    "If the third toss paid double, how much would the fair price change?",
  ],
  [
    "A trader quotes 47 to buy and 53 to sell a ticket paying 0 or 100 with equal probability. What would you ask before calling the quote profitable?",
    "The unconditional mean is 50. If orders are independent of value, the gross expected gain per trade is three. Ask about information available to the customer, trading costs and position limits.",
    "How does the argument change if buyers see the outcome first?",
  ],
  [
    "Estimate how many contactless payments take place in a large railway station on a weekday. Choose a boundary for the estimate and show how you would check it.",
    "Define whether ticket gates and shops count. Estimate gate transactions from passenger flows and payment share. Model shop purchases separately. Compare peak throughput with terminal capacity.",
    "What changes if you count individual customers instead of transactions?",
  ],
  [
    "There are eight identical-looking parcels and one is slightly heavier than the other seven. How can you guarantee finding it with two uses of a balance scale?",
    "Weigh three against three. A balance leaves the other two. Otherwise keep the heavier group of three. A final one-against-one comparison identifies the heavy parcel, including a tie within the group of three.",
    "Why would starting with four against four make the worst case worse?",
  ],
  [
    "A team reports that the average time to settle a claim fell in both regions but rose overall. Can that happen? Construct a numerical example and tell me how you would report it.",
    "Suppose nine fast claims take two days each and one slow claim takes ten, averaging 2.8 days. Next period one fast claim takes one day and nine slow claims take nine days, averaging 8.2. Compare at fixed mix as well as actual mix.",
    "What data would you ask for to separate a change in mix from a change in performance?",
  ],
  [
    "Estimate one year of fare income for a new bus route. Explain what you would do if you only had observations from one busy hour.",
    "Start with trips per day, paid journeys per trip and realised fare. Separate peak and off-peak, weekends and concessions. A busy hour is a biased basis for an annual estimate. Cross-check against capacity.",
    "How could more passengers still lead to lower revenue?",
  ],
  [
    "An insurer samples 100 independent policies with a 1% claim probability each. A manager expects exactly one claim. Explain how likely no claims are, using a rough estimate if needed.",
    "Expected count is one. The probability of no claim is 0.99 raised to 100, about 37%. A rough exponential approximation gives the same order. State why independence matters.",
    "Can you produce a model with the same expectation and a much higher chance of zero claims?",
  ],
] as const;
export const casesByPack: Record<string, number[]> = {
  banking: [0, 11, 14, 13, 12],
  quant: [1, 2, 8, 9, 10, 12, 15],
  insurance: [3, 4, 5, 6, 7, 13, 15],
  consulting: [0, 6, 11, 13, 14],
  accounting: [0, 13, 14],
  engineering: [1, 2, 12],
};
