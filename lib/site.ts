export function publicOrigin() {
  if (
    process.env.INTERNITY_LOCAL === "1" ||
    process.env.VERCEL_ENV === "preview" ||
    process.env.NODE_ENV !== "production"
  )
    return null;
  try {
    const site = new URL(process.env.NEXT_PUBLIC_SITE_URL || "");
    if (
      site.protocol !== "https:" ||
      site.username ||
      site.password ||
      ["localhost", "127.0.0.1", "[::1]"].includes(site.hostname)
    )
      return null;
    return site.origin;
  } catch {
    return null;
  }
}
