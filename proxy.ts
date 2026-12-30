import { pausedTechnology } from "./lib/techPause";
import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { legacyPageRedirect } from "./lib/site";
import {
  allowSession,
  devicesPage,
  sessionAction,
  sessionLimitsEnabled,
  sessionRoute,
} from "./lib/sessionPolicy";
import { sessionAccess } from "./lib/sessionAccess";
export async function proxy(request: NextRequest) {
  const destination = legacyPageRedirect(
    request.headers.get("host"),
    request.method,
    new URL(request.url),
  );
  if (destination) return NextResponse.redirect(destination, 308);
  const path = request.nextUrl.pathname;
  if (pausedTechnology(path, request.nextUrl.searchParams))
    return NextResponse.redirect(new URL("/technology", request.url), 307);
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
  if (
    !sessionLimitsEnabled() ||
    sessionRoute(path) === "recovery" ||
    !request.cookies
      .getAll()
      .some((c) => /^sb-.+-auth-token(?:\.\d+)?$/.test(c.name))
  ) {
    await client.auth.getUser();
    return response;
  }
  const { state } = await sessionAccess(
    client,
    sessionAction(path, request.method, request.headers),
  );
  response.headers.set("Cache-Control", "private, no-store");
  if (allowSession(state, path)) return response;

  const status =
    state === "limited"
      ? 429
      : state === "unavailable"
        ? 503
        : state === "expired"
          ? 401
          : 403;
  const blocked =
    path.startsWith("/api/") || !["GET", "HEAD"].includes(request.method)
      ? NextResponse.json(
          {
            error:
              state === "limited"
                ? "Today's practice time is used up."
                : state === "full"
                  ? "Manage your signed-in devices to continue."
                  : state === "unavailable"
                    ? "Unable to confirm account access. Please retry."
                    : "Please sign in again.",
            state,
          },
          { status },
        )
      : NextResponse.redirect(new URL(devicesPage, request.url), 307);
  blocked.headers.set("Cache-Control", "private, no-store");
  for (const cookie of response.cookies.getAll()) blocked.cookies.set(cookie);
  return blocked;
}
export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|api/stripe/webhook|.*\\.(?:png|svg|jpg|woff2)$).*)",
  ],
};
