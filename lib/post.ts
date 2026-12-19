export async function post(
  data: object,
  path = "/api/attempts",
  onResponse?: (r: Response) => void,
) {
  const r = await fetch(path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  onResponse?.(r);
  const result = await r
    .json()
    .catch(() => ({ error: "Service unavailable." }));
  if (!r.ok || result.error) throw Error(result.error || "Please retry.");
  return result;
}
