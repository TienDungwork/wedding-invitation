import { NextResponse } from "next/server";
import {
  buildCsrfCookieAttributes,
  generateCsrfToken,
} from "@/lib/security/csrf";
import { getApiNoStoreHeaders } from "@/lib/security/headers";

export async function GET() {
  const token = generateCsrfToken();
  const res = NextResponse.json(
    { csrfToken: token },
    { status: 200, headers: getApiNoStoreHeaders() }
  );
  const attrs = buildCsrfCookieAttributes();
  res.cookies.set(attrs.name, token, {
    httpOnly: attrs.httpOnly,
    sameSite: attrs.sameSite,
    path: attrs.path,
    secure: attrs.secure,
    maxAge: attrs.maxAge,
  });
  return res;
}
