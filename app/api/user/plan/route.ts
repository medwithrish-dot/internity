import { viewer, failure } from "@/lib/store";
export async function GET() {
  try {
    const v=await viewer();
    return Response.json({
      plan: v.max?"max":v.premium ? "premium" : "free",
    });
  } catch (e) {
    return failure(e);
  }
}
