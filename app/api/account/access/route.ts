import { createClient } from "@/lib/supabase/server";
import { sessionAccess } from "@/lib/sessionAccess";
import { sessionLimitsEnabled, uuidPattern } from "@/lib/sessionPolicy";

const headers = { "Cache-Control": "private, no-store" };

async function report(action: "use" | "devices" | "remove", remove?: string) {
  if (!sessionLimitsEnabled())
    return new Response(null, { status: 404, headers });
  const data = await sessionAccess(await createClient(), action, remove);
  return Response.json(data, {
    status:
      data.state === "expired"
        ? 401
        : data.state === "unavailable"
          ? 503
          : data.state === "removed"
            ? 403
            : 200,
    headers,
  });
}

export async function GET() {
  return report("devices");
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (
    !origin ||
    !URL.canParse(origin) ||
    new URL(origin).host !== request.headers.get("host") ||
    (request.headers.has("sec-fetch-site") &&
      request.headers.get("sec-fetch-site") !== "same-origin") ||
    request.headers.get("content-type")?.split(";")[0] !== "application/json"
  )
    return new Response(null, { status: 403, headers });
  if (Number(request.headers.get("content-length") ?? Infinity) > 256)
    return new Response(null, { status: 413, headers });
  const payload = await request.json().catch(() => null);
  if (payload?.action === "use") return report("use");
  if (
    payload?.action === "remove" &&
    typeof payload.id === "string" &&
    uuidPattern.test(payload.id)
  )
    return report("remove", payload.id);
  return new Response(null, { status: 400, headers });
}
