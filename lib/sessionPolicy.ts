export type BrowserDevice = {
  id: string;
  current: boolean;
  added: string;
  last: string;
};

export type AccessState =
  "ok" | "limited" | "full" | "expired" | "removed" | "unavailable";
export type AccessReport =
  | { state: "expired" | "removed" | "unavailable" }
  | {
      state: "ok" | "limited" | "full";
      remaining: number | null;
      covered: number;
      slots: number;
      devices: BrowserDevice[] | null;
    };

export const devicesPage = "/account/devices";
export const sessionEndpoint = "/api/account/access";

export function sessionLimitsEnabled() {
  return (
    process.env.INTERNITY_SESSION_LIMITS === "1" &&
    process.env.INTERNITY_LOCAL !== "1"
  );
}

// Keep recovery paths available even if the quota service is down. The
// devices API verifies the current session itself, including for removals.
const recovery = new Set([
  "/login",
  "/signup",
  "/forgot-password",
  "/reset-password",
  "/auth/callback",
  "/auth/callback/signout",
  "/auth/signout",
  "/help",
  devicesPage,
  sessionEndpoint,
  "/api/stripe/webhook",
  "/library-notices.txt",
  "/robots.txt",
  "/sitemap.xml",
]);
const account = new Set([
  "/",
  "/pricing",
  "/account",
  "/api/export",
  "/api/user/plan",
  "/api/premium/redeem",
  "/api/stripe/checkout",
  "/api/stripe/portal",
]);

export function sessionRoute(pathname: string) {
  const path = pathname.replace(/\/$/, "") || "/";
  if (recovery.has(path)) return "recovery";
  // Reading and company research remain available after the practice allowance.
  if (
    account.has(path) ||
    path === "/learn" ||
    path.startsWith("/learn/") ||
    path.startsWith("/guides/") ||
    path === "/coding" ||
    path === "/coding/course" ||
    path.startsWith("/coding/course/") ||
    path === "/coding/lessons" ||
    path === "/coding/python" ||
    path === "/plan"
  )
    return "account";
  return "metered";
}

export function sessionAction(path: string, method: string, headers: Headers) {
  // Next's speculative reads must not spend time. Activity on the displayed
  // page is counted independently. Never exempt APIs or writes by header.
  if (
    method === "GET" &&
    !path.startsWith("/api/") &&
    (headers.has("next-router-prefetch") ||
      headers.has("next-router-segment-prefetch") ||
      headers.get("purpose") === "prefetch" ||
      headers.get("sec-purpose") === "prefetch")
  )
    return "check";
  // The first destination after sign-in (including home or billing) must
  // reserve a device even when that page spends no practice time.
  return sessionRoute(path) === "account" ? "check" : "use";
}

export function allowSession(state: AccessState, path: string) {
  const route = sessionRoute(path);
  return (
    state === "ok" ||
    route === "recovery" ||
    (route === "account" && state === "limited")
  );
}

export const uuidPattern = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i;
