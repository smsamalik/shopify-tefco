import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/api", "/*/book", "/*/quote", "/*/owner-operators/apply", "/*/track"],
      },
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
