"use client";
import { useState, useEffect } from "react";
import s from "../stages.module.css";
const days = [
  [
    "Take instructions",
    "At 09:15 your supervisor asks for a note on the client’s proposed store opening ‘by lunch’. You have a mandatory workshop at 11. The lease and a draft consent letter are in the file.",
    "Draft your reply. Clarify who will read the note and agree a realistic delivery time.",
    "I can send you a one-page issue list at 10:40, before my workshop. Is this for your review or for the client? I’ll focus on what could delay opening. Is there a signed consent outside the folder?",
    "Did you confirm the reader, output, scope and time?",
  ],
  [
    "Review a file",
    "The lease requires written permission for external signs. The landlord’s email approves the interior layout. The contractor plans to install both tomorrow. The signage letter has an empty signature block.",
    "Prepare a short internal update identifying what needs a decision today.",
    "I cannot confirm permission for the sign. The email covers the interior only, and the signage letter appears unsigned. Can I check the correspondence with the property team now and ask the contractor through the client to hold the sign installation pending confirmation?",
    "Separate the sources. Ask who has authority before contacting anyone.",
  ],
  [
    "Use feedback",
    "Your supervisor replies, ‘The detail is useful, but the client needs a decision first. Cut this to two sentences.’",
    "Rewrite the note for the client. Then say how you will use that feedback on your next task.",
    "Please hold off on installing the sign until we can confirm written permission. The landlord’s email only covers the interior, so we will check for separate approval and update you by 3 pm.",
    "Lead with the action. Before your next handover, check whether a busy reader could act from the first sentence.",
  ],
  [
    "Build a relationship",
    "A disputes trainee you met at induction is free for ten minutes. Their team recently ran a public session about evidence.",
    "Write an invitation and one question that connects their work to a skill you want to develop.",
    "I enjoyed your session on witness evidence. Could I ask over coffee how you decide which documents belong in a chronology when two accounts conflict? I’m free at 3 or happy to find another time.",
    "Make a specific, low-pressure request. Follow up with thanks and one takeaway. Keep live matters out of the conversation.",
  ],
  [
    "Make a handover",
    "The landlord will reply after your placement ends. You promised an update by 3 pm. Your supervisor will take over at 2 pm.",
    "Write a handover giving status, source, owner and next action.",
    "The 3 pm client update remains due. The property folder contains the interior approval and unsigned signage draft. I have not seen separate permission. Please confirm you can take over at 2, check for the landlord’s reply and update the client even if it has not arrived.",
    "State what is outstanding and confirm someone has accepted responsibility.",
  ],
  [
    "Conversion interview",
    "A partner asks what the placement changed about your decision to train here. They then ask what you would do differently if given the assignment again.",
    "Rehearse a 90-second answer based on the simulation. For a real interview, use your own non-confidential experience. Explain one firm-specific observation, one change you made and how you know it helped.",
    "A useful structure is to describe the difference between your long internal note and the short client message. Explain why the audience mattered, the feedback you acted on and what you would clarify earlier. Connect it to something you actually observed in the team.",
    "Could the interviewer identify your contribution, the effect of the feedback and a concrete reason you want to return?",
  ],
];
export default function Scheme({ storageKey }: { storageKey: string }) {
  const [i, go] = useState(0),
    [notes, set] = useState<Record<number, string>>({}),
    [done, mark] = useState<number[]>([]);
  const [storage, status] = useState<"loading" | "saved" | "memory">("loading");
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        const restored: Record<number, string> = {};
        days.forEach((_, n) => {
          const value = localStorage.getItem(storageKey + "." + n);
          if (value) restored[n] = value;
        });
        set(restored);
        status("saved");
      } catch {
        status("memory");
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [storageKey]);
  function change(value: string) {
    set({ ...notes, [i]: value });
    try {
      const key = storageKey + "." + i;
      if (value) localStorage.setItem(key, value);
      else localStorage.removeItem(key);
      status("saved");
    } catch {
      status("memory");
    }
  }
  const [title, context, task, example, tip] = days[i];
  const next = days.findIndex((_, j) => !done.includes(j));
  return (
    <section className={s.card}>
      <label>
        Placement exercise{" "}
        <select value={i} onChange={(e) => go(Number(e.target.value))}>
          {days.map(([name], j) => (
            <option value={j} key={name}>
              {j + 1}. {name}
            </option>
          ))}
        </select>
      </label>
      <p aria-live="polite">
        {done.length} of {days.length} reviewed this visit
      </p>
      <h2>{title}</h2>
      <blockquote>{context}</blockquote>
      <label>
        {task}
        <textarea
          value={notes[i] ?? ""}
          style={{
            width: "100%",
            padding: 12,
            font: "inherit",
            borderRadius: 10,
            border: "1px solid #abbcdd",
            marginTop: 10,
          }}
          rows={6}
          disabled={storage === "loading"}
          onChange={(e) => change(e.target.value)}
        />
      </label>
      <small>
        {storage === "memory"
          ? "Autosave unavailable. Copy your work before leaving."
          : storage === "loading"
            ? "Checking for a draft…"
            : notes[i]
              ? "Autosaved in this browser. Clear your answer on shared devices."
              : "Answers autosave in this browser. Avoid confidential details."}
      </small>
      {notes[i] && (
        <button
          className="link"
          onClick={() => {
            if (window.confirm("Clear this saved answer?")) change("");
          }}
        >
          Clear this answer
        </button>
      )}
      {done.includes(i) ? (
        <>
          <h3>One approach</h3>
          <p>{example}</p>
          <strong>{tip}</strong>
          {done.length === days.length && (
            <p role="status">
              All six reviewed. Pick the draft you would change most and try it
              again.
            </p>
          )}
          <button onClick={() => go(next < 0 ? (i + 1) % days.length : next)}>
            Continue →
          </button>
        </>
      ) : (
        <button onClick={() => mark([...done, i])}>
          Compare with an example
        </button>
      )}
    </section>
  );
}
