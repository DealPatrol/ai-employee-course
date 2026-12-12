import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { getLessons } from "@/lib/content";
import { absoluteUrl } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("max");

  const lessons = await getLessons();
  const preview = lessons.find((lesson) => lesson.preview);
  const paths = ["/", "/learn", "/offer-builder", "/privacy", "/terms", preview?.href].filter((path): path is string => Boolean(path));

  return paths.map((path) => ({
    url: absoluteUrl(path),
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.6,
  }));
}
