import { notFound } from "next/navigation";
import { editor, content } from "@/lib/content";
import Editor from "@/components/Editor";
import { bank } from "@/lib/bank";
export default async function Page() {
  if (!(await editor())) notFound();
  return (
    <main className="page narrow stack">
      <h1>Content review</h1>
      <Editor rows={await content()} />
      <h2>Built-in questions</h2>
      <p>Read-only sample. Edit the versioned generators in source control.</p>
      {bank.map((q) => (
        <details className="panel" key={q.id}>
          <summary>
            {q.skill} · {q.text}
          </summary>
          <p>
            {q.key} · {q.why}
          </p>
        </details>
      ))}
    </main>
  );
}
