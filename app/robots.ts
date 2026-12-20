import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { absoluteUrl } from "@/lib/site";

export default async function robots(): Promise<MetadataRoute.Robots> {
  "use cache";
  cacheLife("max");

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/templates/"],
    },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
