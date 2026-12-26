import "server-only";
import { createClient } from "@supabase/supabase-js";
const key =
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY;
export const hasServerKey = !!key;
export function admin() {
  if (!key) throw new Error("Server storage is not configured.");
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
