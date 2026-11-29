import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    // The bag is per-visitor (in every language), /admin is private, and /api has no pages.
    rules: { userAgent: "*", allow: "/", disallow: ["/*/bag", "/admin", "/api/"] },
    sitemap: new URL("/sitemap.xml", site.url).toString(),
  };
}
