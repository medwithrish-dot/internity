import { body, failure, Issue, local, viewer } from "@/lib/store";
import { admin } from "@/lib/supabase/admin";
import { grantRows } from "@/lib/complimentary";

export async function POST(req: Request) {
  try {
    const { code } = await body(req);
    const v = await viewer();
    if (!v.user || local) throw new Issue("Please sign in first.", 401);
    if (v.premium) throw new Issue("This account already has Premium.", 409);
    const rows = grantRows(v.user.id, code);
    const invalid = "This code is invalid or already used.";
    if (!rows) throw new Issue(invalid);
    const { error } = await admin().from("prep_notebooks").insert(rows);
    if (error?.code === "23505") throw new Issue(invalid, 409);
    if (error) throw new Issue("Unable to redeem right now. Please retry.", 503);
    return Response.json({ ok: true });
  } catch (error) {
    return failure(error);
  }
}
