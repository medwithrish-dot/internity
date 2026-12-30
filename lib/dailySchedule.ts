import { deadlines } from "../components/arcade/focus.js";
export const signalPenaltySeconds = 5;
export const dailyModes = [
  {
    id: "balloon",
    title: "Air Reserve",
    rule: "Pump for 10 points at a time. Bank before the balloon bursts or time runs out.",
    buttons: ["Pump", "Bank"],
    limit: 0,
  },
  {
    id: "relay",
    title: "Phase Relay",
    rule: "Follow the arrow on Match. Choose the opposite direction on Reverse.",
    buttons: ["Left", "Right"],
    limit: 2500,
  },
  {
    id: "filter",
    title: "Dispatch Filter",
    rule: "Accept striped triangles only. Pass on every other shape.",
    buttons: ["Accept", "Pass"],
    limit: deadlines.filter,
  },
  {
    id: "safe",
    title: "Pin Point",
    rule: "Stop the marker inside the mint arc twice to clear each level. Watch for changes of speed and direction.",
    buttons: ["Stop marker"],
    limit: 0,
  },
  {
    id: "detail",
    title: "Detail Scanner",
    rule: "Compare the two codes. One changed digit makes them different.",
    buttons: ["Same", "Different"],
    limit: 3400,
  },
  {
    id: "switch",
    title: "Harbour Dispatcher",
    rule: "At the top, count sides for odd or even. At the bottom, choose irregular or regular.",
    buttons: ["Odd", "Even"],
    limit: deadlines.switch,
  },
  {
    id: "sprint",
    title: "Effort Sprint",
    rule: "Check each equation in 3.5 seconds. Round roots to the nearest tenth.",
    buttons: ["True", "False"],
    limit: 3500,
  },
  {
    id: "orbit",
    title: "Orbit Control",
    rule: "Follow the middle arrow and ignore the other four.",
    buttons: ["Left", "Right"],
    limit: 2200,
  },
  {
    id: "signal",
    title: "Signal Dock",
    rule: `Follow the middle arrow. If it’s alone, wait one second without pressing. Each miss costs ${signalPenaltySeconds} seconds.`,
    buttons: ["Left", "Right"],
    limit: deadlines.signal,
  },
] as const;
export type Mode = (typeof dailyModes)[number];

const dateFormat = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Europe/London",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});
export function londonDay(ms = Date.now()) {
  const parts = dateFormat.formatToParts(ms);
  return ["year", "month", "day"]
    .map((k) => parts.find((p) => p.type === k)?.value)
    .join("-");
}
export function modeFor(day: string) {
  return dailyModes[
    (Date.parse(day + "T00:00:00Z") / 86400000) % dailyModes.length
  ];
}
