import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";
export async function GET(req: Request) {
  const url = new URL(req.url),
    code = url.searchParams.get("code");
  if (
    code &&
    !(await (await createClient()).auth.exchangeCodeForSession(code)).error
  )
    return NextResponse.redirect(
      new URL(
        url.searchParams.get("recovery") === "1"
          ? "/reset-password"
          : "/dashboard",
        url,
      ),
    );
  return NextResponse.redirect(new URL("/forgot-password?expired=1", url));
}
