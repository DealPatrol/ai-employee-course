import { createHash, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const ACCESS_COOKIE = "course_access";

function digest(value: string) {
  return createHash("sha256").update(value).digest();
}

export function codesMatch(input: string, expected: string) {
  const a = digest(input);
  const b = digest(expected);
  return timingSafeEqual(a, b);
}

export function accessToken(code: string) {
  return createHash("sha256").update(`ai-receptionist-playbook-v1:${code}`).digest("base64url");
}

export async function isEnrolled() {
  // Always read the cookie jar so the reader stays request-time even when
  // the access code is configured after the build.
  const jar = await cookies();
  const code = process.env.COURSE_ACCESS_CODE;
  if (!code) return false;
  const got = jar.get(ACCESS_COOKIE)?.value;
  if (!got) return false;
  const expected = accessToken(code);
  const a = Buffer.from(got);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export function safeLearnPath(next: string | null | undefined) {
  if (!next || !next.startsWith("/learn") || next.startsWith("//") || next.includes("\\")) {
    return "/learn";
  }
  return next;
}
