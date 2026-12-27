import { permanentRedirect } from "next/navigation";
export type Search = Record<string, string | string[] | undefined>;

export function openPython(params: Search, slug?: string): never {
  const query = new URLSearchParams();
  for (const [key, values] of Object.entries(params)) {
    if (values === undefined) continue;
    for (const value of Array.isArray(values) ? values : [values])
      query.append(key, value);
  }
  permanentRedirect(
    "/coding/python" +
      (slug ? "/" + encodeURIComponent(slug) : "") +
      (query.size ? "?" + query.toString() : ""),
  );
}
