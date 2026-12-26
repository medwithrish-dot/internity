import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import { admin } from "./supabase/admin";
import { uuidPattern, type AccessReport } from "./sessionPolicy";

export async function sessionAccess(
  client: SupabaseClient,
  action: "use" | "check" | "devices" | "remove",
  remove?: string,
): Promise<AccessReport> {
  try {
    const { data, error } = await client.auth.getClaims();
    const claims = data?.claims;
    if (
      error ||
      !claims ||
      !uuidPattern.test(claims.sub) ||
      typeof claims.session_id !== "string" ||
      !uuidPattern.test(claims.session_id)
    )
      return { state: "expired" };
    const result = await admin().rpc("internity_access", {
      p_owner: claims.sub,
      p_session: claims.session_id,
      p_action: action,
      p_remove: remove ?? null,
    });
    if (
      result.error ||
      !["ok", "limited", "full", "expired", "removed"].includes(
        result.data?.state,
      )
    )
      return { state: "unavailable" };
    return result.data;
  } catch {
    // A missing migration or network error must not grant unlimited access.
    return { state: "unavailable" };
  }
}
