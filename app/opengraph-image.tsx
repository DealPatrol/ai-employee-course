import { ImageResponse } from "next/og";
import { courseConfig } from "@/content/course.config";
import { OgCard } from "@/lib/og-card";

export const alt = `${courseConfig.title} — a course for agency owners and freelancers`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(<OgCard />, { ...size });
}
