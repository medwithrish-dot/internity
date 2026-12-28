import { sectorItems } from "./sectorItems.ts";
import { shuffle, type Random } from "./mockItemsCore.ts";
// Each row selects unique positions in the sector item bank. The first
// group is central to that discipline, the rest give related practice.
const focus: Record<string, number[]> = {
  mechanical: [12, 13, 14, 15, 1, 8, 9, 2, 5, 7],
  civil: [16, 17, 18, 19, 3, 4, 14, 10, 11, 1],
  electrical: [20, 21, 22, 23, 2, 7, 30, 32, 34, 9],
  aerospace: [28, 29, 30, 31, 14, 11, 1, 8, 7, 15],
  chemical: [24, 25, 26, 27, 6, 5, 0, 4, 2, 11],
  systems: [32, 33, 34, 35, 10, 11, 30, 18, 7, 9],
  nuclear: [18, 32, 34, 11, 9, 8, 7, 10, 35, 26],
  energy: [2, 21, 23, 26, 32, 10, 7, 11, 9, 8],
  environmental: [19, 6, 24, 11, 7, 8, 9, 4, 26, 3],
  robotics: [33, 35, 30, 22, 7, 8, 9, 13, 12, 21],
  automotive: [12, 21, 28, 29, 2, 8, 9, 15, 14, 30],
  electronics: [22, 30, 20, 23, 21, 33, 35, 7, 9, 2],
  manufacturing: [0, 5, 10, 26, 1, 7, 9, 35, 32, 18],
  naval: [28, 29, 2, 14, 31, 4, 12, 15, 6, 11],
  structural: [14, 15, 29, 4, 3, 1, 11, 17, 18, 31],
  materials: [1, 4, 15, 5, 7, 8, 9, 11, 25, 24],
  law: [2, 7, 10, 0, 9, 17, 20, 28, 31, 5],
  disputes: [5, 12, 15, 33, 29, 30, 7, 17, 23, 34],
  "public-law": [14, 24, 26, 28, 30, 13, 4, 6, 1, 27],
  "corporate-law": [32, 11, 22, 0, 8, 20, 23, 2, 31, 34],
  "banking-law": [0, 2, 11, 9, 20, 23, 31, 5, 32, 35],
  "private-equity-law": [11, 32, 8, 22, 23, 35, 18, 31, 0, 5],
  "competition-law": [16, 24, 26, 4, 27, 30, 29, 8, 31, 18],
  "employment-law": [5, 15, 7, 17, 25, 13, 12, 26, 34, 20],
  "ip-law": [2, 7, 17, 35, 9, 16, 6, 10, 5, 20],
  "property-law": [7, 17, 15, 2, 9, 10, 34, 12, 0, 31],
  "privacy-law": [14, 12, 8, 22, 33, 2, 15, 1, 30, 13],
  "restructuring-law": [32, 11, 34, 35, 31, 20, 23, 9, 18, 5],
  arbitration: [5, 15, 17, 34, 7, 33, 12, 23, 28, 29],
};
export function subjectSkills(
  role: string,
  id: string,
  r: Random,
  client: string,
) {
  if ((role !== "law" && role !== "engineering") || !Object.hasOwn(focus, id))
    return [];
  const all = sectorItems(role, r, client),
    positions = focus[id];
  return [
    ...shuffle(positions.slice(0, 4), r),
    ...shuffle(positions.slice(4), r),
  ].map((i) => {
    const q = all[i],
      choices = shuffle(q.choices, r);
    return {
      ...q,
      technical: true,
      choices,
      answer: choices.indexOf(q.choices[q.answer]),
    };
  });
}
