import { NextResponse } from "next/server";
import { courseConfig } from "@/content/course.config";

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  let payload: unknown;
  try {
    const text = await request.text();
    if (text.length > 4000) {
      return NextResponse.json({ error: "That submission is too long." }, { status: 400 });
    }
    payload = JSON.parse(text) as unknown;
  } catch {
    return NextResponse.json({ error: "Send a name and email." }, { status: 400 });
  }

  if (typeof payload !== "object" || payload === null) {
    return NextResponse.json({ error: "Send a name and email." }, { status: 400 });
  }

  const record = payload as { name?: unknown; email?: unknown; website?: unknown };
  if (typeof record.website === "string" && record.website.trim()) {
    return NextResponse.json({ ok: true, forwarded: true });
  }

  const name = typeof record.name === "string" ? record.name.trim() : "";
  const email = typeof record.email === "string" ? record.email.trim() : "";

  if (name.length < 1 || name.length > 80 || email.length > 120 || !isEmail(email)) {
    return NextResponse.json({ error: "Enter a name and a valid email." }, { status: 400 });
  }

  const hook = process.env.WAITLIST_WEBHOOK_URL?.trim();
  if (!hook) {
    return NextResponse.json({ ok: true, forwarded: false });
  }

  let endpoint: URL;
  try {
    endpoint = new URL(hook);
  } catch {
    return NextResponse.json({ error: "The waitlist inbox is misconfigured." }, { status: 503 });
  }
  if (endpoint.protocol !== "https:") {
    return NextResponse.json({ error: "The waitlist inbox is misconfigured." }, { status: 503 });
  }

  try {
    const forwarded = await fetch(endpoint, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        name,
        email,
        course: courseConfig.title,
        source: "waitlist",
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!forwarded.ok) {
      return NextResponse.json({ error: "The waitlist inbox did not accept the signup." }, { status: 502 });
    }
  } catch {
    return NextResponse.json({ error: "The waitlist inbox could not be reached." }, { status: 502 });
  }

  return NextResponse.json({ ok: true, forwarded: true });
}
