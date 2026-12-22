import { notFound } from "next/navigation";
import { editor, content } from "@/lib/content";
import Editor from "@/components/Editor";
import { bank } from "@/lib/bank";
import { preview } from "@/lib/expansion";
import { concepts } from "@/lib/concepts";
import { admin } from "@/lib/supabase/admin";
import { evidence } from "@/lib/evidence";
import type { Content } from "@/lib/content";
import ReleaseReview from "@/components/ReleaseReview";
export default async function Page() {
  if (!(await editor())) notFound();
  const [rows, { data }] = await Promise.all([
    content(),
    admin()
      .from("prep_sessions")
      .select("owner,payload")
      .order("created_at", { ascending: false })
      .limit(500),
  ]);
  const staff = rows.filter(
    (r): r is Content => "text" in r.item && r.item.id.startsWith("staff-"),
  );
  return (
    <main className="page narrow stack">
      <h1>Content review</h1>
      <Editor rows={staff} />
      <ReleaseReview
        items={[...preview, ...concepts, ...bank]}
        rows={rows.filter((r) => !staff.includes(r as Content))}
        stats={data ? evidence(data) : null}
      />
    </main>
  );
}
