import { viewer, local } from "@/lib/store";
import Interview from "@/components/Interview";
import { admin } from "@/lib/supabase/admin";
export default async function Page() {
  const v = await viewer(),
    cap = Number(process.env.INTERNITY_AI_MONTHLY_LIMIT);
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
  return <Interview credits={credits} />;
}
