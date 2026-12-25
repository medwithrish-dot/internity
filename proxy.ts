import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { legacyPageRedirect } from "./lib/site";
export async function proxy(request: NextRequest) {
  const destination = legacyPageRedirect(
    request.headers.get("host"),
    request.method,
    new URL(request.url),
  );
  if (destination) return NextResponse.redirect(destination, 308);
  const path = request.nextUrl.pathname;
  if (
    ["/api/cv/upload", "/api/stripe/cv-checkout"].includes(
      path.replace(/\/$/, ""),
    )
  )
    return NextResponse.json(
      { error: "CV review is unavailable." },
      { status: 410 },
    );
  let response = NextResponse.next({ request });
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL,
    key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (
    !url ||
    !key ||
    process.env.INTERNITY_LOCAL === "1" ||
    !request.cookies.getAll().some((c) => c.name.startsWith("sb-"))
  )
    return response;
  const client = createServerClient(url, key, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll(list) {
        for (const { name, value } of list) request.cookies.set(name, value);
        response = NextResponse.next({ request });
        for (const { name, value, options } of list)
          response.cookies.set(name, value, options);
      },
    },
  });
  await client.auth.getUser();
  return response;
}
export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|api/stripe/webhook|.*\\.(?:png|svg|jpg|woff2)$).*)",
  ],
};
