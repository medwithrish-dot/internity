import { city } from "./lawCity.ts";
import { us } from "./lawUS.ts";
import { more } from "./lawMore.ts";
import { uk } from "./lawUK.ts";
export type LawExercise = {
  title: string;
  prompt: string;
  words?: number;
  characters?: number;
  practiceWords?: number;
  checks: string[];
  challenge: string;
  example: string;
};
export type LawRoute = {
  label: string;
  sources: string[];
  application: string;
  stages: string[];
  exercises: LawExercise[];
};
export type LawFirm = { name: string; aliases?: string[]; routes: LawRoute[] };
export const lawFirms = [...city, ...us, ...more, ...uk].sort((a, b) =>
  a.name.localeCompare(b.name, "en-GB"),
);
function firmKey(s: string) {
  return s
    .normalize("NFD")
    .toLowerCase()
    .replace(/\b(and|llp|llc|limited)\b/g, "")
    .replace(/[^a-z0-9]/g, "");
}
export function lawFirm(company: string) {
  const key = firmKey(company);
  if (!key) return;
  return lawFirms.find((f) =>
    [f.name, ...(f.aliases ?? [])].some((n) => firmKey(n) === key),
  );
}
export function lawRoute(company: string, selection?: string) {
  const firm = lawFirm(company);
  if (!firm) return;
  const i = Number(selection);
  const index = Number.isInteger(i) && i >= 0 && i < firm.routes.length ? i : 0;
  return { firm, index, route: firm.routes[index] };
}
