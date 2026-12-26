import {reviewAllowance} from "@/lib/plans";
import { viewer, local, notebook } from "@/lib/store";
import Interview from "@/components/Interview";
import { publicStudyCards as studyCards } from "@/lib/content";
import { admin } from "@/lib/supabase/admin";
export const metadata = { title: "Mock interview studio | Internity" };
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{
    q?: string;
    pack?: string;
    quick?: string;
    topic?: string;
  }>;
}) {
  const v = await viewer(),
    cap = reviewAllowance(Number(process.env.INTERNITY_AI_MONTHLY_LIMIT),v.max);
  let credits = 0;
  if (
    !local &&
    v.user &&
    v.premium &&
    process.env.OPENAI_API_KEY &&
    process.env.INTERNITY_AI_MODEL &&
    Number.isSafeInteger(cap) &&
    cap > 0
  ) {
    const { count, error } = await admin()
      .from("coaching_usage")
      .select("owner", { count: "exact", head: true })
      .eq("owner", v.user.id)
      .gte(
        "created_at",
        new Date().toISOString().slice(0, 7) + "-01T00:00:00Z",
      );
    if (!error) credits = Math.max(0, cap - (count || 0));
  }
  const params = await searchParams;
  return (
    <Interview
      cards={await studyCards()}
      key={JSON.stringify(params)}
      credits={credits}
      initial={await notebook(v.owner)}
      params={params}
    />
  );
}
