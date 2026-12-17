export function POST() {
  return Response.json({ error: "CV review is unavailable." }, { status: 410 });
}
