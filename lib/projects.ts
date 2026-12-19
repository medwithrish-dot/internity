export const projects = [
  {
    slug: "campus-kitchen",
    title: "Campus kitchen",
    brief:
      "Help a student society share leftover lunches before collection closes.",
    scope:
      "A kitchen posts spare portions. A student reserves one and sees the updated count.",
    tasks: [
      "Sketch the two views and define a portion record.",
      "Build a list of available meals with expiry times.",
      "Disable reservations when stock reaches zero.",
      "Test simultaneous requests for the final portion.",
      "Show the stock changing in a two-minute demo.",
    ],
    drill: "doors",
    stretch:
      "Explain how the server would handle two reservations for one portion.",
    data: [
      { meal: "Pasta", portions: 3, collectBy: "14:30" },
      { meal: "Salad", portions: 0, collectBy: "14:00" },
    ],
  },
  {
    slug: "study-match",
    title: "Study match",
    brief:
      "Find a time for a project team that has three different timetables.",
    scope:
      "Two people select availability. Highlight at least one shared slot or explain why there is none.",
    tasks: [
      "Pick a single day and agree on 30-minute blocks.",
      "Create a slot selector with keyboard controls.",
      "Compute the intersection of two sets.",
      "Test empty schedules and slots that just touch.",
      "Demo both a match and an unsuccessful search.",
    ],
    drill: "merge",
    stretch: "How would you support students in different time zones?",
    data: [
      { team: "Design", slots: [9, 10, 12] },
      { team: "Build", slots: [10, 11] },
    ],
  },
  {
    slug: "fare-finder",
    title: "Fare finder",
    brief: "Help a commuter compare weekly travel costs with a tight budget.",
    scope:
      "Take a weekly budget and a list of fictional routes. Show only affordable options and sort by journey time.",
    tasks: [
      "Define the budget and journey fields in pence and minutes.",
      "Build an accessible route list.",
      "Filter by budget and sort numerically by duration.",
      "Try a zero budget and two routes with equal times.",
      "Pitch a trade-off between time and cost.",
    ],
    drill: "filter",
    stretch:
      "How would you show uncertain price estimates without overpromising?",
    data: [
      { route: "Bus", cost: 1250, minutes: 42 },
      { route: "Train", cost: 2400, minutes: 23 },
    ],
  },
  {
    slug: "quiet-space",
    title: "Quiet space",
    brief: "Show students when to visit the library to avoid busy periods.",
    scope:
      "Use an array of hourly readings. Plot the busiest time window and show the numbers in text too.",
    tasks: [
      "Agree how to label an hour with missing data.",
      "Sketch a chart and its text equivalent.",
      "Compute the busiest continuous two-hour window.",
      "Check equal counts and incomplete days.",
      "Present the recommendation and one data limitation.",
    ],
    drill: "window",
    stretch:
      "How would your team distinguish a missing measurement from zero visitors?",
    data: [{ day: "Monday", counts: [8, 12, 23, 32, 18, 11] }],
  },
];
