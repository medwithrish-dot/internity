"use client";
import { useState } from "react";
import type { Content } from "@/lib/content";
import { validateItem } from "@/lib/validateContent";
import Question from "./Question";
import { post } from "@/lib/post";
const template = {
  cat: 0,
  skill: "Rates",
  level: 0,
  text: "How many minutes are in three hours?",
  choices: ["60", "180", "300"],
  key: "180",
  hint: "Convert each hour.",
  why: "Each hour contains 60 minutes. Multiply 60 by three.",
};
export default function Editor({ rows }: { rows: Content[] }) {
  const [slug, name] = useState(""),
    [source, cite] = useState(""),
    [json, edit] = useState(JSON.stringify(template, null, 2)),
    [notice, set] = useState("");
  const revision = (rows.find((r) => r.slug === slug)?.revision ?? 0) + 1;
  let item = null;
  try {
    item = validateItem(JSON.parse(json), "preview");
  } catch {}
  return (
    <div className="panel stack">
      <label>
        Version history
        <select
          value=""
          onChange={(e) => {
            const r = rows[Number(e.target.value)];
            if (r) {
              name(r.slug);
              cite(r.source);
              edit(JSON.stringify(r.item, null, 2));
            }
          }}
        >
          <option disabled value="">
            Select a revision to edit
          </option>
          {rows.map((r, i) => (
            <option value={i} key={i}>
              {r.slug} · v{r.revision} · {r.status}
            </option>
          ))}
        </select>
      </label>
      <label>
        Stable reference
        <input
          value={slug}
          placeholder="e.g. rates-demo"
          onChange={(e) => name(e.target.value)}
        />
      </label>
      <label>
        Source and licence
        <input value={source} onChange={(e) => cite(e.target.value)} />
      </label>
      <label>
        Original question JSON
        <textarea
          rows={14}
          value={json}
          onChange={(e) => edit(e.target.value)}
        />
      </label>
      {item ? (
        <>
          <Question q={item} />
          <p>{item.choices?.join(" · ")}</p>
          <b>
            {item.key} · {item.why}
          </b>
        </>
      ) : (
        <p>Invalid question. Check JSON and answer choices.</p>
      )}
      <p>
        Saving creates version {revision}. Verify the solution and rights before
        publishing. A draft leaves the last published revision visible.
      </p>
      <div className="row">
        {["draft", "published", "withdrawn"].map((status) => (
          <button
            key={status}
            className="btn alt"
            disabled={!item}
            onClick={async () => {
              try {
                await post(
                  { slug, source, item, status, revision },
                  "/api/content",
                );
                location.reload();
              } catch (e) {
                set((e as Error).message);
              }
            }}
          >
            Save as {status}
          </button>
        ))}
      </div>
      {notice}
    </div>
  );
}
