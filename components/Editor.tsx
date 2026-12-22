"use client";
import { useState } from "react";
import type { Content } from "@/lib/content";
import { validateItem } from "@/lib/validateContent";
import Question from "./Question";
import { post } from "@/lib/post";
import { importPlan, csvSample, jsonSample } from "@/lib/importContent";
import { levels } from "@/lib/types";
import Exhibits from "./Exhibits";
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
  const [upload, load] = useState(""),
    [busy, wait] = useState(false);
  const plan = importPlan(upload, rows);
  const revision = (rows.find((r) => r.slug === slug)?.revision ?? 0) + 1;
  let item = null;
  try {
    item = validateItem(JSON.parse(json), "preview");
  } catch {}
  return (
    <div className="panel stack">
      <details>
        <summary>Import questions as drafts</summary>
        <div className="row">
          {[csvSample, jsonSample].map((sample, i) => (
            <a
              key={i}
              className="link"
              download={"internity." + (i ? "json" : "csv")}
              href={
                "data:text/plain;charset=utf-8," + encodeURIComponent(sample)
              }
            >
              Download {i ? "JSON" : "CSV"} template
            </a>
          ))}
        </div>
        <input
          aria-label="Choose CSV or JSON"
          type="file"
          accept=".csv,.json"
          onChange={async (e) => {
            const file = e.target.files?.[0];
            if (file) load(await file.text());
          }}
        />
        {upload && (
          <>
            <p>
              {plan.entries.length} new · {plan.skipped} already imported
            </p>
            {plan.errors.map((e) => (
              <p className="error" key={e}>
                {e}
              </p>
            ))}
            {plan.entries.map(({ slug, item }) => (
              <div key={slug}>
                {slug} · {"text" in item && item.text}
              </div>
            ))}
            <button
              className="btn"
              disabled={busy || !!plan.errors.length || !plan.entries.length}
              onClick={async () => {
                wait(true);
                try {
                  await post({ upload }, "/api/content");
                  location.reload();
                } catch (e) {
                  set((e as Error).message);
                  wait(false);
                }
              }}
            >
              Import as drafts
            </button>
          </>
        )}
      </details>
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
      <button className="link" onClick={() => name("")}>
        Duplicate under a new reference
      </button>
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
          <label>
            Difficulty
            <select
              value={item.level}
              onChange={(e) =>
                edit(
                  JSON.stringify(
                    { ...JSON.parse(json), level: +e.target.value },
                    null,
                    2,
                  ),
                )
              }
            >
              {levels.map((v, i) => (
                <option key={v} value={i}>
                  {v}
                </option>
              ))}
            </select>
          </label>
          {item.exhibits && (
            <Exhibits tables={item.exhibits} cells={item.cells} />
          )}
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
