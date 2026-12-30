export function lawSeconds(firm: string) {
  return /\bwillkie\b/i.test(firm) ? 60 : /\bkennedys\b/i.test(firm) ? 90 : 120;
}
export function lawVideo(area: string, company: string) {
  const firm = company || "your chosen firm";
  const stories = [
    [
      "Teamwork",
      "Tell us about a piece of work where someone else needed your contribution before they could start. How did you keep the team moving when the plan changed?",
    ],
    [
      "A difficult situation",
      "Describe a time two important commitments clashed. What did you protect, who did you tell and what was the consequence?",
    ],
    [
      "Learning from failure",
      "Give an example of work that fell short of expectations. What was your part in the outcome and what evidence shows that you improved afterwards?",
    ],
    [
      "Disagreement",
      "When did a teammate fundamentally disagree with your recommendation? What did you do to understand their position and how did it affect the decision?",
    ],
    [
      "Responding to feedback",
      "Tell us about feedback that was uncomfortable to hear. Which change would a colleague have noticed in your next piece of work?",
    ],
  ];
  const motives = [
    [
      "Why law?",
      "Which experience helped you decide to qualify as a solicitor? Explain what you enjoyed about the work itself and one demanding aspect you have considered.",
    ],
    [
      "Why commercial law?",
      "Describe a business decision where you would want to advise on the legal issues. Why does that contribution appeal to you more than making the investment decision?",
    ],
    [
      "Practice area",
      "Choose a matter in " +
        area.toLowerCase() +
        ". Which stage would you want to assist with as a trainee, and what experience makes you curious about it?",
    ],
    [
      "Why this firm?",
      "What did you learn about " +
        firm +
        " that changed your shortlist? Connect a specific piece of its work or training to an experience of your own.",
    ],
    [
      "Office choice",
      "Which office of " +
        firm +
        " are you targeting? Explain how its local clients or teams fit your interests and how you would work with another office.",
    ],
    [
      "Commercial awareness",
      "Choose a recent development you have followed. Which client of " +
        firm +
        " would have to rethink a decision, and which two practice groups could help?",
    ],
  ];
  return [...stories, ...motives].map(([topic, prompt], i) => ({
    topic,
    prompt,
    motivation: i >= stories.length,
    criteria:
      i < stories.length
        ? [
            "I set out the situation and my responsibility.",
            "I described my own action and why I chose it.",
            "I gave a specific result.",
            "I explained what I changed afterwards.",
          ]
        : [
            "I directly answered the question.",
            "I gave a concrete, verifiable example.",
            "I explained why it matters to the client or trainee.",
            "I linked that point to my own decision or interests.",
          ],
  }));
}
