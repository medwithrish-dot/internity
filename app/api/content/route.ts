import { body, failure, Issue } from "@/lib/store";
import { editor, content } from "@/lib/content";
import { bank } from "@/lib/bank";
import { preview } from "@/lib/expansion";
import { concepts } from "@/lib/concepts";
import { planChanges } from "@/lib/revisions";
import { admin } from "@/lib/supabase/admin";
import { validateItem } from "@/lib/validateContent";
import { importPlan } from "@/lib/importContent";
export async function POST(req: Request) {
  try {
    const author = await editor();
    if (!author) throw new Issue("Staff access required.", 403);
    const { slug, revision, status, source, item, changes, level, upload } =
      await body(req);
    if (typeof upload === "string") {
      const { entries, errors, skipped } = importPlan(upload, await content());
      if (errors.length) throw new Issue(errors.join(" "));
      if (entries.length) {
        const { error } = await admin()
          .from("prep_content")
          .insert(entries.map((r) => ({ ...r, author })));
        if (error) throw new Issue("Import conflict. Refresh and retry.", 409);
      }
      return Response.json({ ok: true, added: entries.length, skipped });
    }
    if (changes !== undefined) {
      const entries = planChanges(
        [...bank, ...preview, ...concepts],
        await content(),
        changes,
        level,
        source,
        status,
      );
      if (!entries)
        throw new Issue(
          "Check the items, reason and versions. Refresh to see concurrent changes.",
          409,
        );
      const { error } = await admin()
        .from("prep_content")
        .insert(entries.map((row) => ({ ...row, author })));
      if (error)
        throw new Issue("No changes saved. Refresh and check revisions.", 409);
      return Response.json({ ok: true, count: entries.length });
    }
    if (
      typeof slug !== "string" ||
      /^(study|exercise)-v1-/.test(slug) ||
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
