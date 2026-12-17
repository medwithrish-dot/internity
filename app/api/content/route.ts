import { body, failure, Issue } from "@/lib/store";
import { editor } from "@/lib/content";
import { admin } from "@/lib/supabase/admin";
import { validateItem } from "@/lib/validateContent";
export async function POST(req: Request) {
  try {
    const author = await editor();
    if (!author) throw new Issue("Staff access required.", 403);
    const { slug, revision, status, source, item } = await body(req);
    if (
      typeof slug !== "string" ||
      !/^[a-z0-9-]{3,60}$/.test(slug) ||
      !Number.isSafeInteger(revision) ||
      revision < 1 ||
      !["draft", "published", "withdrawn"].includes(status) ||
      typeof source !== "string" ||
      !source.trim() ||
      source.length > 400
    )
      throw new Issue("Check the reference, version, action and source.");
    const question = validateItem(item, "staff-" + slug + "-" + revision);
    if (!question)
      throw new Issue("Check all fields, distinct choices, and exact answer.");
    const { error } = await admin()
      .from("prep_content")
      .insert({ slug, author, revision, status, source, item: question });
    if (error)
      throw new Issue(
        "Could not save this version. Refresh before editing again.",
        409,
      );
    return Response.json({ ok: true });
  } catch (e) {
    return failure(e);
  }
}
