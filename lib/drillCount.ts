import { fields, type Field } from "../app/mocks/paths.ts";
export const drillSize = 10;
export const sheetCount = (field: Field) =>
  field === "law" || field === "engineering" ? 50 : 25;
export const drillCount = (Object.keys(fields) as Field[]).reduce(
  (n, f) => n + sheetCount(f) * drillSize,
  0,
);
