import { viewer, history, notebook } from "@/lib/store";
import { view } from "@/lib/assessment";
export async function GET() {
  const v = await viewer();
  return Response.json(
    {
      workspace: await notebook(v.owner),
      plan: v.max?"max":v.premium ? "premium" : "free",
      sessions: (await history(v.owner, true)).map((s) => view(s, Date.now())),
    },
    {
      headers: {
        "Content-Disposition": 'attachment; filename="internity.json"',
        "Cache-Control": "private, no-store",
      },
    },
  );
}
