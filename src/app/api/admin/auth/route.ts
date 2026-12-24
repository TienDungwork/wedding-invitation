import { NextResponse, type NextRequest } from "next/server";
import {
  buildAdminCookieAttributes,
  signAdminSessionToken,
  verifyAdminPassphrase,
} from "@/lib/security/auth";
import { verifyCsrfDoubleSubmit } from "@/lib/security/csrf";
import {
  getApiNoStoreHeaders,
  getClientIp,
  verifySameOriginRequest,
} from "@/lib/security/headers";
import { checkRateLimit, RATE_LIMITS } from "@/lib/security/rate-limit";
import { isAdminAuthConfigured } from "@/lib/security/secrets";
import { AdminAuthSchema } from "@/lib/validation/admin";

export async function POST(req: NextRequest) {
  if (!verifySameOriginRequest(req)) {
    return NextResponse.json(
      { error: "Forbidden origin." },
      { status: 403, headers: getApiNoStoreHeaders() }
    );
  }

  if (!verifyCsrfDoubleSubmit(req)) {
    return NextResponse.json(
      { error: "Thiếu hoặc sai mã bảo mật CSRF. Vui lòng tải lại trang." },
      { status: 403, headers: getApiNoStoreHeaders() }
    );
  }

  const clientIp = getClientIp(req);
  const limit = checkRateLimit(clientIp, RATE_LIMITS.ADMIN_AUTH);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Quá nhiều lần đăng nhập thất bại. Vui lòng thử lại sau." },
      {
        status: 429,
        headers: {
          ...getApiNoStoreHeaders(),
          "Retry-After": String(limit.retryAfterSeconds),
        },
      }
    );
  }

  if (!isAdminAuthConfigured()) {
    return NextResponse.json(
      {
        error:
          "Chưa cấu hình WEDDING_ADMIN_PASSPHRASE (>= 12 ký tự) trên máy chủ.",
      },
      { status: 503, headers: getApiNoStoreHeaders() }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: "Yêu cầu không hợp lệ." },
      { status: 400, headers: getApiNoStoreHeaders() }
    );
  }

  const parsed = AdminAuthSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Mật khẩu quản trị không hợp lệ." },
      { status: 401, headers: getApiNoStoreHeaders() }
    );
  }

  if (!verifyAdminPassphrase(parsed.data.passphrase)) {
    return NextResponse.json(
      { error: "Thông tin đăng nhập không chính xác." },
      { status: 401, headers: getApiNoStoreHeaders() }
    );
  }

  const { token, payload } = signAdminSessionToken();
  const cookieAttrs = buildAdminCookieAttributes(payload.exp - payload.iat);

  const res = NextResponse.json(
    { ok: true, expiresAt: new Date(payload.exp * 1000).toISOString() },
    { status: 200, headers: getApiNoStoreHeaders() }
  );

  res.cookies.set(cookieAttrs.name, token, {
    httpOnly: cookieAttrs.httpOnly,
    sameSite: cookieAttrs.sameSite,
    path: cookieAttrs.path,
    secure: cookieAttrs.secure,
    maxAge: cookieAttrs.maxAge,
  });

  return res;
}
