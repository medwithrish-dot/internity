"use client";
import { Check } from "lucide-react";
import { rows, type Notebook } from "@/lib/notebook";
import { useNotebook } from "@/lib/useNotebook";
export default function GuideProgress({
  slug,
  initial,
}: {
  slug: string;
  initial: Notebook;
}) {
  const { book, save, error, saving } = useNotebook(initial);
  const done = rows(book, "guide").some((x) => x.id === slug);
  return (
    <div className="stack">
      <button
        disabled={saving}
        className="btn alt"
        aria-pressed={done}
        onClick={() => save("guide", slug, done ? null : true)}
      >
        {done && <Check size={16} />}
        {done ? "Read · mark as unread" : "Mark guide as read"}
      </button>
      {error && <p role="alert">{error}</p>}
    </div>
  );
}
