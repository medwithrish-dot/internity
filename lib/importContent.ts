import { validateItem } from "./validateContent.ts";
import type { Revision } from "./revisions.ts";
const fields = [
  "slug",
  "source",
  "cat",
  "skill",
  "level",
  "text",
  "choices",
  "key",
  "hint",
  "why",
];
export const csvSample =
  fields.join(",") +
  "\nexample-fee,Original workshop example,0,Proportions,0,What is a 2% fee on £400?,£8;£20;£80,£8,Convert to a decimal.,Multiply £400 by 0.02.";
export const jsonSample = JSON.stringify(
  [
    {
      slug: "example-units",
      source: "Original example",
      item: {
        cat: 0,
        level: 1,
        skill: "Data interpretation",
        collection: "Pilot sale",
        text: "What was the total sale value?",
        choices: ["£300", "£30", "£3,000"],
        key: "£300",
        hint: "Multiply quantity and price.",
        why: "Sell 20 units at £15 apiece.",
        exhibits: [
          {
            title: "A · Quantity",
            rows: [
              ["Lot", "Units"],
              ["North", "20"],
            ],
          },
          {
            title: "B · Unit price",
            rows: [
              ["Lot", "£"],
              ["North", "15"],
            ],
          },
        ],
        cells: ["A1", "B1"],
      },
    },
  ],
  null,
  2,
);
function csv(text: string) {
  const rows: string[][] = [];
  let row: string[] = [],
    value = "",
    quoted = false;
  for (let i = 0; i <= text.length; i++) {
    const c = text[i] ?? "\n";
    if (c === '"') {
      if (quoted && text[i + 1] === '"') {
        value += '"';
        i++;
      } else quoted = !quoted;
    } else if (!quoted && (c === "," || c === "\n")) {
      row.push(value.trim());
      value = "";
      if (c === "\n") {
        if (row.some(Boolean)) rows.push(row);
        row = [];
      }
    } else value += c;
  }
  if (quoted || rows.shift()?.join() !== fields.join())
    throw Error("Use the CSV template header and close all quotes.");
  return rows.map((row) => {
    const [slug, source, cat, skill, level, text, choices, key, hint, why] =
      row;
    return row.length === fields.length && cat && level
      ? {
          slug,
          source,
          item: {
            cat: +cat,
            skill,
            level: +level,
            text,
            choices: choices.split(";"),
            key,
            hint,
            why,
          },
        }
      : null;
  });
}
export function importPlan(raw: string, known: Revision[]) {
  const errors: string[] = [],
    entries: Revision[] = [];
  let skipped = 0;
  try {
    const data = raw.trim().startsWith("[") ? JSON.parse(raw) : csv(raw);
    if (!Array.isArray(data) || !data.length || data.length > 100)
      throw Error("Supply 1–100 rows.");
    const seen = new Set<string>();
    data.forEach((r, i) => {
      const slug = r?.slug,
        source = r?.source;
      const item = r && validateItem(r.item, "staff-" + slug + "-1");
      if (
        !item ||
        typeof slug !== "string" ||
        !/^[a-z0-9-]{3,60}$/.test(slug) ||
        /^(exercise|study)-v1-/.test(slug) ||
        typeof source !== "string" ||
        !source.trim() ||
        source.length > 400 ||
        seen.has(slug)
      ) {
        errors.push(
          "Row " +
            (i + 1) +
            " · Check reference, source, fields and distinct options.",
        );
        return;
      }
      seen.add(slug);
      const previous = known.find((x) => x.slug === slug && x.revision === 1);
      if (previous) {
        if (
          previous.source === source &&
          Object.keys(item).every(
            (k) =>
              JSON.stringify(item[k as keyof typeof item]) ===
              JSON.stringify(
                (previous.item as typeof item)[k as keyof typeof item],
              ),
          )
        )
          skipped++;
        else errors.push("Row " + (i + 1) + " · Reference already in use.");
        return;
      }
      if (
        [...known, ...entries].some(
          (x) =>
            "text" in x.item &&
            x.item.text.trim().toLowerCase() === item.text.trim().toLowerCase(),
        )
      ) {
        errors.push("Row " + (i + 1) + " · Repeated wording.");
        return;
      }
      entries.push({ slug, source, revision: 1, status: "draft", item });
    });
  } catch (e) {
    errors.push((e as Error).message);
  }
  return { entries, errors, skipped };
}
