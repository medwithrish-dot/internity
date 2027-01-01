"use client";
import { revisionNotes } from "@/lib/reasoningCues";
import { reasoningInterview } from "@/lib/reasoningInterview";
import { useState, useRef } from "react";
import type { InterviewPrompt } from "@/lib/studio";
import { criteria, delivery, type SessionReview } from "@/lib/interviewReport";
import { post } from "@/lib/post";

type ResponseEntry = { q: InterviewPrompt; answer: string; motion?: number };
export function DeliveryNotes({ entries }: { entries: ResponseEntry[] }) {
  const text = entries.map((x) => x.answer).join(" ");
  const { pauses, likes } = delivery(text);
  const measured = entries.filter((e) => e.motion !== undefined);
  const repeated = measured.filter((e) => e.motion! >= 3);
  return (
    <>
      {text.trim() && (
        <p>
          <b>Delivery cues</b> · {pauses} hesitation sounds in the text and{" "}
          {likes} uses of “like”.{" "}
          {pauses + likes >= 3
            ? "Where a word is filling a gap, try a silent pause before your next step. "
            : ""}
          “Like” can also be a comparison. Transcripts can miss pauses.
        </p>
      )}
      {measured.length > 0 && (
        <p>
          <b>Camera movement</b> ·{" "}
          {repeated.length
            ? "Repeated side-to-side movement in " +
              repeated.length +
              " of " +
              measured.length +
              " clips. Check for swaying or a moving camera and try a steady position for the next take."
            : "No repeated sideways movement detected in " +
              measured.length +
              " measured clips."}{" "}
          Gestures and background movement can affect this estimate.
        </p>
      )}
    </>
  );
}

export default function InterviewReport({
  entries,
  role,
  brief,
  remaining,
  cooldown,
  reserve,
}: {
  entries: ResponseEntry[];
  role: string;
  brief: string;
  remaining: number;
  cooldown: number;
  reserve: () => void;
}) {
  const [result, setResult] = useState<SessionReview>(),
    [consent, agree] = useState(false),
    [busy, wait] = useState(false),
    [error, fail] = useState("");
  const pending = useRef(false);
  const answers = entries.filter((x) => x.answer.trim().length >= 20);
  const reasoning = entries.filter(
    (x) => x.q.topic === "Reasoning" && x.answer.trim(),
  );
  async function review() {
    if (!consent || pending.current || !remaining || cooldown) return;
    pending.current = true;
    wait(true);
    fail("");
    try {
      setResult(
        await post(
          {
            id: crypto.randomUUID(),
            role,
            brief,
            session: answers.map((x) => ({ id: x.q.id, answer: x.answer })),
            consent,
          },
          "/api/interview",
          (r) => {
            if (r.headers.get("x-review-reserved") === "1") reserve();
          },
        ),
      );
    } catch (e) {
      fail(e instanceof Error ? e.message : "Review unavailable.");
    } finally {
      wait(false);
      pending.current = false;
      agree(false);
    }
  }
  return (
    <section className="panel stack">
      <h2>Interview feedback</h2>
      <DeliveryNotes entries={entries} />
      {reasoning.length > 0 && (
        <section className="stack">
          <h3>Reasoning practice</h3>
          <small>
            These prompts use wording in your answer. They can miss other valid
            methods and don’t grade accuracy.
          </small>
          {reasoning.map(({ q, answer }, index) => {
            const notes = revisionNotes(q.id, answer);
            const follow = reasoningInterview[Number(q.id.split("-")[1])][2];
            return (
              <div key={q.id}>
                <p>
                  <strong>
                    Reasoning answer {index + 1} ·{" "}
                    {notes[0]?.label ?? "Follow-up"}
                  </strong>
                </p>
                <p>{notes[0]?.tip ?? follow}</p>
                <details>
                  <summary>Compare your method</summary>
                  <strong>{q.prompt}</strong>
                  <p className="answerCopy">{answer}</p>
                  {notes.slice(1).map((n) => (
                    <p key={n.label}>
                      <b>{n.label}</b> · {n.tip}
                    </p>
                  ))}
                  <p>
                    <b>One approach</b> · {q.reference}
                  </p>
                  {!!notes.length && (
                    <p>
                      <b>Try aloud</b> · {follow}
                    </p>
                  )}
                </details>
              </div>
            );
          })}
        </section>
      )}
      {result ? (
        <>
          <h3>AI session review</h3>
          {criteria.map((k) => {
            const item = result[k];
            return (
              <section key={k} className="stack">
                <h3>
                  {k} ·{" "}
                  {item.rating === null
                    ? "Insufficient evidence"
                    : item.rating + " / 5"}
                </h3>
                {item.quote && <q>{item.quote}</q>}
                <p>{item.comment}</p>
                <p>
                  <b>Try next time</b> · {item.improvement}
                </p>
              </section>
            );
          })}
        </>
      ) : !answers.length ? (
        <p>
          Type or transcribe at least 20 characters in an answer for a written
          review.
        </p>
      ) : remaining > 0 ? (
        <>
          <h3>AI session review</h3>
          <p>
            Get feedback on assumptions, reasoning and clarity. Only written
            answers with at least 20 characters qualify. Follow-ups stay
            private.
          </p>
          <label>
            <input
              type="checkbox"
              checked={consent}
              disabled={busy}
              onChange={(e) => agree(e.target.checked)}
            />{" "}
            Send {answers.length} questions and answers, role and optional brief
            to OpenAI. Exclude confidential details. One review is used even if
            the request fails after reservation.
          </label>
          <button
            className="btn"
            onClick={review}
            disabled={busy || !consent || !!cooldown}
          >
            {busy
              ? "Reviewing…"
              : cooldown
                ? "Wait " + cooldown + "s"
                : "Review interview · " + remaining + " left"}
          </button>
        </>
      ) : (
        <p>
          AI session review is unavailable. Compare your answers with the
          coaching notes below.
        </p>
      )}
      {error && <p role="alert">{error}</p>}
    </section>
  );
}
