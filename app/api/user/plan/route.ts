import { viewer, failure } from "@/lib/store";
export async function GET() {
  try {
    return Response.json({
      plan: (await viewer()).premium ? "premium" : "free",
    });
  } catch (e) {
    return failure(e);
  }
}
