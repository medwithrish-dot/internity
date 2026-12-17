import { viewer, used, failure } from "@/lib/store";
export async function GET() {
  try {
    return Response.json({ count: await used(await viewer()) });
  } catch (e) {
    return failure(e);
  }
}
