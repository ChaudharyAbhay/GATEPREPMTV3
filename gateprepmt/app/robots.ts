import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site-url";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl();
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/api/",
          "/auth/",
          "/results/",
          "/admin",
          "/profile",
          "/login",
          "/papers/*/test",
          "/mock-tests/*/test",
        ],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
