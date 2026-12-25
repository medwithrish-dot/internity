export const productionOrigin = "https://www.internityprep.com";

// The original Vercel origin is still configured in some production builds.
// Never infer a public or payment return URL from a client-supplied header.
export function configuredSite() {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "");
  if (
    process.env.NODE_ENV === "production" &&
    process.env.INTERNITY_LOCAL !== "1" &&
    process.env.VERCEL_ENV !== "preview" &&
    (configured === "https://internity-one.vercel.app" ||
      configured === "https://internityprep.com")
  )
    return productionOrigin;
  return configured;
}

export function publicOrigin() {
  if (
    process.env.INTERNITY_LOCAL === "1" ||
    process.env.VERCEL_ENV === "preview" ||
    process.env.NODE_ENV !== "production"
  )
    return null;
  try {
    const site = new URL(configuredSite() || "");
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
