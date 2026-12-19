import { rows, type Notebook } from "./notebook.ts";
export function londonDate(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  return ["year", "month", "day"]
    .map((type) => parts.find((p) => p.type === type)?.value)
    .join("-");
}
export function timeline(book: Notebook) {
  return rows(book, "application").sort(
    (a, b) =>
      Number(a.value.phase === "Closed") - Number(b.value.phase === "Closed") ||
      (a.value.date || "z").localeCompare(b.value.date || "z"),
  );
}
export function due(date: string, today: string) {
  if (!date) return "No date set";
  const n = (Date.parse(date) - Date.parse(today)) / 86400000;
  const label = new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
  return n === 0
    ? "Today"
    : n === 1
      ? "Tomorrow"
      : n < 0
        ? label + " · overdue"
        : n <= 7
          ? label + " · in " + n + " days"
          : label;
}
