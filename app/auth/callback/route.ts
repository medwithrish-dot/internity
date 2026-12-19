import { createClient } from "@/lib/supabase/server";
import { enabled } from "@/lib/store";

export async function GET(req: Request) {
  const url = new URL(req.url),
    code = url.searchParams.get("code"),
    recovery = url.searchParams.get("recovery") === "1";
  const redirect = (path: string) =>
    new Response(null, {
      status: 303,
      headers: {
        Location: path,
        "Cache-Control": "no-store",
        "Referrer-Policy": "no-referrer",
      },
    });
  if (enabled && code) {
    const { error } = await (
      await createClient()
    ).auth.exchangeCodeForSession(code);
    if (!error) return redirect(recovery ? "/reset-password" : "/onboarding");
  }
  return redirect(recovery ? "/forgot-password?expired=1" : "/login?expired=1");
}
