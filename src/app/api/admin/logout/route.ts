import { NextResponse, type NextRequest } from "next/server";
import { getWeddingRepository } from "@/lib/db";
import {
  buildAdminCookieAttributes,
  extractAdminSessionCookie,
  verifyAdminSessionToken,
} from "@/lib/security/auth";
import { verifyCsrfDoubleSubmit } from "@/lib/security/csrf";
import {
  getApiNoStoreHeaders,
  verifySameOriginRequest,
} from "@/lib/security/headers";

export async function POST(req: NextRequest) {
  if (!verifySameOriginRequest(req)) {
    return NextResponse.json(
      { error: "Forbidden origin." },
      { status: 403, headers: getApiNoStoreHeaders() }
    );
  }

  if (!verifyCsrfDoubleSubmit(req)) {
    return NextResponse.json(
      { error: "Invalid CSRF token." },
      { status: 403, headers: getApiNoStoreHeaders() }
    );
  }

  const rawToken = extractAdminSessionCookie(req);
  if (rawToken) {
    const repo = getWeddingRepository();
    const session = verifyAdminSessionToken(rawToken);
    if (session) {
      repo.revokeAdminToken(session.jti, session.exp);
    }
  }

  const cookieAttrs = buildAdminCookieAttributes(0);
  const res = NextResponse.json(
    { ok: true },
    { status: 200, headers: getApiNoStoreHeaders() }
  );
  res.cookies.set(cookieAttrs.name, "", {
    httpOnly: cookieAttrs.httpOnly,
    sameSite: cookieAttrs.sameSite,
    path: cookieAttrs.path,
    secure: cookieAttrs.secure,
    maxAge: 0,
  });
  return res;
}
