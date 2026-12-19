import type { MetadataRoute } from "next";
import { publicOrigin } from "@/lib/site";
export default function robots(): MetadataRoute.Robots {
  const origin = publicOrigin();
  if (!origin) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/api/",
        "/admin/",
        "/auth/",
        "/account",
        "/dashboard",
        "/onboarding",
        "/applications",
        "/session/",
        "/reports/",
        "/interviews/reports",
        "/interviews/studio",
        "/reset-password",
        "/forgot-password",
      ],
    },
    sitemap: origin + "/sitemap.xml",
  };
}
