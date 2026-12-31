import { paths, fields, type Field } from "../app/mocks/paths.ts";
export const drillSize = 10;
export const sheetCount = (field: Field) =>
  field === "law" ? 150 : field === "engineering" ? 50 : 25;
export const drillCount = (Object.keys(fields) as Field[]).reduce(
  (n, f) => n + sheetCount(f) * drillSize,
  0,
);

export const logicSets = 663;
export const practiceCount = drillCount + logicSets * drillSize;
export const availableTechnical =
  drillCount -
  Object.keys(paths.Tech).reduce(
    (n, f) => n + sheetCount(f as Field) * drillSize,
    0,
  );
export const availableCount = availableTechnical + logicSets * drillSize;
