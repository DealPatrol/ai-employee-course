import { NextResponse } from "next/server";
import { ACCESS_COOKIE, accessToken, codesMatch } from "@/lib/access";

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Send a code." }, { status: 400 });
  }

  const code =
    typeof payload === "object" && payload !== null && "code" in payload
      ? String((payload as { code: unknown }).code)
      : "";
  const expected = process.env.COURSE_ACCESS_CODE;

  if (!expected) {
    return NextResponse.json(
      { error: "Access codes are not turned on for this deployment." },
      { status: 503 },
    );
  }

  if (!code || code.length > 200 || !codesMatch(code, expected)) {
    return NextResponse.json({ error: "That code does not match." }, { status: 401 });
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set(ACCESS_COOKIE, accessToken(expected), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 180,
  });
  return response;
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set(ACCESS_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return response;
}
