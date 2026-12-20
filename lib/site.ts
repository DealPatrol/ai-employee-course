import { courseConfig } from "@/content/course.config";

export function siteUrl() {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000";
  return raw.replace(/\/$/, "");
}

/** Checkout link, or null when the env var is missing or not an http(s) URL. */
export function checkoutUrl() {
  const raw = process.env.NEXT_PUBLIC_CHECKOUT_URL?.trim();
  if (!raw) return null;
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    return url.toString();
  } catch {
    return null;
  }
}

export function absoluteUrl(path: string) {
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  return `${siteUrl()}${path.startsWith("/") ? path : `/${path}`}`;
}

export const siteDescription = courseConfig.description;

/** Public contact address for "request access" emails, or null when unset or malformed. */
export function contactEmail() {
  const raw = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim();
  if (!raw || !/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(raw)) return null;
  return raw;
}

/** True when the waitlist form has somewhere to deliver signups. */
export function waitlistConfigured() {
  const raw = process.env.WAITLIST_WEBHOOK_URL?.trim();
  if (!raw) return false;
  try {
    return new URL(raw).protocol === "https:";
  } catch {
    return false;
  }
}

/** Path of the free preview lesson (module 1, lesson 1). lib/content.ts enforces that rule. */
export const FREE_LESSON_HREF = "/learn/business-model/what-you-sell";
